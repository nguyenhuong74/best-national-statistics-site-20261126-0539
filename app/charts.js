// charts.js — small inline-SVG chart builders for the Caldoria statistics site.
// No external library: every chart is drawn from the data as SVG markup.
// All functions return an HTML string; values are numbers, labels are short strings.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Bar chart: labels along the bottom, value labels on top of each bar.
export function barChart({ labels, values, color = '#0b3d66', height = 240, format = (v) => String(v), yLabel = '' }) {
  const W = 640, H = height, padL = 52, padB = 34, padT = 14, padR = 10;
  const max = Math.max(...values, 1);
  const iw = W - padL - padR, ih = H - padT - padB;
  const bw = Math.min(56, (iw / values.length) * 0.62);
  const step = iw / values.length;
  let bars = '';
  values.forEach((v, i) => {
    const h = Math.max(1, (v / max) * ih);
    const x = padL + i * step + (step - bw) / 2;
    const y = padT + ih - h;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"><title>${esc(labels[i])}: ${esc(format(v))}</title></rect>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1c2733">${esc(format(v))}</text>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(H - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#5b6b7a">${esc(labels[i])}</text>`;
  });
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + ih * (1 - f);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#d9dee3" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#5b6b7a">${esc(format(max * f))}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart${yLabel ? ': ' + esc(yLabel) : ''}">${grid}${bars}</svg>`;
}

// Line chart with points and a filled area under the line.
export function lineChart({ labels, values, color = '#2e7d4f', height = 240, format = (v) => String(v), yLabel = '' }) {
  const W = 640, H = height, padL = 56, padB = 34, padT = 16, padR = 16;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15, hi = max + span * 0.15;
  const iw = W - padL - padR, ih = H - padT - padB;
  // A single point sits in the middle of the chart instead of dividing by zero.
  const px = (i) => values.length === 1 ? padL + iw / 2 : padL + (i / (values.length - 1)) * iw;
  const py = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const pts = values.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const area = `${padL},${(padT + ih).toFixed(1)} ${pts} ${px(values.length - 1).toFixed(1)},${(padT + ih).toFixed(1)}`;
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + ih * (1 - f);
    const val = lo + (hi - lo) * f;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#d9dee3" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#5b6b7a">${esc(format(val))}</text>`;
  }).join('');
  const dots = values.map((v, i) =>
    `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2"><title>${esc(labels[i])}: ${esc(format(v))}</title></circle>`
    + `<text x="${px(i).toFixed(1)}" y="${(py(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1c2733">${esc(format(v))}</text>`).join('');
  const xlabels = labels.map((l, i) => `<text x="${px(i).toFixed(1)}" y="${(H - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#5b6b7a">${esc(l)}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart${yLabel ? ': ' + esc(yLabel) : ''}">${grid}<polygon points="${area}" fill="${color}" opacity="0.12"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${xlabels}</svg>`;
}

// Donut chart: segments with a centre label, plus a legend list beside it.
export function donutChart({ segments, center = '', height = 240 }) {
  const size = 220, cx = 110, cy = 110, r = 82, hole = 52;
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  let angle = -Math.PI / 2;
  let paths = '';
  segments.forEach((s) => {
    const frac = s.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + hole * Math.cos(a1), yi1 = cy + hole * Math.sin(a1);
    const xi0 = cx + hole * Math.cos(a0), yi0 = cy + hole * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${hole} ${hole} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}"><title>${esc(s.label)}: ${(frac * 100).toFixed(1)}%</title></path>`;
  });
  const legend = segments.map((s) =>
    `<li><span><i style="background:${s.color}"></i>${esc(s.label)}</span><b>${(s.value / total * 100).toFixed(1)}%</b></li>`).join('');
  return `<div class="grid-2" style="align-items:center">
    <svg class="chart" viewBox="0 0 ${size} ${size}" style="max-width:260px;margin:0 auto" role="img" aria-label="Donut chart: ${esc(center)}">${paths}<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="700" fill="#0b3d66">${esc(center)}</text></svg>
    <ul class="key-list">${legend}</ul>
  </div>`;
}

// Horizontal bar list: good for ranked items such as regions or occupations.
export function rankBars({ rows, format = (v) => String(v), color = '#0b3d66' }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return `<ul class="key-list">${rows.map((r) => `
    <li style="display:block">
      <span style="display:flex;justify-content:space-between;gap:12px"><span>${esc(r.label)}</span><b>${esc(format(r.value))}</b></span>
      <span style="display:block;height:9px;background:#e8edf1;border-radius:5px;margin-top:5px"><span style="display:block;height:9px;width:${(r.value / max * 100).toFixed(1)}%;background:${color};border-radius:5px"></span></span>
    </li>`).join('')}</ul>`;
}
