// data/labour.js — labour market statistics for Caldoria.
// Fictional figures. Sources are the CNSO's own (fictional) publications.

export const LABOUR = {
  employmentRate: { 2020: 66.4, 2021: 67.8, 2022: 69.1, 2023: 70.4, 2024: 71.2, 2025: 71.9 }, // % of people aged 15–64
  unemployment: { 2020: 7.8, 2021: 6.9, 2022: 6.1, 2023: 5.6, 2024: 5.1, 2025: 4.8 }, // % of labour force
  participation: { 2020: 72.1, 2021: 72.9, 2022: 73.6, 2023: 74.5, 2024: 75.1, 2025: 75.5 }, // % of people aged 15–64
  medianWage: { 2020: 2840, 2021: 2930, 2022: 3050, 2023: 3190, 2024: 3320, 2025: 3470 }, // caldors per month, gross
  vacancies: { 2020: 41200, 2021: 58300, 2022: 71400, 2023: 68900, 2024: 65200, 2025: 62800 },
};

export const LABOUR_SOURCE = 'CNSO, Labour Force Survey, Q3 2025 (released 28 Oct 2025)';

// Unemployment by age group, 2025 (%)
export const UNEMP_BY_AGE = [
  { group: '15–24 years', rate: 11.2 },
  { group: '25–34 years', rate: 5.4 },
  { group: '35–44 years', rate: 4.1 },
  { group: '45–54 years', rate: 3.8 },
  { group: '55–64 years', rate: 4.6 },
];

export const UNEMP_AGE_SOURCE = 'CNSO, Labour Force Survey, Q3 2025 (released 28 Oct 2025)';

// Employment by industry, 2025 (thousands of people). The industries sum to
// 3,886 thousand — about 3.9 million people in work, matching the 71.9%
// employment rate of the working-age population.
export const EMPLOYMENT_BY_SECTOR = [
  { sector: 'Health and social care', workers: 612 },
  { sector: 'Wholesale and retail trade', workers: 588 },
  { sector: 'Manufacturing', workers: 471 },
  { sector: 'Education', workers: 402 },
  { sector: 'Professional and technical services', workers: 356 },
  { sector: 'Construction', workers: 289 },
  { sector: 'Public administration', workers: 241 },
  { sector: 'Transport and storage', workers: 198 },
  { sector: 'Hospitality and food', workers: 187 },
  { sector: 'Agriculture and fishing', workers: 164 },
  { sector: 'Information and communication', workers: 152 },
  { sector: 'Other services', workers: 226 },
];

export const EMPLOYMENT_SOURCE = 'CNSO, Labour Force Survey, Q3 2025 (released 28 Oct 2025)';

// Median monthly gross wage by occupation, 2025 (caldors)
export const WAGES = [
  { occupation: 'Managers', wage: 5840 },
  { occupation: 'Professionals', wage: 4620 },
  { occupation: 'Technicians and associate professionals', wage: 3710 },
  { occupation: 'Clerical support workers', wage: 2980 },
  { occupation: 'Service and sales workers', wage: 2640 },
  { occupation: 'Skilled agricultural workers', wage: 2410 },
  { occupation: 'Craft and related trades workers', wage: 3190 },
  { occupation: 'Plant and machine operators', wage: 3050 },
  { occupation: 'Elementary occupations', wage: 2230 },
];

export const WAGES_SOURCE = 'CNSO, Earnings Survey, April 2025 (released 09 Sep 2025)';
