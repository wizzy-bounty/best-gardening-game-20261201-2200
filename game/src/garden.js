// Garden state and the day-to-day rules: planting, watering, growth, harvest.

import { CROPS, YEAR_DAYS, cropById, seasonOfDay } from './crops.js';

export const COLS = 6;
export const ROWS = 4;

export function createGarden() {
  const beds = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      beds.push({ col: c, row: r, crop: null, progress: 0, moisture: 1, dryDays: 0, justWatered: 0, justHarvested: 0 });
    }
  }
  const seeds = {};
  const basket = {};
  for (const crop of CROPS) { seeds[crop.id] = 4; basket[crop.id] = 0; }
  return {
    day: 1,
    coins: 24,
    beds,
    seeds,
    basket,
    tool: 'can',
    focus: 7,
    mouse: { x: -100, y: -100 },
    message: 'Pick a seed packet, then click a bed to plant.',
    yearOver: false,
    earned: 0,
  };
}

export function growthStage(bed) {
  if (!bed.crop) return 'empty';
  const ratio = bed.progress / cropById(bed.crop).days;
  if (ratio >= 1) return 'ripe';
  if (ratio >= 0.72) return 'budding';
  if (ratio >= 0.38) return 'leafy';
  if (ratio > 0) return 'sprout';
  return 'seed';
}

export function plantSeed(garden, bed, cropId) {
  if (bed.crop) { garden.message = 'That bed is already planted.'; return false; }
  if (garden.seeds[cropId] <= 0) {
    const crop = cropById(cropId);
    if (garden.coins >= crop.seedCost) {
      garden.coins -= crop.seedCost;
      garden.seeds[cropId] += 3;
      garden.message = `Bought 3 ${crop.name} seeds for ${crop.seedCost} coins.`;
    } else {
      garden.message = 'No seeds left and not enough coins.';
      return false;
    }
  }
  garden.seeds[cropId] -= 1;
  bed.crop = cropId;
  bed.progress = 0;
  bed.dryDays = 0;
  garden.message = `${cropById(cropId).name} planted. Water it to help it grow.`;
  return true;
}

export function waterBed(garden, bed) {
  bed.moisture = 3;
  bed.dryDays = 0;
  bed.justWatered = 1;
  garden.message = bed.crop ? 'Watered. Moist soil carries into tomorrow.' : 'Watered the empty bed.';
}

export function harvestBed(garden, bed) {
  if (!bed.crop) { garden.message = 'Nothing to harvest here yet.'; return false; }
  if (growthStage(bed) !== 'ripe') { garden.message = 'Not ripe yet — give it more days.'; return false; }
  const crop = cropById(bed.crop);
  const inSeason = seasonOfDay(garden.day).name === crop.season;
  const price = inSeason ? Math.round(crop.sellPrice * 1.5) : crop.sellPrice;
  garden.basket[bed.crop] += 1;
  garden.coins += price;
  garden.earned += price;
  bed.crop = null;
  bed.progress = 0;
  bed.justHarvested = 1;
  garden.message = `Harvested ${crop.name} for ${price} coins${inSeason ? ' (season bonus!)' : ''}.`;
  return true;
}

export function endDay(garden) {
  if (garden.yearOver) return;
  const season = seasonOfDay(garden.day).name;
  for (const bed of garden.beds) {
    if (bed.crop && growthStage(bed) !== 'ripe') {
      if (bed.moisture > 0) {
        bed.progress += 1;
        if (cropById(bed.crop).season === season) bed.progress += 0.5;
        bed.dryDays = 0;
      } else {
        bed.dryDays += 1;
      }
    }
    bed.moisture = Math.max(0, bed.moisture - 1);
  }
  garden.day += 1;
  if (garden.day > YEAR_DAYS) {
    garden.day = YEAR_DAYS;
    garden.yearOver = true;
    garden.message = 'The year is over. Press R to garden again.';
  } else {
    garden.message = `Day ${garden.day} of ${YEAR_DAYS} — ${seasonOfDay(garden.day).name}.`;
  }
}

export function basketValue(garden) {
  let total = 0;
  for (const crop of CROPS) total += garden.basket[crop.id] * crop.sellPrice;
  return total;
}
