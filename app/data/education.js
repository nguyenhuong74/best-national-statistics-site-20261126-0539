// data/education.js — education statistics for Caldoria.
// Fictional figures. Sources are the CNSO's own (fictional) publications
// and the (fictional) Caldoria Ministry of Education, named with each figure.

export const EDUCATION = {
  literacy: { 2020: 98.7, 2021: 98.8, 2022: 98.9, 2023: 99.0, 2024: 99.1, 2025: 99.1 }, // % of people aged 15+
  tertiary: { 2020: 36.8, 2021: 38.1, 2022: 39.4, 2023: 40.6, 2024: 41.5, 2025: 42.4 }, // % of people aged 25–34 with a degree
  spending: { 2020: 5.0, 2021: 5.1, 2022: 5.1, 2023: 5.2, 2024: 5.2, 2025: 5.3 }, // % of GDP
  earlyLeavers: { 2020: 9.8, 2021: 9.2, 2022: 8.7, 2023: 8.3, 2024: 7.9, 2025: 7.5 }, // % of 18–24 year olds leaving early
  pupilTeacher: { 2020: 14.8, 2021: 14.6, 2022: 14.4, 2023: 14.2, 2024: 14.0, 2025: 13.9 }, // primary schools
};

export const EDUCATION_SOURCE = 'CNSO, Education Statistics, school year 2024/25 (released 14 Oct 2025)';
export const ATTAINMENT_SOURCE = 'CNSO, Labour Force Survey, Q3 2025 (released 28 Oct 2025)';

// Enrolment by level, school year 2024/25
export const ENROLMENT = [
  { level: 'Pre-primary (ages 3–5)', pupils: 214800, rate: 94.2 },
  { level: 'Primary (ages 6–11)', pupils: 512400, rate: 99.6 },
  { level: 'Lower secondary (ages 12–15)', pupils: 348900, rate: 99.1 },
  { level: 'Upper secondary (ages 16–18)', pupils: 251300, rate: 92.8 },
  { level: 'Vocational and technical', pupils: 148700, rate: 41.3 },
  { level: 'Higher education', pupils: 296200, rate: 58.7 },
];

export const ENROLMENT_SOURCE = 'Ministry of Education, School Census 2024/25 (released 14 Oct 2025)';

// Highest qualification of people aged 25–64, 2025 (%). The shares sum to 100;
// 45.6% hold a tertiary qualification of some kind.
export const ATTAINMENT = [
  { qualification: 'Doctoral or master’s degree', share: 11.8 },
  { qualification: 'Bachelor’s degree', share: 24.6 },
  { qualification: 'Short-cycle tertiary diploma', share: 9.2 },
  { qualification: 'Upper secondary diploma', share: 32.4 },
  { qualification: 'Lower secondary certificate', share: 14.1 },
  { qualification: 'Primary education or less', share: 7.9 },
];

export const ATTAINMENT_SRC = 'CNSO, Labour Force Survey, Q3 2025 (released 28 Oct 2025)';

// Most popular fields of study among new university entrants, 2025
export const FIELDS = [
  { field: 'Business, administration and law', entrants: 18400 },
  { field: 'Health and welfare', entrants: 14200 },
  { field: 'Engineering and construction', entrants: 12800 },
  { field: 'Information and communication technologies', entrants: 11700 },
  { field: 'Natural sciences and mathematics', entrants: 8900 },
  { field: 'Education', entrants: 7600 },
  { field: 'Arts and humanities', entrants: 7300 },
  { field: 'Social sciences and journalism', entrants: 6900 },
];

export const FIELDS_SOURCE = 'CNSO, Higher Education Enrolments, 2025 (released 14 Oct 2025)';
