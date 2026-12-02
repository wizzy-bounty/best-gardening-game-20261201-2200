// Moondew Beds entry point: wires state, input and the render loop.

import { createGarden } from './garden.js';
import { drawGarden } from './render.js';
import { attachInput } from './input.js';
import { demoState } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

let garden = shot ? demoState(shot) : createGarden();

attachInput(canvas, () => garden, () => {
  garden = createGarden();
});

function frame(t) {
  for (const bed of garden.beds) {
    if (bed.justWatered > 0) bed.justWatered = Math.max(0, bed.justWatered - 0.008);
    if (bed.justHarvested > 0) bed.justHarvested = Math.max(0, bed.justHarvested - 0.006);
  }
  drawGarden(ctx, garden, t);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
