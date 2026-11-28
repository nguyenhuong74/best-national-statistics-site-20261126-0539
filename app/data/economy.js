// data/economy.js — national accounts and trade for Caldoria.
// Fictional figures. Sources are the CNSO's own (fictional) publications.

export const GDP = {
  nominal: { 2020: 341.2, 2021: 358.9, 2022: 376.4, 2023: 393.8, 2024: 412.6, 2025: 428.9 }, // billion caldors
  realGrowth: { 2020: -2.1, 2021: 4.6, 2022: 3.1, 2023: 2.8, 2024: 2.4, 2025: 2.9 }, // %
  perCapita: { 2020: 42260, 2021: 44120, 2022: 45890, 2023: 47580, 2024: 49470, 2025: 50980 }, // caldors
};

export const GDP_SOURCE = 'CNSO, National Accounts, 2024 edition (released 30 Sep 2025)';

// Share of gross value added, 2024 (%)
export const SECTORS = [
  { sector: 'Services', share: 68.2 },
  { sector: 'Manufacturing', share: 13.6 },
  { sector: 'Construction', share: 6.1 },
  { sector: 'Agriculture, forestry & fishing', share: 5.4 },
  { sector: 'Energy & water', share: 4.3 },
  { sector: 'Mining & quarrying', share: 2.4 },
];

export const SECTORS_SOURCE = 'CNSO, National Accounts, 2024 edition (released 30 Sep 2025)';

// Trade in goods and services, billion caldors
export const TRADE = [
  { year: 2020, exports: 118.4, imports: 121.7, balance: -3.3 },
  { year: 2021, exports: 129.6, imports: 131.2, balance: -1.6 },
  { year: 2022, exports: 141.8, imports: 142.9, balance: -1.1 },
  { year: 2023, exports: 149.3, imports: 147.6, balance: 1.7 },
  { year: 2024, exports: 158.7, imports: 154.2, balance: 4.5 },
  { year: 2025, exports: 166.2, imports: 160.8, balance: 5.4 },
];

export const TRADE_SOURCE = 'CNSO, Balance of Payments, Q3 2025 (released 05 Nov 2025)';

// Top export goods, 2024 (billion caldors)
export const EXPORTS = [
  { good: 'Machinery and transport equipment', value: 41.2 },
  { good: 'Pharmaceuticals', value: 23.8 },
  { good: 'Food and live animals', value: 18.6 },
  { good: 'Chemicals', value: 15.4 },
  { good: 'Electrical equipment', value: 12.9 },
  { good: 'Timber and wood products', value: 9.7 },
  { good: 'Textiles and clothing', value: 6.3 },
  { good: 'Other manufactured goods', value: 30.8 },
];

export const EXPORTS_SOURCE = 'CNSO, International Trade in Goods, 2024 (released 18 Mar 2025)';

// Government finances, % of GDP. The balance is revenue minus spending;
// debt has fallen every year since 2021 as the deficit narrowed.
export const GOVT = [
  { year: 2020, revenue: 38.4, spending: 44.1, balance: -5.7, debt: 58.2 },
  { year: 2021, revenue: 39.1, spending: 42.8, balance: -3.7, debt: 59.6 },
  { year: 2022, revenue: 39.8, spending: 41.9, balance: -2.1, debt: 58.9 },
  { year: 2023, revenue: 40.2, spending: 41.4, balance: -1.2, debt: 57.4 },
  { year: 2024, revenue: 40.6, spending: 41.1, balance: -0.5, debt: 55.8 },
  { year: 2025, revenue: 40.9, spending: 41.0, balance: -0.1, debt: 54.3 },
];

export const GOVT_SOURCE = 'CNSO / Treasury of Caldoria, Government Finance Statistics, 2024 (released 12 May 2025)';
