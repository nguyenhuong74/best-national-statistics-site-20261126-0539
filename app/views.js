// views.js — renders every section of the Caldoria statistics site.
// Each route renders a full page into #view: headline figures with sources,
// charts drawn by charts.js, and sortable/searchable tables from tables.js.
// The reference year comes from the header's year selector (state.year).

import { barChart, lineChart, donutChart, rankBars } from './charts.js';
import { dataTable } from './tables.js';
import { OVERVIEW, SOURCES, YEARS, fmtInt, fmt1, pctChange } from './data/overview.js';
import * as pop from './data/population.js';
import * as econ from './data/economy.js';
import * as lab from './data/labour.js';
import * as health from './data/health.js';
import * as edu from './data/education.js';
import * as env from './data/environment.js';
import * as prices from './data/prices.js';

function kpi(label, value, changeHtml, src, accent = '') {
  return `<div class="kpi ${accent}"><div class="kpi-label">${label}</div>
    <div class="kpi-value">${value}</div><div class="kpi-change">${changeHtml}</div>
    <div class="kpi-src">${src}</div></div>`;
}
function changeLine(series, year, unit = '%', invert = false) {
  const c = pctChange(series, year);
  if (c === null) return '<span class="flat">First year in series</span>';
  const good = invert ? c < 0 : c > 0;
  const cls = c === 0 ? 'flat' : (good ? 'up' : 'down');
  const arrow = c > 0 ? '▲' : c < 0 ? '▼' : '•';
  return `<span class="${cls}">${arrow} ${Math.abs(c).toFixed(1)}${unit} on ${year - 1}</span>`;
}
function pointChange(series, year, unit = 'pp', invert = false) {
  const prev = series[year - 1];
  if (prev === undefined) return '<span class="flat">First year in series</span>';
  const d = series[year] - prev;
  // invert: for series where a fall is good news (unemployment, debt, CO2…).
  const good = invert ? d < 0 : d > 0;
  const cls = d === 0 ? 'flat' : (good ? 'up' : 'down');
  const arrow = d > 0 ? '▲' : d < 0 ? '▼' : '•';
  return `<span class="${cls}">${arrow} ${Math.abs(d).toFixed(1)} ${unit} on ${year - 1}</span>`;
}
function srcNote(text) { return `<p class="source-note"><strong>Source:</strong> ${text}</p>`; }
function yearLabels(series) { return YEARS.map(String); }
function yearValues(series) { return YEARS.map((y) => series[y]); }

function sectionLinks() {
  const items = [
    ['#/population', 'Population', '8.41 million people, regions and towns'],
    ['#/economy', 'Economy', 'GDP, trade and government finances'],
    ['#/labour', 'Labour', 'Jobs, wages and unemployment'],
    ['#/health', 'Health', 'Life expectancy and causes of death'],
    ['#/education', 'Education', 'Schools, attainment and fields of study'],
    ['#/environment', 'Environment & Energy', 'Emissions, renewables and air quality'],
    ['#/prices', 'Prices', 'Inflation by division and average prices'],
  ];
  return `<div class="section-links">${items.map(([href, t, d]) =>
    `<a href="${href}"><strong>${t}</strong><span>${d}</span></a>`).join('')}</div>`;
}

// ---- Overview ---------------------------------------------------------------
export function viewOverview(state) {
  const y = state.year;
  return `
  <h1>Caldoria in numbers</h1>
  <p class="lede">The official statistics of the Republic of Caldoria, published by the Caldoria
  National Statistics Office. Start with the headline figures for ${y}, then explore each topic —
  every figure names its source and release date.</p>
  <p class="updated">Reference year: <strong>${y}</strong> · Change the year in the header to see earlier figures.</p>
  <div class="kpis">
    ${kpi('Population', fmtInt(OVERVIEW.population[y]), changeLine(OVERVIEW.population, y), SOURCES.population)}
    ${kpi('GDP', fmt1(OVERVIEW.gdp[y]) + ' bn caldors', `<span class="up">▲ ${OVERVIEW.gdpGrowth[y].toFixed(1)}% real growth</span>`, SOURCES.gdp, 'gold')}
    ${kpi('Unemployment', fmt1(OVERVIEW.unemployment[y]) + '%', pointChange(OVERVIEW.unemployment, y, 'pp', true), SOURCES.unemployment, 'green')}
    ${kpi('Inflation (CPI)', fmt1(OVERVIEW.inflation[y]) + '%', pointChange(OVERVIEW.inflation, y, 'pp', true), SOURCES.inflation)}
    ${kpi('Life expectancy', fmt1(OVERVIEW.lifeExpectancy[y]) + ' years', pointChange(OVERVIEW.lifeExpectancy, y, 'years'), SOURCES.lifeExpectancy)}
    ${kpi('Median monthly wage', fmtInt(OVERVIEW.medianWage[y]) + ' caldors', changeLine(OVERVIEW.medianWage, y), SOURCES.medianWage, 'gold')}
    ${kpi('Renewable electricity', OVERVIEW.renewables[y] + '%', pointChange(OVERVIEW.renewables, y), SOURCES.renewables, 'green')}
    ${kpi('Population growth', fmt1(pop.POP.growth[y]) + '%', pointChange(pop.POP.growth, y), SOURCES.population)}
  </div>
  <h2>How Caldoria has changed</h2>
  <div class="grid-2">
    <div class="card">
      <p class="chart-title">Population, 2020–2025</p>
      <p class="chart-sub">Mid-year population, millions of people</p>
      ${lineChart({ labels: yearLabels(), values: yearValues(OVERVIEW.population).map((v) => v / 1e6), format: (v) => v.toFixed(2) + 'm', yLabel: 'Population in millions' })}
      ${srcNote(SOURCES.population)}
    </div>
    <div class="card">
      <p class="chart-title">Real GDP growth, 2020–2025</p>
      <p class="chart-sub">Annual change in GDP, percent</p>
      ${barChart({ labels: yearLabels(), values: yearValues(OVERVIEW.gdpGrowth), color: '#2e7d4f', format: (v) => v.toFixed(1) + '%', yLabel: 'GDP growth, percent' })}
      ${srcNote(SOURCES.gdp)}
    </div>
  </div>
  <div class="card">
    <h3>At a glance — ${y}</h3>
    <ul class="key-list">
      <li><span>People living in towns and cities</span><b>${fmt1(pop.POP.urban[y])}%</b></li>
      <li><span>Median age</span><b>${fmt1(pop.POP.medianAge[y])} years</b></li>
      <li><span>Children per woman (fertility rate)</span><b>${pop.POP.fertility[y].toFixed(2)}</b></li>
      <li><span>Employment rate (ages 15–64)</span><b>${fmt1(lab.LABOUR.employmentRate[y])}%</b></li>
      <li><span>Share of electricity from renewables</span><b>${env.ENVIRONMENT.renewables[y]}%</b></li>
      <li><span>CO₂ per person</span><b>${fmt1(env.ENVIRONMENT.co2PerCapita[y])} tonnes</b></li>
    </ul>
    <p class="source-note">Sources: ${SOURCES.population}; ${SOURCES.unemployment}; ${SOURCES.renewables}.</p>
  </div>
  <div class="callout gold"><p><strong>New this month:</strong> the October 2025 Consumer Price Index (inflation 2.1%)
  and the mid-year population estimates were released on 11 and 14 November. See <a href="#/prices">Prices</a>
  and <a href="#/population">Population</a> for the full tables.</p></div>
  <h2>Explore the statistics</h2>
  ${sectionLinks()}`;
}

// ---- Population -------------------------------------------------------------
export function viewPopulation(state) {
  const y = state.year;
  const regions = pop.REGIONS.map((r) => ({
    region: r.region, capital: r.capital,
    population: fmtInt(r.population), area: fmtInt(r.area),
    density: fmtInt(r.density), change: '+' + r.change.toFixed(1) + '%',
  }));
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Population</p>
  <h1>Population &amp; demographics</h1>
  <p class="lede">Caldoria had <strong>${fmtInt(pop.POP.total[y])} people</strong> in mid-${y}, up
  ${fmt1(pop.POP.growth[y])}% on the year before. Births, deaths and migration for ${y} are shown below.</p>
  <div class="kpis">
    ${kpi('Total population', fmtInt(pop.POP.total[y]), changeLine(pop.POP.total, y), SOURCES.population)}
    ${kpi('Median age', fmt1(pop.POP.medianAge[y]) + ' years', pointChange(pop.POP.medianAge, y, 'years'), SOURCES.population, 'gold')}
    ${kpi('Urban population', fmt1(pop.POP.urban[y]) + '%', pointChange(pop.POP.urban, y), SOURCES.population, 'green')}
    ${kpi('Fertility rate', pop.POP.fertility[y].toFixed(2), pointChange(pop.POP.fertility, y), SOURCES.population)}
  </div>
  <h2>Age structure, 2025</h2>
  <div class="grid-2">
    <div class="card">
      <p class="chart-title">People by age group, 2025</p>
      <p class="chart-sub">Thousands of people</p>
      ${barChart({ labels: pop.AGE_GROUPS_2025.map((g) => g.group.replace(' years', '')), values: pop.AGE_GROUPS_2025.map((g) => g.value), format: (v) => fmtInt(v), yLabel: 'Thousands of people' })}
      ${srcNote(pop.AGE_SOURCE)}
    </div>
    <div class="card">
      <h3>Births, deaths and migration</h3>
      <ul class="key-list">
        <li><span>Births in ${y}</span><b>${fmtInt(pop.POP.births[y])}</b></li>
        <li><span>Deaths in ${y}</span><b>${fmtInt(pop.POP.deaths[y])}</b></li>
        <li><span>Natural change (births minus deaths)</span><b>+${fmtInt(pop.POP.births[y] - pop.POP.deaths[y])}</b></li>
        <li><span>Net migration in ${y}</span><b>+${fmtInt(pop.POP.netMigration[y])}</b></li>
      </ul>
      <p class="source-note">Source: ${pop.VITAL_SOURCE}.</p>
      <div class="callout"><p>Caldoria's population is still growing, but more slowly than a decade ago:
      births have fallen every year since 2020 while net migration has stayed near 19,000 a year.</p></div>
    </div>
  </div>
  <h2>Regions</h2>
  ${dataTable({ id: 'regions', caption: 'Population by province, 2025 — click a heading to sort, type to filter',
    columns: [
      { key: 'region', label: 'Province' }, { key: 'capital', label: 'Capital' },
      { key: 'population', label: 'Population', num: true }, { key: 'area', label: 'Area (km²)', num: true },
      { key: 'density', label: 'People per km²', num: true }, { key: 'change', label: 'Change on 2024', num: true },
    ], rows: regions })}
  ${srcNote(pop.REGIONS_SOURCE)}
  <h2>Largest towns and cities, 2025</h2>
  <div class="card">
    ${rankBars({ rows: pop.CITIES.map((c) => ({ label: c.city, value: c.population })), format: (v) => fmtInt(v) })}
    ${srcNote(pop.CITIES_SOURCE)}
  </div>`;
}

// ---- Economy ----------------------------------------------------------------
export function viewEconomy(state) {
  const y = state.year;
  const tradeRow = econ.TRADE.find((t) => t.year === y) ?? econ.TRADE[econ.TRADE.length - 1];
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Economy</p>
  <h1>Economy</h1>
  <p class="lede">Caldoria's economy was worth <strong>${fmt1(econ.GDP.nominal[y])} billion caldors</strong> in ${y},
  or ${fmtInt(econ.GDP.perCapita[y])} caldors per person, growing ${econ.GDP.realGrowth[y].toFixed(1)}% in real terms.</p>
  <div class="kpis">
    ${kpi('GDP', fmt1(econ.GDP.nominal[y]) + ' bn', `<span class="up">▲ ${econ.GDP.realGrowth[y].toFixed(1)}% real growth</span>`, econ.GDP_SOURCE)}
    ${kpi('GDP per person', fmtInt(econ.GDP.perCapita[y]) + ' caldors', changeLine(econ.GDP.perCapita, y), econ.GDP_SOURCE, 'gold')}
    ${kpi(`Exports (${tradeRow.year})`, fmt1(tradeRow.exports) + ' bn', changeLine(Object.fromEntries(econ.TRADE.map((t) => [t.year, t.exports])), y), econ.TRADE_SOURCE, 'green')}
    ${kpi('Government debt', fmt1(econ.GOVT.find((g) => g.year === y).debt) + '% of GDP', pointChange(Object.fromEntries(econ.GOVT.map((g) => [g.year, g.debt])), y, 'pp', true), econ.GOVT_SOURCE)}
  </div>
  <h2>What Caldoria makes</h2>
  <div class="grid-2">
    <div class="card">
      <p class="chart-title">Share of gross value added by sector, 2024</p>
      <p class="chart-sub">Percent of all value added</p>
      ${donutChart({ segments: econ.SECTORS.map((s, i) => ({ label: s.sector, value: s.share, color: ['#0b3d66', '#f2a900', '#2e7d4f', '#7fb069', '#5b8db2', '#c97b2d'][i] })), center: 'Services 68%' })}
      ${srcNote(econ.SECTORS_SOURCE)}
    </div>
    <div class="card">
      <p class="chart-title">GDP per person, 2020–2025</p>
      <p class="chart-sub">Caldors per person, current prices</p>
      ${lineChart({ labels: yearLabels(), values: yearValues(econ.GDP.perCapita), color: '#0b3d66', format: (v) => fmtInt(Math.round(v)), yLabel: 'Caldors per person' })}
      ${srcNote(econ.GDP_SOURCE)}
    </div>
  </div>
  <h2>Trade in goods and services</h2>
  ${dataTable({ id: 'trade', caption: 'Exports, imports and the trade balance, billion caldors',
    columns: [
      { key: 'year', label: 'Year', num: true }, { key: 'exports', label: 'Exports', num: true },
      { key: 'imports', label: 'Imports', num: true }, { key: 'balance', label: 'Balance', num: true },
    ],
    rows: econ.TRADE.map((t) => ({ year: t.year, exports: fmt1(t.exports), imports: fmt1(t.imports), balance: (t.balance >= 0 ? '+' : '') + fmt1(t.balance) })) })}
  ${srcNote(econ.TRADE_SOURCE)}
  <h2>Top export goods, 2024</h2>
  <div class="card">
    ${rankBars({ rows: econ.EXPORTS.map((e) => ({ label: e.good, value: e.value })), format: (v) => fmt1(v) + ' bn', color: '#2e7d4f' })}
    ${srcNote(econ.EXPORTS_SOURCE)}
  </div>
  <h2>Government finances</h2>
  ${dataTable({ id: 'govt', caption: 'Government revenue, spending, balance and debt, % of GDP',
    columns: [
      { key: 'year', label: 'Year', num: true }, { key: 'revenue', label: 'Revenue', num: true },
      { key: 'spending', label: 'Spending', num: true }, { key: 'balance', label: 'Balance', num: true },
      { key: 'debt', label: 'Debt', num: true },
    ],
    rows: econ.GOVT.map((g) => ({ year: g.year, revenue: fmt1(g.revenue), spending: fmt1(g.spending), balance: (g.balance >= 0 ? '+' : '') + fmt1(g.balance), debt: fmt1(g.debt) })) })}
  ${srcNote(econ.GOVT_SOURCE)}`;
}

// ---- Labour -----------------------------------------------------------------
export function viewLabour(state) {
  const y = state.year;
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Labour</p>
  <h1>Labour market</h1>
  <p class="lede">In ${y}, <strong>${fmt1(lab.LABOUR.employmentRate[y])}%</strong> of people aged 15–64 were in work
  and <strong>${fmt1(lab.LABOUR.unemployment[y])}%</strong> of the labour force was unemployed.
  The median gross wage was <strong>${fmtInt(lab.LABOUR.medianWage[y])} caldors a month</strong>.</p>
  <div class="kpis">
    ${kpi('Employment rate', fmt1(lab.LABOUR.employmentRate[y]) + '%', pointChange(lab.LABOUR.employmentRate, y), lab.LABOUR_SOURCE)}
    ${kpi('Unemployment', fmt1(lab.LABOUR.unemployment[y]) + '%', pointChange(lab.LABOUR.unemployment, y, 'pp', true), lab.LABOUR_SOURCE, 'green')}
    ${kpi('Labour force participation', fmt1(lab.LABOUR.participation[y]) + '%', pointChange(lab.LABOUR.participation, y), lab.LABOUR_SOURCE, 'gold')}
    ${kpi('Job vacancies', fmtInt(lab.LABOUR.vacancies[y]), changeLine(lab.LABOUR.vacancies, y), lab.LABOUR_SOURCE)}
  </div>
  <h2>Unemployment over time</h2>
  <div class="grid-2">
    <div class="card">
      <p class="chart-title">Unemployment rate, 2020–2025</p>
      <p class="chart-sub">Percent of the labour force</p>
      ${lineChart({ labels: yearLabels(), values: yearValues(lab.LABOUR.unemployment), color: '#b3261e', format: (v) => v.toFixed(1) + '%', yLabel: 'Unemployment, percent' })}
      ${srcNote(lab.LABOUR_SOURCE)}
    </div>
    <div class="card">
      <p class="chart-title">Unemployment by age, 2025</p>
      <p class="chart-sub">Percent of the labour force in each age group</p>
      ${barChart({ labels: lab.UNEMP_BY_AGE.map((a) => a.group.replace(' years', '')), values: lab.UNEMP_BY_AGE.map((a) => a.rate), color: '#0b3d66', format: (v) => v.toFixed(1) + '%', yLabel: 'Unemployment, percent' })}
      ${srcNote(lab.UNEMP_AGE_SOURCE)}
      <div class="callout"><p>Young people are hit hardest: unemployment among 15–24 year olds (11.2%)
      is more than twice the national rate.</p></div>
    </div>
  </div>
  <h2>Where people work</h2>
  ${dataTable({ id: 'employment', caption: 'Employment by industry, 2025 — thousands of people',
    columns: [
      { key: 'sector', label: 'Industry' }, { key: 'workers', label: 'Workers (thousands)', num: true },
    ],
    rows: lab.EMPLOYMENT_BY_SECTOR.map((s) => ({ sector: s.sector, workers: fmtInt(s.workers) })) })}
  ${srcNote(lab.EMPLOYMENT_SOURCE)}
  <h2>Pay by occupation</h2>
  ${dataTable({ id: 'wages', caption: 'Median monthly gross wage by occupation, April 2025 — caldors',
    columns: [
      { key: 'occupation', label: 'Occupation' }, { key: 'wage', label: 'Median wage', num: true },
    ],
    rows: lab.WAGES.map((w) => ({ occupation: w.occupation, wage: fmtInt(w.wage) })) })}
  ${srcNote(lab.WAGES_SOURCE)}`;
}

// ---- Health -----------------------------------------------------------------
export function viewHealth(state) {
  const y = state.year;
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Health</p>
  <h1>Health</h1>
  <p class="lede">A newborn in Caldoria in ${y} could expect to live <strong>${fmt1(health.HEALTH.lifeExpectancy[y])} years</strong>
  — ${fmt1(health.HEALTH.lifeExpectancyWomen[y])} for women and ${fmt1(health.HEALTH.lifeExpectancyMen[y])} for men.
  Infant mortality was <strong>${fmt1(health.HEALTH.infantMortality[y])} deaths per 1,000 live births</strong>.</p>
  <div class="kpis">
    ${kpi('Life expectancy', fmt1(health.HEALTH.lifeExpectancy[y]) + ' years', pointChange(health.HEALTH.lifeExpectancy, y, 'years'), health.HEALTH_SOURCE)}
    ${kpi('Infant mortality', fmt1(health.HEALTH.infantMortality[y]) + ' / 1,000', pointChange(health.HEALTH.infantMortality, y, 'per 1,000', true), health.HEALTH_SOURCE, 'green')}
    ${kpi('Health spending', fmt1(health.HEALTH.healthSpending[y]) + '% of GDP', pointChange(health.HEALTH.healthSpending, y), health.HEALTH_SOURCE, 'gold')}
    ${kpi('Doctors per 1,000 people', fmt1(health.HEALTH.doctorsPer1000[y]), pointChange(health.HEALTH.doctorsPer1000, y), health.CARE_SOURCE)}
  </div>
  <h2>How long people live</h2>
  <div class="grid-2">
    <div class="card">
      <p class="chart-title">Life expectancy at birth, 2020–2025</p>
      <p class="chart-sub">Years</p>
      ${lineChart({ labels: yearLabels(), values: yearValues(health.HEALTH.lifeExpectancy), color: '#2e7d4f', format: (v) => v.toFixed(1), yLabel: 'Years' })}
      ${srcNote(health.HEALTH_SOURCE)}
    </div>
    <div class="card">
      <h3>What people die of, 2024</h3>
      ${donutChart({ segments: health.CAUSES.map((c, i) => ({ label: c.cause, value: c.share, color: ['#0b3d66', '#f2a900', '#2e7d4f', '#7fb069', '#5b8db2', '#c97b2d', '#8a5a9e', '#9aa7b1'][i] })), center: 'Circulatory 31%' })}
      ${srcNote(health.CAUSES_SOURCE)}
    </div>
  </div>
  <h2>How people rate their own health, 2025</h2>
  <div class="card">
    ${rankBars({ rows: health.SELF_HEALTH.map((s) => ({ label: s.level, value: s.share })), format: (v) => v.toFixed(1) + '%', color: '#2e7d4f' })}
    ${srcNote(health.SELF_HEALTH_SOURCE)}
  </div>
  <h2>Health behaviours, 2025</h2>
  ${dataTable({ id: 'behaviours', caption: 'Share of adults, % — from the Health Interview Survey',
    columns: [
      { key: 'behaviour', label: 'Behaviour' }, { key: 'value', label: 'Share of adults (%)', num: true },
    ],
    rows: health.BEHAVIOURS.map((b) => ({ behaviour: b.behaviour, value: fmt1(b.value) })) })}
  ${srcNote(health.BEHAVIOURS_SOURCE)}`;
}

// ---- Education ---------------------------------------------------------------
export function viewEducation(state) {
  const y = state.year;
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Education</p>
  <h1>Education</h1>
  <p class="lede">In ${y}, <strong>${fmt1(edu.EDUCATION.literacy[y])}%</strong> of adults could read and write,
  <strong>${fmt1(edu.EDUCATION.tertiary[y])}%</strong> of 25–34 year olds held a degree, and Caldoria spent
  <strong>${fmt1(edu.EDUCATION.spending[y])}% of GDP</strong> on education.</p>
  <div class="kpis">
    ${kpi('Adult literacy', fmt1(edu.EDUCATION.literacy[y]) + '%', pointChange(edu.EDUCATION.literacy, y), edu.EDUCATION_SOURCE)}
    ${kpi('Degree holders, 25–34', fmt1(edu.EDUCATION.tertiary[y]) + '%', pointChange(edu.EDUCATION.tertiary, y), edu.ATTAINMENT_SOURCE, 'gold')}
    ${kpi('Education spending', fmt1(edu.EDUCATION.spending[y]) + '% of GDP', pointChange(edu.EDUCATION.spending, y), edu.EDUCATION_SOURCE, 'green')}
    ${kpi('Early school leavers', fmt1(edu.EDUCATION.earlyLeavers[y]) + '%', pointChange(edu.EDUCATION.earlyLeavers, y, 'pp', true), edu.EDUCATION_SOURCE)}
  </div>
  <h2>Enrolment, school year 2024/25</h2>
  ${dataTable({ id: 'enrolment', caption: 'Pupils and students by level, with the enrolment rate',
    columns: [
      { key: 'level', label: 'Level' }, { key: 'pupils', label: 'Pupils / students', num: true },
      { key: 'rate', label: 'Enrolment rate (%)', num: true },
    ],
    rows: edu.ENROLMENT.map((e) => ({ level: e.level, pupils: fmtInt(e.pupils), rate: fmt1(e.rate) })) })}
  ${srcNote(edu.ENROLMENT_SOURCE)}
  <div class="grid-2">
    <div class="card">
      <h3>Highest qualification, ages 25–64, 2025</h3>
      ${donutChart({ segments: edu.ATTAINMENT.map((a, i) => ({ label: a.qualification, value: a.share, color: ['#0b3d66', '#f2a900', '#2e7d4f', '#7fb069', '#5b8db2', '#c97b2d'][i] })), center: 'Degree 46%' })}
      ${srcNote(edu.ATTAINMENT_SRC)}
    </div>
    <div class="card">
      <p class="chart-title">Tertiary attainment, 2020–2025</p>
      <p class="chart-sub">Percent of 25–34 year olds with a degree</p>
      ${lineChart({ labels: yearLabels(), values: yearValues(edu.EDUCATION.tertiary), color: '#0b3d66', format: (v) => v.toFixed(1) + '%', yLabel: 'Percent' })}
      ${srcNote(edu.ATTAINMENT_SOURCE)}
      <div class="callout green"><p>Degree holding among young adults has risen 5.6 points since 2020,
      driven by record university entry in 2024 and 2025.</p></div>
    </div>
  </div>
  <h2>What new students study, 2025</h2>
  <div class="card">
    ${rankBars({ rows: edu.FIELDS.map((f) => ({ label: f.field, value: f.entrants })), format: (v) => fmtInt(v) + ' entrants' })}
    ${srcNote(edu.FIELDS_SOURCE)}
  </div>`;
}

// ---- Environment & energy -----------------------------------------------------
export function viewEnvironment(state) {
  const y = state.year;
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Environment &amp; Energy</p>
  <h1>Environment &amp; energy</h1>
  <p class="lede">In ${y}, <strong>${env.ENVIRONMENT.renewables[y]}%</strong> of Caldoria's electricity came from renewables,
  CO₂ emissions were <strong>${fmt1(env.ENVIRONMENT.co2PerCapita[y])} tonnes per person</strong>, and
  <strong>${fmt1(env.ENVIRONMENT.forestCover[y])}%</strong> of the land was forest.</p>
  <div class="kpis">
    ${kpi('Renewable electricity', env.ENVIRONMENT.renewables[y] + '%', pointChange(env.ENVIRONMENT.renewables, y), env.ENERGY_SOURCE, 'green')}
    ${kpi('CO₂ per person', fmt1(env.ENVIRONMENT.co2PerCapita[y]) + ' tonnes', pointChange(env.ENVIRONMENT.co2PerCapita, y, 'tonnes', true), env.ENVIRONMENT_SOURCE)}
    ${kpi('Forest cover', fmt1(env.ENVIRONMENT.forestCover[y]) + '%', pointChange(env.ENVIRONMENT.forestCover, y), env.ENVIRONMENT_SOURCE, 'green')}
    ${kpi('Waste recycled', fmt1(env.ENVIRONMENT.recycling[y]) + '%', pointChange(env.ENVIRONMENT.recycling, y), env.ENVIRONMENT_SOURCE, 'gold')}
  </div>
  <h2>Where electricity comes from</h2>
  <div class="grid-2">
    <div class="card">
      <h3>Generation mix, 2024</h3>
      ${donutChart({ segments: env.ENERGY_MIX.map((e, i) => ({ label: e.source, value: e.share, color: ['#2e7d4f', '#7fb069', '#c97b2d', '#f2a900', '#5b8db2', '#8a5a9e', '#0b3d66', '#9aa7b1'][i] })), center: 'Hydro 28%' })}
      ${srcNote(env.ENERGY_MIX_SOURCE)}
    </div>
    <div class="card">
      <p class="chart-title">Renewable share of electricity, 2020–2025</p>
      <p class="chart-sub">Percent of generation</p>
      ${lineChart({ labels: yearLabels(), values: yearValues(env.ENVIRONMENT.renewables), color: '#2e7d4f', format: (v) => v + '%', yLabel: 'Percent' })}
      ${srcNote(env.ENERGY_SOURCE)}
      <div class="callout green"><p>Wind and solar have added 15 points of renewable share since 2020;
      coal has fallen from 18% of generation to under 10%.</p></div>
    </div>
  </div>
  <h2>Greenhouse gas emissions by sector, 2024</h2>
  <div class="card">
    ${rankBars({ rows: env.EMISSIONS.map((e) => ({ label: e.sector, value: e.emissions })), format: (v) => fmt1(v) + ' Mt CO₂e', color: '#2e7d4f' })}
    ${srcNote(env.EMISSIONS_SOURCE)}
  </div>
  <h2>Air quality in the largest cities, 2024</h2>
  ${dataTable({ id: 'air', caption: 'Days with good air and average PM2.5 (µg/m³)',
    columns: [
      { key: 'city', label: 'City' }, { key: 'goodDays', label: 'Days with good air', num: true },
      { key: 'pm25', label: 'Average PM2.5', num: true },
    ],
    rows: env.AIR.map((a) => ({ city: a.city, goodDays: fmtInt(a.goodDays), pm25: fmt1(a.pm25) })) })}
  ${srcNote(env.AIR_SOURCE)}`;
}

// ---- Prices ------------------------------------------------------------------
export function viewPrices(state) {
  const y = state.year;
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Prices</p>
  <h1>Prices &amp; inflation</h1>
  <p class="lede">Consumer prices rose <strong>${fmt1(prices.CPI.annual[y])}%</strong> in the year to October ${y}.
  The consumer price index stood at <strong>${fmt1(prices.CPI.index[y])}</strong> (2018 = 100).</p>
  <div class="kpis">
    ${kpi('Inflation (CPI)', fmt1(prices.CPI.annual[y]) + '%', pointChange(prices.CPI.annual, y, 'pp', true), prices.CPI_SOURCE)}
    ${kpi('CPI index', fmt1(prices.CPI.index[y]), changeLine(prices.CPI.index, y), prices.CPI_SOURCE, 'gold')}
    ${kpi('Food inflation', fmt1(prices.DIVISIONS[0].inflation) + '%', '<span class="flat">October 2025</span>', prices.DIVISIONS_SOURCE, 'green')}
    ${kpi('Housing inflation', fmt1(prices.DIVISIONS[1].inflation) + '%', '<span class="flat">October 2025</span>', prices.DIVISIONS_SOURCE)}
  </div>
  <div class="tabs" role="tablist" aria-label="Price charts">
    <button type="button" role="tab" aria-selected="true" data-tab="annual">Annual inflation</button>
    <button type="button" role="tab" aria-selected="false" data-tab="monthly">Monthly change in 2025</button>
  </div>
  <div class="grid-2">
    <div class="card" data-panel="annual">
      <p class="chart-title">Annual inflation, 2019–2025</p>
      <p class="chart-sub">Percent change on a year earlier</p>
      ${lineChart({ labels: Object.keys(prices.CPI.annual), values: Object.values(prices.CPI.annual), color: '#b3261e', format: (v) => v.toFixed(1) + '%', yLabel: 'Inflation, percent' })}
      ${srcNote(prices.CPI_SOURCE)}
    </div>
    <div class="card" data-panel="monthly">
      <p class="chart-title">Monthly price change, 2025</p>
      <p class="chart-sub">Percent change on the previous month</p>
      ${barChart({ labels: prices.CPI.monthly2025.map((m) => m.month), values: prices.CPI.monthly2025.map((m) => m.value), color: '#0b3d66', format: (v) => v.toFixed(1) + '%', yLabel: 'Monthly change, percent' })}
      ${srcNote(prices.CPI_SOURCE)}
    </div>
  </div>
  <h2>Inflation by division, October 2025</h2>
  ${dataTable({ id: 'divisions', caption: 'Annual inflation and the weight of each division in the CPI basket',
    columns: [
      { key: 'division', label: 'Division' }, { key: 'inflation', label: 'Inflation (%)', num: true },
      { key: 'weight', label: 'Weight in basket (%)', num: true },
    ],
    rows: prices.DIVISIONS.map((d) => ({ division: d.division, inflation: fmt1(d.inflation), weight: fmt1(d.weight) })) })}
  ${srcNote(prices.DIVISIONS_SOURCE)}
  <h2>What things cost, October 2025</h2>
  <div class="grid-2">
    <div class="card">
      ${dataTable({ id: 'basket', caption: 'Average prices of everyday items, caldors', searchable: false,
        columns: [
          { key: 'item', label: 'Item' }, { key: 'price', label: 'Price', num: true },
        ],
        rows: prices.BASKET.map((b) => ({ item: b.item, price: fmt1(b.price) })) })}
      ${srcNote(prices.BASKET_SOURCE)}
    </div>
    <div class="card">
      <h3>How to read the CPI</h3>
      <p>The Consumer Price Index tracks the price of a fixed basket of about 700 goods and services
      bought by a typical Caldorian household. The index is set to 100 in 2018; a reading of 123.2 means
      prices are 23.2% higher than in 2018.</p>
      <p>Inflation of 2.1% means the same basket costs 2.1% more than a year ago. The CNSO publishes the
      CPI on the second Tuesday of each month.</p>
      <div class="callout gold"><p><strong>Biggest movers in October 2025:</strong> alcohol and tobacco (+4.6%),
      restaurants and hotels (+3.9%) and food (+3.4%). Communication prices fell 0.6%.</p></div>
    </div>
  </div>`;
}
