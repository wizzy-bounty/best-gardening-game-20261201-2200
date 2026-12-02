// Fixed garden states for the maker's screenshots (?shot=cover|watering|harvest|season).

import { createGarden } from './garden.js';

function setBed(garden, index, crop, progress, moisture) {
  const bed = garden.beds[index];
  bed.crop = crop;
  bed.progress = progress;
  bed.moisture = moisture;
  bed.dryDays = 0;
}

export function demoState(name) {
  const garden = createGarden();
  if (name === 'watering') {
    garden.day = 4;
    garden.tool = 'can';
    garden.focus = 8;
    garden.coins = 31;
    garden.message = 'Watering the spring sprouts — moist soil carries into tomorrow.';
    setBed(garden, 0, 'radish', 1, 3);
    setBed(garden, 1, 'radish', 2, 2);
    setBed(garden, 2, 'carrot', 1, 3);
    setBed(garden, 6, 'carrot', 2, 2);
    setBed(garden, 7, 'radish', 0, 3);
    setBed(garden, 8, 'carrot', 1, 3);
    setBed(garden, 3, 'radish', 0, 2);
    setBed(garden, 4, 'carrot', 1, 1);
    setBed(garden, 9, 'tomato', 1, 2);
    setBed(garden, 10, 'radish', 1, 3);
    setBed(garden, 12, 'tomato', 1, 1);
    setBed(garden, 13, 'radish', 1, 2);
    setBed(garden, 14, 'carrot', 0, 2);
    setBed(garden, 15, 'radish', 2, 1);
    garden.beds[8].justWatered = 1;
    garden.basket.radish = 2;
    garden.earned = 10;
    return garden;
  }
  if (name === 'harvest') {
    garden.day = 16;
    garden.tool = 'hand';
    garden.focus = 14;
    garden.coins = 96;
    garden.message = 'Autumn pumpkins are ripe — the harvest hand picks them for the basket.';
    setBed(garden, 0, 'pumpkin', 6, 2);
    setBed(garden, 1, 'pumpkin', 5, 2);
    setBed(garden, 2, 'carrot', 3, 1);
    setBed(garden, 3, 'tomato', 4, 2);
    setBed(garden, 6, 'pumpkin', 4, 3);
    setBed(garden, 7, 'moonmelon', 6, 2);
    setBed(garden, 8, 'radish', 2, 1);
    setBed(garden, 9, 'carrot', 2, 2);
    setBed(garden, 12, 'tomato', 3, 2);
    setBed(garden, 13, 'pumpkin', 6, 3);
    setBed(garden, 14, 'pumpkin', 6, 2);
    setBed(garden, 15, 'moonmelon', 5, 1);
    setBed(garden, 4, 'pumpkin', 5, 2);
    setBed(garden, 5, 'carrot', 2, 1);
    setBed(garden, 10, 'tomato', 4, 2);
    setBed(garden, 11, 'radish', 2, 2);
    setBed(garden, 16, 'moonmelon', 6, 2);
    setBed(garden, 17, 'pumpkin', 3, 3);
    setBed(garden, 18, 'radish', 1, 2);
    setBed(garden, 19, 'carrot', 3, 2);
    setBed(garden, 20, 'tomato', 2, 1);
    setBed(garden, 22, 'carrot', 1, 2);
    setBed(garden, 23, 'pumpkin', 6, 2);
    garden.beds[14].justHarvested = 1;
    garden.basket.pumpkin = 3;
    garden.basket.tomato = 2;
    garden.basket.carrot = 4;
    garden.basket.radish = 5;
    garden.earned = 141;
    return garden;
  }
  if (name === 'season') {
    garden.day = 24;
    garden.tool = 'can';
    garden.focus = 10;
    garden.coins = 158;
    garden.message = 'Late autumn — moonmelons ripen as the year runs down.';
    setBed(garden, 0, 'moonmelon', 8, 2);
    setBed(garden, 1, 'pumpkin', 6, 2);
    setBed(garden, 2, 'pumpkin', 5, 1);
    setBed(garden, 3, 'carrot', 3, 2);
    setBed(garden, 6, 'tomato', 4, 2);
    setBed(garden, 7, 'moonmelon', 7, 3);
    setBed(garden, 8, 'pumpkin', 4, 2);
    setBed(garden, 9, 'radish', 2, 1);
    setBed(garden, 12, 'carrot', 2, 2);
    setBed(garden, 13, 'moonmelon', 8, 2);
    setBed(garden, 14, 'tomato', 3, 1);
    setBed(garden, 15, 'pumpkin', 6, 3);
    setBed(garden, 18, 'radish', 1, 2);
    setBed(garden, 19, 'carrot', 3, 2);
    setBed(garden, 20, 'moonmelon', 6, 2);
    setBed(garden, 21, 'tomato', 4, 2);
    garden.basket.moonmelon = 2;
    garden.basket.pumpkin = 4;
    garden.basket.tomato = 3;
    garden.basket.carrot = 6;
    garden.basket.radish = 7;
    garden.earned = 233;
    return garden;
  }
  garden.day = 9;
  garden.tool = 'can';
  garden.focus = 9;
  garden.coins = 74;
  garden.message = 'Summer in the beds — water the tomatoes, pick what is ripe.';
  setBed(garden, 0, 'tomato', 4, 2);
  setBed(garden, 1, 'tomato', 3, 3);
  setBed(garden, 2, 'radish', 2, 1);
  setBed(garden, 3, 'carrot', 2, 2);
  setBed(garden, 4, 'moonmelon', 4, 2);
  setBed(garden, 6, 'carrot', 3, 2);
  setBed(garden, 7, 'tomato', 2, 3);
  setBed(garden, 8, 'radish', 1, 2);
  setBed(garden, 9, 'tomato', 4, 3);
  setBed(garden, 10, 'pumpkin', 3, 1);
  setBed(garden, 12, 'radish', 0, 2);
  setBed(garden, 13, 'carrot', 1, 3);
  setBed(garden, 14, 'moonmelon', 6, 2);
  setBed(garden, 15, 'tomato', 1, 2);
  setBed(garden, 5, 'carrot', 2, 2);
  setBed(garden, 11, 'radish', 1, 3);
  setBed(garden, 17, 'tomato', 2, 2);
  setBed(garden, 18, 'pumpkin', 2, 2);
  setBed(garden, 19, 'radish', 2, 3);
  setBed(garden, 20, 'carrot', 3, 1);
  setBed(garden, 21, 'tomato', 3, 2);
  setBed(garden, 22, 'moonmelon', 3, 2);
  setBed(garden, 23, 'pumpkin', 4, 1);
  garden.beds[9].justWatered = 1;
  garden.basket.tomato = 2;
  garden.basket.radish = 3;
  garden.basket.carrot = 2;
  garden.earned = 63;
  return garden;
}
