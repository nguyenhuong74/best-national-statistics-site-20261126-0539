// data/prices.js — consumer prices and inflation for Caldoria.
// Fictional figures. Sources are the CNSO's own (fictional) publications.

export const CPI = {
  index: { 2019: 102.4, 2020: 103.8, 2021: 106.5, 2022: 112.8, 2023: 117.5, 2024: 120.7, 2025: 123.2 }, // 2018 = 100
  annual: { 2019: 1.8, 2020: 1.4, 2021: 2.6, 2022: 5.9, 2023: 4.2, 2024: 2.7, 2025: 2.1 }, // % change on a year earlier
  monthly2025: [
    { month: 'Jan', value: 0.2 }, { month: 'Feb', value: 0.3 }, { month: 'Mar', value: 0.1 },
    { month: 'Apr', value: 0.4 }, { month: 'May', value: 0.2 }, { month: 'Jun', value: 0.1 },
    { month: 'Jul', value: 0.3 }, { month: 'Aug', value: 0.2 }, { month: 'Sep', value: 0.1 },
    { month: 'Oct', value: 0.2 },
  ], // % change on the previous month, 2025
};

export const CPI_SOURCE = 'CNSO, Consumer Price Index, October 2025 (released 11 Nov 2025)';

// Annual inflation by division, 2025 (%). Weights are the division's share of
// household spending in the CPI basket and sum to 100.
export const DIVISIONS = [
  { division: 'Food and non-alcoholic beverages', inflation: 3.4, weight: 18.2 },
  { division: 'Housing, water, electricity and gas', inflation: 2.8, weight: 24.6 },
  { division: 'Transport', inflation: 1.1, weight: 13.8 },
  { division: 'Health', inflation: 2.2, weight: 5.1 },
  { division: 'Restaurants and hotels', inflation: 3.9, weight: 8.4 },
  { division: 'Recreation and culture', inflation: 1.6, weight: 9.3 },
  { division: 'Clothing and footwear', inflation: 0.8, weight: 4.9 },
  { division: 'Communication', inflation: -0.6, weight: 3.2 },
  { division: 'Education', inflation: 2.4, weight: 2.1 },
  { division: 'Furnishings and household goods', inflation: 1.9, weight: 6.2 },
  { division: 'Alcohol and tobacco', inflation: 4.6, weight: 3.4 },
  { division: 'Miscellaneous goods and services', inflation: 2.0, weight: 0.8 },
];

export const DIVISIONS_SOURCE = 'CNSO, Consumer Price Index, October 2025 (released 11 Nov 2025)';

// Average prices of everyday items, October 2025 (caldors)
export const BASKET = [
  { item: 'Loaf of white bread, 500 g', price: 2.40 },
  { item: 'Fresh milk, 1 litre', price: 1.85 },
  { item: 'Dozen eggs', price: 3.60 },
  { item: 'Chicken breast, 1 kg', price: 11.90 },
  { item: 'Apples, 1 kg', price: 3.20 },
  { item: 'Potatoes, 1 kg', price: 1.45 },
  { item: 'Coffee, ground, 250 g', price: 6.80 },
  { item: 'Petrol, 1 litre', price: 1.94 },
  { item: 'Monthly public transport pass', price: 78.00 },
  { item: 'Cinema ticket, adult', price: 14.50 },
  { item: 'Haircut, men', price: 24.00 },
  { item: 'Men’s jeans', price: 62.00 },
];

export const BASKET_SOURCE = 'CNSO, Average Prices Survey, October 2025 (released 11 Nov 2025)';
