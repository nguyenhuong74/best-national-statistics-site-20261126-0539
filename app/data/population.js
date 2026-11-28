// data/population.js — population and demographics for Caldoria.
// Fictional figures, invented for this site. Sources are the CNSO's own
// (fictional) publications, named with each table so a visitor can check them.

export const POP = {
  total: { 2020: 8071400, 2021: 8135200, 2022: 8201800, 2023: 8275300, 2024: 8341900, 2025: 8412300 },
  growth: { 2020: 0.6, 2021: 0.8, 2022: 0.8, 2023: 0.9, 2024: 0.8, 2025: 0.8 }, // % per year
  medianAge: { 2020: 39.8, 2021: 40.1, 2022: 40.4, 2023: 40.7, 2024: 41.0, 2025: 41.2 },
  urban: { 2020: 66.1, 2021: 66.6, 2022: 67.1, 2023: 67.6, 2024: 68.0, 2025: 68.4 }, // % living in towns and cities
  fertility: { 2020: 1.71, 2021: 1.68, 2022: 1.66, 2023: 1.64, 2024: 1.63, 2025: 1.62 }, // children per woman
  births: { 2020: 91200, 2021: 90400, 2022: 89800, 2023: 89100, 2024: 88700, 2025: 88300 },
  deaths: { 2020: 68400, 2021: 67100, 2022: 66300, 2023: 65900, 2024: 65400, 2025: 65100 },
  netMigration: { 2020: 12400, 2021: 16800, 2022: 18200, 2023: 19700, 2024: 18900, 2025: 19300 },
};

// Age structure, 2025 (thousands of people). The groups sum to 8,412 thousand,
// matching the 2025 mid-year total of 8,412,300.
export const AGE_GROUPS_2025 = [
  { group: '0–14 years', value: 1329 },
  { group: '15–24 years', value: 1012 },
  { group: '25–44 years', value: 2387 },
  { group: '45–64 years', value: 2148 },
  { group: '65–79 years', value: 1089 },
  { group: '80 years and over', value: 447 },
];

export const AGE_SOURCE = 'CNSO, Population Estimates by Age, 2025 (released 14 Nov 2025)';

// Six provinces, 2025
export const REGIONS = [
  { region: 'Aldergate', population: 2145300, area: 4820, density: 445, capital: 'Aldergate City', change: 1.1 },
  { region: 'Northmarch', population: 1538200, area: 12480, density: 123, capital: 'Kestrel', change: 0.6 },
  { region: 'Vellorin', population: 1289400, area: 8930, density: 144, capital: 'Vellorin', change: 0.9 },
  { region: 'Southerly Coast', population: 1104700, area: 6210, density: 178, capital: 'Port Halden', change: 1.3 },
  { region: 'High Tarn', population: 987400, area: 15840, density: 62, capital: 'Tarnwick', change: 0.2 },
  { region: 'Eastfield', population: 1347300, area: 7420, density: 182, capital: 'Marrowfield', change: 0.7 },
];

export const REGIONS_SOURCE = 'CNSO, Regional Population Estimates, 2025 (released 14 Nov 2025)';

// Largest towns and cities, 2025
export const CITIES = [
  { city: 'Aldergate City', population: 1186400 },
  { city: 'Port Halden', population: 486200 },
  { city: 'Kestrel', population: 391500 },
  { city: 'Vellorin', population: 342800 },
  { city: 'Marrowfield', population: 287400 },
  { city: 'Tarnwick', population: 198600 },
  { city: 'Bramley', population: 154300 },
  { city: 'Corvin Bay', population: 121900 },
];

export const CITIES_SOURCE = 'CNSO, Urban Area Estimates, 2025 (released 14 Nov 2025)';

export const VITAL_SOURCE = 'CNSO, Vital Statistics, 2024 (released 09 Apr 2025)';
