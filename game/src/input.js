// Mouse and keyboard input: tool selection, bed actions, ending the day.

import { CROPS } from './crops.js';
import { COLS, plantSeed, waterBed, harvestBed, endDay } from './garden.js';
import { LAYOUT, bedAtPoint } from './render.js';

export function applyTool(garden, bed) {
  if (garden.yearOver) return;
  if (garden.tool === 'can') waterBed(garden, bed);
  else if (garden.tool === 'hand') harvestBed(garden, bed);
  else plantSeed(garden, bed, garden.tool);
}

function toolAtPoint(x, y) {
  if (x >= 16 && x < 146 && y >= 98 && y < 150) return 'can';
  if (x >= 16 && x < 146 && y >= 156 && y < 196) return 'hand';
  for (let i = 0; i < CROPS.length; i++) {
    const top = 234 + i * 56;
    if (x >= 16 && x < 146 && y >= top && y < top + 48) return CROPS[i].id;
  }
  return null;
}

export function attachInput(canvas, getGarden, onRestart) {
  canvas.addEventListener('mousemove', (e) => {
    const garden = getGarden();
    const r = canvas.getBoundingClientRect();
    garden.mouse.x = (e.clientX - r.left) * (LAYOUT.width / r.width);
    garden.mouse.y = (e.clientY - r.top) * (LAYOUT.height / r.height);
    const bed = bedAtPoint(garden, garden.mouse.x, garden.mouse.y);
    if (bed) garden.focus = bed.row * COLS + bed.col;
  });
  canvas.addEventListener('click', (e) => {
    const garden = getGarden();
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * (LAYOUT.width / r.width);
    const y = (e.clientY - r.top) * (LAYOUT.height / r.height);
    const b = LAYOUT.endDay;
    if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) { endDay(garden); return; }
    const tool = toolAtPoint(x, y);
    if (tool) { garden.tool = tool; return; }
    const bed = bedAtPoint(garden, x, y);
    if (bed) { garden.focus = bed.row * COLS + bed.col; applyTool(garden, bed); }
  });
  window.addEventListener('keydown', (e) => {
    const garden = getGarden();
    const key = e.key.toLowerCase();
    if (key === 'r' && garden.yearOver) { onRestart(); return; }
    if (key === 'w') garden.tool = 'can';
    else if (key === 'h') garden.tool = 'hand';
    else if (key >= '1' && key <= '5') garden.tool = CROPS[Number(key) - 1].id;
    else if (key === ' ') { e.preventDefault(); endDay(garden); }
    else if (key === 'enter') applyTool(garden, garden.beds[garden.focus]);
    else if (key === 'arrowleft') garden.focus = Math.max(0, garden.focus - 1);
    else if (key === 'arrowright') garden.focus = Math.min(garden.beds.length - 1, garden.focus + 1);
    else if (key === 'arrowup') garden.focus = Math.max(0, garden.focus - COLS);
    else if (key === 'arrowdown') garden.focus = Math.min(garden.beds.length - 1, garden.focus + COLS);
  });
}
