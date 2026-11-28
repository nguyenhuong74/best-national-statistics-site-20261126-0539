// data/health.js — health statistics for Caldoria.
// Fictional figures. Sources are the CNSO's own (fictional) publications
// and the (fictional) Caldoria Health Authority, named with each figure.

export const HEALTH = {
  lifeExpectancy: { 2020: 78.4, 2021: 78.6, 2022: 78.9, 2023: 79.2, 2024: 79.4, 2025: 79.6 }, // years at birth
  lifeExpectancyWomen: { 2020: 81.2, 2021: 81.4, 2022: 81.7, 2023: 81.9, 2024: 82.1, 2025: 82.3 },
  lifeExpectancyMen: { 2020: 75.7, 2021: 75.9, 2022: 76.2, 2023: 76.5, 2024: 76.8, 2025: 77.0 },
  infantMortality: { 2020: 3.9, 2021: 3.7, 2022: 3.5, 2023: 3.3, 2024: 3.2, 2025: 3.1 }, // deaths per 1,000 live births
  healthSpending: { 2020: 9.1, 2021: 9.4, 2022: 9.6, 2023: 9.7, 2024: 9.8, 2025: 9.9 }, // % of GDP
  doctorsPer1000: { 2020: 3.4, 2021: 3.5, 2022: 3.6, 2023: 3.7, 2024: 3.8, 2025: 3.9 },
  bedsPer1000: { 2020: 4.6, 2021: 4.5, 2022: 4.5, 2023: 4.4, 2024: 4.4, 2025: 4.3 },
};

export const HEALTH_SOURCE = 'CNSO, Life Tables 2022–2024 and Health Accounts 2024 (released 17 Jun 2025)';
export const CARE_SOURCE = 'Caldoria Health Authority, Health Workforce Register, 2025 (released 02 Oct 2025)';

// Leading causes of death, 2024 (share of all deaths, %). The shares sum to 100.
export const CAUSES = [
  { cause: 'Diseases of the circulatory system', share: 31.4 },
  { cause: 'Cancer (malignant neoplasms)', share: 26.8 },
  { cause: 'Diseases of the respiratory system', share: 9.2 },
  { cause: 'Diseases of the nervous system', share: 6.1 },
  { cause: 'External causes (accidents, injuries)', share: 5.3 },
  { cause: 'Diseases of the digestive system', share: 4.7 },
  { cause: 'Mental and behavioural disorders', share: 3.9 },
  { cause: 'All other causes', share: 12.6 },
];

export const CAUSES_SOURCE = 'CNSO, Causes of Death, 2024 (released 21 Aug 2025)';

// Self-reported health, 2025 (% of people aged 16 and over)
export const SELF_HEALTH = [
  { level: 'Very good', share: 28.4 },
  { level: 'Good', share: 41.2 },
  { level: 'Fair', share: 21.6 },
  { level: 'Bad', share: 6.8 },
  { level: 'Very bad', share: 2.0 },
];

export const SELF_HEALTH_SOURCE = 'CNSO, Health Interview Survey, 2025 (released 30 Sep 2025)';

// Health behaviours, 2025 (% of adults)
export const BEHAVIOURS = [
  { behaviour: 'Daily smokers', value: 14.2 },
  { behaviour: 'Drink alcohol at least weekly', value: 38.6 },
  { behaviour: 'Physically active 150+ minutes a week', value: 52.3 },
  { behaviour: 'Overweight (BMI 25 or more)', value: 47.8 },
  { behaviour: 'Eat five portions of fruit and vegetables a day', value: 31.5 },
];

export const BEHAVIOURS_SOURCE = 'CNSO, Health Interview Survey, 2025 (released 30 Sep 2025)';
