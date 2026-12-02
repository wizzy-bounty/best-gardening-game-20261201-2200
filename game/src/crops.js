// Crop catalogue and the season calendar for Moondew Beds.

export const CROPS = [
  { id: 'radish',    name: 'Radish',    days: 2, seedCost: 2, sellPrice: 5,  season: 'Spring', leaf: '#57a64b', fruit: '#e4572e', fruit2: '#f6f0e6' },
  { id: 'carrot',    name: 'Carrot',    days: 3, seedCost: 3, sellPrice: 8,  season: 'Spring', leaf: '#4c9a45', fruit: '#f08c28', fruit2: '#f7b267' },
  { id: 'tomato',    name: 'Tomato',    days: 4, seedCost: 4, sellPrice: 13, season: 'Summer', leaf: '#3f8f3a', fruit: '#d93b2b', fruit2: '#ef6f5c' },
  { id: 'pumpkin',   name: 'Pumpkin',   days: 6, seedCost: 6, sellPrice: 22, season: 'Autumn', leaf: '#5d9b4a', fruit: '#e07b24', fruit2: '#f2a541' },
  { id: 'moonmelon', name: 'Moonmelon', days: 8, seedCost: 9, sellPrice: 38, season: 'Summer', leaf: '#6aae8f', fruit: '#bfe3c8', fruit2: '#eaf7ee' },
];

export const SEASONS = [
  { name: 'Spring', sky: '#bfe6f5', ground: '#7dbb63', accent: '#f7c8d8' },
  { name: 'Summer', sky: '#aee3f7', ground: '#6fae52', accent: '#ffe08a' },
  { name: 'Autumn', sky: '#f7d9b0', ground: '#a98a4e', accent: '#e07b24' },
  { name: 'Winter', sky: '#dfeaf2', ground: '#9db8a4', accent: '#ffffff' },
];

export const DAYS_PER_SEASON = 7;
export const YEAR_DAYS = DAYS_PER_SEASON * SEASONS.length;

export function seasonOfDay(day) {
  const idx = Math.min(SEASONS.length - 1, Math.floor((day - 1) / DAYS_PER_SEASON));
  return SEASONS[idx];
}

export function cropById(id) {
  return CROPS.find((c) => c.id === id);
}
