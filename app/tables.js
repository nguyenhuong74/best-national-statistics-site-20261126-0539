// tables.js — sortable, searchable data tables for the Caldoria statistics site.
// A table is described by columns [{key, label, num}] and rows (plain objects).
// Sorting is numeric when the column is marked num, otherwise alphabetical.
// The search box filters rows by any visible cell text.

export function dataTable({ id, caption, columns, rows, searchable = true }) {
  const head = columns.map((c, i) =>
    `<th scope="col" class="${c.num ? 'num' : ''}"><button type="button" data-col="${i}" data-table="${id}" aria-label="Sort by ${c.label}">${c.label}</button></th>`).join('');
  const body = rows.map((r) => `<tr>${columns.map((c) =>
    `<td class="${c.num ? 'num' : ''}">${r[c.key] ?? ''}</td>`).join('')}</tr>`).join('');
  return `
  ${searchable ? `<div class="table-tools">
    <label>Search table <input type="search" data-search="${id}" placeholder="Type to filter rows…" aria-label="Search ${caption}"></label>
    <span class="hint">Click a column heading to sort. <span data-count="${id}">${rows.length} rows</span></span>
  </div>` : ''}
  <div class="table-wrap">
  <table class="data" id="${id}">
    <caption>${caption}</caption>
    <thead><tr>${head}</tr></thead>
    <tbody>${body}</tbody>
  </table>
  </div>`;
}

// Wire up every table on the page: sorting on header buttons, live filtering on search boxes.
export function initTables(root) {
  root.querySelectorAll('th button[data-table]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const table = document.getElementById(btn.dataset.table);
      const col = Number(btn.dataset.col);
      const th = btn.closest('th');
      const ascending = !th.classList.contains('sorted-asc');
      table.querySelectorAll('th').forEach((h) => { h.classList.remove('sorted-asc', 'sorted-desc'); h.removeAttribute('aria-sort'); });
      th.classList.add(ascending ? 'sorted-asc' : 'sorted-desc');
      th.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
      const rows = [...table.tBodies[0].rows];
      const numeric = th.classList.contains('num');
      rows.sort((a, b) => {
        const av = a.cells[col].textContent.trim();
        const bv = b.cells[col].textContent.trim();
        let cmp;
        if (numeric) {
          cmp = parseFloat(av.replace(/[^0-9.\-]/g, '')) - parseFloat(bv.replace(/[^0-9.\-]/g, ''));
        } else {
          cmp = av.localeCompare(bv);
        }
        return ascending ? cmp : -cmp;
      });
      rows.forEach((r) => table.tBodies[0].appendChild(r));
    });
  });
  root.querySelectorAll('input[data-search]').forEach((input) => {
    input.addEventListener('input', () => {
      const table = document.getElementById(input.dataset.search);
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      [...table.tBodies[0].rows].forEach((row) => {
        const hit = !q || row.textContent.toLowerCase().includes(q);
        row.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      const count = document.querySelector(`[data-count="${input.dataset.search}"]`);
      if (count) count.textContent = `${shown} of ${table.tBodies[0].rows.length} rows`;
    });
  });
}
