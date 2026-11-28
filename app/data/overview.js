// data/overview.js — headline indicators for the Caldoria dashboard.
// Fictional country, invented figures. Every indicator names its source
// publication and reference year so the dashboard can cite them.

export const YEARS = [2020, 2021, 2022, 2023, 2024, 2025];

export const OVERVIEW = {
  population: { 2020: 8071400, 2021: 8135200, 2022: 8201800, 2023: 8275300, 2024: 8341900, 2025: 8412300 },
  gdp: { 2020: 341.2, 2021: 358.9, 2022: 376.4, 2023: 393.8, 2024: 412.6, 2025: 428.9 }, // billion caldors
  gdpGrowth: { 2020: -2.1, 2021: 4.6, 2022: 3.1, 2023: 2.8, 2024: 2.4, 2025: 2.9 }, // % real
  unemployment: { 2020: 7.8, 2021: 6.9, 2022: 6.1, 2023: 5.6, 2024: 5.1, 2025: 4.8 }, // % of labour force
  inflation: { 2020: 1.4, 2021: 2.6, 2022: 5.9, 2023: 4.2, 2024: 2.7, 2025: 2.1 }, // CPI, annual %
  lifeExpectancy: { 2020: 78.4, 2021: 78.6, 2022: 78.9, 2023: 79.2, 2024: 79.4, 2025: 79.6 }, // years
  medianWage: { 2020: 2840, 2021: 2930, 2022: 3050, 2023: 3190, 2024: 3320, 2025: 3470 }, // caldors per month
  renewables: { 2020: 34, 2021: 37, 2022: 40, 2023: 43, 2024: 46, 2025: 49 }, // % of electricity
};

export const SOURCES = {
  population: 'CNSO, Population Estimates, mid-year 2025 (released 14 Nov 2025)',
  gdp: 'CNSO, National Accounts, 2024 edition (released 30 Sep 2025)',
  unemployment: 'CNSO, Labour Force Survey, Q3 2025 (released 28 Oct 2025)',
  inflation: 'CNSO, Consumer Price Index, October 2025 (released 11 Nov 2025)',
  lifeExpectancy: 'CNSO, Life Tables 2022–2024 (released 17 Jun 2025)',
  medianWage: 'CNSO, Earnings Survey, April 2025 (released 09 Sep 2025)',
  renewables: 'CNSO / Energy Authority, Energy Balance 2024 (released 22 Jul 2025)',
};

// Format helpers shared by every view.
export function fmtInt(n) { return n.toLocaleString('en-GB'); }
export function fmt1(n) { return n.toLocaleString('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
export function pctChange(series, year) {
  const prev = series[year - 1];
  if (prev === undefined) return null;
  return ((series[year] - prev) / prev) * 100;
}
