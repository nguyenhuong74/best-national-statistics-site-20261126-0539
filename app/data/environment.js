// data/environment.js — environment and energy statistics for Caldoria.
// Fictional figures. Sources are the CNSO's own (fictional) publications
// and the (fictional) Caldoria Energy Authority, named with each figure.

export const ENVIRONMENT = {
  renewables: { 2020: 34, 2021: 37, 2022: 40, 2023: 43, 2024: 46, 2025: 49 }, // % of electricity generated
  co2PerCapita: { 2020: 5.9, 2021: 5.7, 2022: 5.5, 2023: 5.2, 2024: 5.0, 2025: 4.8 }, // tonnes per person
  forestCover: { 2020: 36.8, 2021: 37.1, 2022: 37.4, 2023: 37.7, 2024: 38.0, 2025: 38.3 }, // % of land area
  recycling: { 2020: 41.2, 2021: 43.0, 2022: 44.8, 2023: 46.1, 2024: 47.6, 2025: 48.9 }, // % of household waste recycled
  protectedLand: { 2020: 16.4, 2021: 16.8, 2022: 17.2, 2023: 17.6, 2024: 18.1, 2025: 18.5 }, // % of land area protected
  energyUse: { 2020: 3.9, 2021: 3.8, 2022: 3.8, 2023: 3.7, 2024: 3.6, 2025: 3.6 }, // tonnes of oil equivalent per person
};

export const ENVIRONMENT_SOURCE = 'CNSO, Environment Statistics, 2024 (released 22 Jul 2025)';
export const ENERGY_SOURCE = 'CNSO / Energy Authority, Energy Balance 2024 (released 22 Jul 2025)';

// Electricity generation mix, 2024 (%). The shares sum to 100.
export const ENERGY_MIX = [
  { source: 'Hydro', share: 28.4 },
  { source: 'Wind', share: 17.6 },
  { source: 'Natural gas', share: 22.1 },
  { source: 'Solar', share: 8.9 },
  { source: 'Biomass', share: 6.3 },
  { source: 'Coal', share: 9.8 },
  { source: 'Nuclear', share: 4.2 },
  { source: 'Other', share: 2.7 },
];

export const ENERGY_MIX_SOURCE = 'CNSO / Energy Authority, Energy Balance 2024 (released 22 Jul 2025)';

// Greenhouse gas emissions by sector, 2024 (million tonnes CO₂ equivalent)
export const EMISSIONS = [
  { sector: 'Energy supply', emissions: 12.4 },
  { sector: 'Transport', emissions: 9.8 },
  { sector: 'Industry', emissions: 7.6 },
  { sector: 'Agriculture', emissions: 6.1 },
  { sector: 'Buildings', emissions: 3.4 },
  { sector: 'Waste', emissions: 1.9 },
];

export const EMISSIONS_SOURCE = 'CNSO, Greenhouse Gas Inventory, 2024 (released 22 Jul 2025)';

// Air quality: days with good air (PM2.5 within guideline) in the six largest cities, 2024
export const AIR = [
  { city: 'Aldergate City', goodDays: 312, pm25: 9.8 },
  { city: 'Port Halden', goodDays: 328, pm25: 8.4 },
  { city: 'Kestrel', goodDays: 301, pm25: 11.2 },
  { city: 'Vellorin', goodDays: 319, pm25: 9.1 },
  { city: 'Marrowfield', goodDays: 296, pm25: 12.0 },
  { city: 'Tarnwick', goodDays: 341, pm25: 7.2 },
];

export const AIR_SOURCE = 'CNSO, Air Quality Monitoring Network, 2024 (released 22 Jul 2025)';
