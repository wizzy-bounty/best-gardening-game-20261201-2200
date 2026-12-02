// Canvas drawing: beds, crops at every stage, panels, calendar, watering can.

import { CROPS, SEASONS, YEAR_DAYS, cropById, seasonOfDay } from './crops.js';
import { COLS, ROWS, growthStage, basketValue } from './garden.js';

export const LAYOUT = {
  width: 980, height: 620,
  gardenX: 162, gardenY: 66, bedW: 100, bedH: 112, gap: 8,
  leftX: 8, leftW: 146, rightX: 812, rightW: 160,
  endDay: { x: 822, y: 470, w: 140, h: 40 },
};

export function bedRect(bed) {
  return {
    x: LAYOUT.gardenX + bed.col * (LAYOUT.bedW + LAYOUT.gap),
    y: LAYOUT.gardenY + bed.row * (LAYOUT.bedH + LAYOUT.gap),
    w: LAYOUT.bedW, h: LAYOUT.bedH,
  };
}

export function bedAtPoint(garden, x, y) {
  for (const bed of garden.beds) {
    const r = bedRect(bed);
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return bed;
  }
  return null;
}

function seeded(n) {
  let s = (n * 2654435761) % 4294967296;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCrop(ctx, bed, cx, cy) {
  const crop = cropById(bed.crop);
  const stage = growthStage(bed);
  const rand = seeded(bed.col * 17 + bed.row * 31 + 7);
  const wilted = bed.dryDays >= 2;
  const leaf = wilted ? '#a9b06a' : crop.leaf;
  if (stage === 'seed') {
    ctx.fillStyle = '#e8dcc0';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.arc(cx + i * 14, cy + 16, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = leaf;
    ctx.beginPath(); ctx.ellipse(cx, cy + 8, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
    return;
  }
  const size = stage === 'sprout' ? 0.45 : stage === 'leafy' ? 0.8 : 1;
  ctx.strokeStyle = '#3d6b33';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy + 26); ctx.lineTo(cx, cy - 4 * size); ctx.stroke();
  ctx.fillStyle = leaf;
  const leaves = stage === 'sprout' ? 3 : 9;
  for (let i = 0; i < leaves; i++) {
    const a = rand() * Math.PI * 2;
    const d = (6 + rand() * 20) * size;
    const lx = cx + Math.cos(a) * d;
    const ly = cy - 8 * size + Math.sin(a) * d * 0.55;
    ctx.beginPath(); ctx.ellipse(lx, ly, 11 * size + 3, 6 * size + 2, a, 0, Math.PI * 2); ctx.fill();
  }
  if (stage === 'budding' || stage === 'ripe') {
    const fruits = stage === 'ripe' ? 4 : 3;
    const fr = stage === 'ripe' ? 9 : 5;
    for (let i = 0; i < fruits; i++) {
      const a = rand() * Math.PI * 2;
      const d = 8 + rand() * 16;
      const fx = cx + Math.cos(a) * d;
      const fy = cy - 4 + Math.sin(a) * d * 0.5;
      ctx.fillStyle = i % 2 ? crop.fruit2 : crop.fruit;
      ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath(); ctx.arc(fx - fr * 0.3, fy - fr * 0.3, fr * 0.3, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (stage === 'ripe') {
    ctx.fillStyle = '#fff6b8';
    for (const [dx, dy] of [[-26, -26], [24, -30], [2, -40]]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx, cy + dy - 6); ctx.lineTo(cx + dx + 2, cy + dy);
      ctx.lineTo(cx + dx, cy + dy + 6); ctx.lineTo(cx + dx - 2, cy + dy);
      ctx.closePath(); ctx.fill();
    }
  }
}

function drawBed(ctx, garden, bed, t) {
  const r = bedRect(bed);
  ctx.fillStyle = '#8a5a33';
  roundRect(ctx, r.x - 3, r.y - 3, r.w + 6, r.h + 6, 8); ctx.fill();
  const soil = ['#b08954', '#97703f', '#7a5230', '#5d3d22'][bed.moisture];
  ctx.fillStyle = soil;
  roundRect(ctx, r.x, r.y, r.w, r.h, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.18)';
  ctx.lineWidth = 2;
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath(); ctx.moveTo(r.x + 8, r.y + i * 28); ctx.lineTo(r.x + r.w - 8, r.y + i * 28); ctx.stroke();
  }
  if (bed.crop) drawCrop(ctx, bed, r.x + r.w / 2, r.y + r.h / 2 - 4);
  if (bed.justWatered > 0) {
    ctx.fillStyle = 'rgba(120,200,255,.85)';
    for (let i = 0; i < 7; i++) {
      const dx = r.x + 16 + i * 12;
      const dy = r.y + 8 + ((t * 0.12 + i * 9) % 34);
      ctx.beginPath(); ctx.ellipse(dx, dy, 2.4, 4, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (bed.justHarvested > 0) {
    ctx.fillStyle = '#fff6b8';
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Picked!', r.x + r.w / 2, r.y + 24);
  }
  if (garden.focus === bed.row * COLS + bed.col) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    roundRect(ctx, r.x - 5, r.y - 5, r.w + 10, r.h + 10, 9); ctx.stroke();
  }
}

export function drawWateringCan(ctx, x, y, pouring) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(pouring ? -0.5 : -0.12);
  ctx.fillStyle = '#3f7fbf';
  ctx.beginPath();
  ctx.moveTo(-14, -8); ctx.lineTo(14, -8); ctx.lineTo(11, 14); ctx.lineTo(-11, 14);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#356da6';
  ctx.fillRect(-14, -12, 28, 5);
  ctx.strokeStyle = '#356da6';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(12, -4); ctx.lineTo(28, 4); ctx.stroke();
  ctx.fillStyle = '#9fc6e8';
  ctx.beginPath(); ctx.ellipse(30, 5, 5, 4, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c5a8a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-4, -14, 9, Math.PI, 0); ctx.stroke();
  ctx.restore();
  if (pouring) {
    ctx.fillStyle = 'rgba(120,200,255,.9)';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.ellipse(x + 34 + i * 3, y + 16 + i * 7, 2, 3.6, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function drawCalendar(ctx, garden) {
  const season = seasonOfDay(garden.day);
  ctx.fillStyle = 'rgba(255,255,255,.92)';
  roundRect(ctx, 330, 6, 320, 50, 8); ctx.fill();
  ctx.fillStyle = '#274b22';
  ctx.font = 'bold 19px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${season.name} · Day ${garden.day} of ${YEAR_DAYS}`, 344, 27);
  for (let d = 1; d <= YEAR_DAYS; d++) {
    const x = 346 + (d - 1) * 10.4;
    ctx.fillStyle = d < garden.day ? '#8fbf6f' : d === garden.day ? '#e4572e' : '#d8e4cc';
    ctx.beginPath(); ctx.arc(x, 39, 3.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#5b7a52';
  ctx.font = '10.5px system-ui, sans-serif';
  SEASONS.forEach((s, i) => ctx.fillText(s.name, 344 + i * 73, 52));
}

function drawLeftPanel(ctx, garden) {
  ctx.fillStyle = 'rgba(255,255,255,.92)';
  roundRect(ctx, LAYOUT.leftX, 66, LAYOUT.leftW, 472, 10); ctx.fill();
  ctx.fillStyle = '#274b22';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('IN HAND', 18, 90);
  const canSel = garden.tool === 'can';
  ctx.fillStyle = canSel ? '#dceffc' : '#f2f5ec';
  roundRect(ctx, 16, 98, 130, 52, 8); ctx.fill();
  if (canSel) { ctx.strokeStyle = '#3f7fbf'; ctx.lineWidth = 2.5; roundRect(ctx, 16, 98, 130, 52, 8); ctx.stroke(); }
  drawWateringCan(ctx, 36, 126, false);
  ctx.fillStyle = '#274b22';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillText('Watering Can', 68, 122);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillText('key W', 68, 138);
  const handSel = garden.tool === 'hand';
  ctx.fillStyle = handSel ? '#ffe9c9' : '#f2f5ec';
  roundRect(ctx, 16, 156, 130, 40, 8); ctx.fill();
  if (handSel) { ctx.strokeStyle = '#e07b24'; ctx.lineWidth = 2.5; roundRect(ctx, 16, 156, 130, 40, 8); ctx.stroke(); }
  ctx.fillStyle = '#274b22';
  ctx.font = 'bold 12.5px system-ui, sans-serif';
  ctx.fillText('Harvest Hand', 24, 180);
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('key H', 140, 180);
  ctx.textAlign = 'left';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.fillText('SEED PACKETS', 18, 224);
  CROPS.forEach((crop, i) => {
    const y = 234 + i * 56;
    const sel = garden.tool === crop.id;
    ctx.fillStyle = sel ? '#e6f4d8' : '#f2f5ec';
    roundRect(ctx, 16, y, 130, 48, 8); ctx.fill();
    if (sel) { ctx.strokeStyle = '#57a64b'; ctx.lineWidth = 2.5; roundRect(ctx, 16, y, 130, 48, 8); ctx.stroke(); }
    ctx.fillStyle = crop.fruit;
    ctx.beginPath(); ctx.arc(34, y + 24, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = crop.leaf;
    ctx.beginPath(); ctx.ellipse(34, y + 12, 7, 3.5, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#274b22';
    ctx.font = 'bold 12.5px system-ui, sans-serif';
    ctx.fillText(crop.name, 50, y + 20);
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(`${crop.days}d · ${crop.season}`, 50, y + 36);
    ctx.textAlign = 'right';
    ctx.fillText(`×${garden.seeds[crop.id]}`, 140, y + 20);
    ctx.textAlign = 'left';
  });
}

function drawRightPanel(ctx, garden) {
  ctx.fillStyle = 'rgba(255,255,255,.92)';
  roundRect(ctx, LAYOUT.rightX, 66, LAYOUT.rightW, 472, 10); ctx.fill();
  ctx.fillStyle = '#274b22';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('HARVEST BASKET', 822, 90);
  CROPS.forEach((crop, i) => {
    const y = 106 + i * 34;
    ctx.fillStyle = crop.fruit;
    ctx.beginPath(); ctx.arc(834, y + 8, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#274b22';
    ctx.font = '12.5px system-ui, sans-serif';
    ctx.fillText(crop.name, 848, y + 12);
    ctx.textAlign = 'right';
    ctx.fillText(`×${garden.basket[crop.id]}`, 962, y + 12);
    ctx.textAlign = 'left';
  });
  ctx.strokeStyle = '#c9d8ba';
  ctx.beginPath(); ctx.moveTo(822, 282); ctx.lineTo(962, 282); ctx.stroke();
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(`Basket value ${basketValue(garden)}`, 822, 304);
  ctx.fillText(`Coins ${garden.coins}`, 822, 326);
  ctx.fillText(`Earned ${garden.earned}`, 822, 348);
  const season = seasonOfDay(garden.day);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#5b7a52';
  ctx.fillText(`${season.name} bonus:`, 822, 380);
  ctx.fillText('in-season crops grow', 822, 398);
  ctx.fillText('faster and sell for', 822, 416);
  ctx.fillText('half again as much.', 822, 434);
  const b = LAYOUT.endDay;
  ctx.fillStyle = garden.yearOver ? '#b9c4ae' : '#57a64b';
  roundRect(ctx, b.x, b.y, b.w, b.h, 9); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(garden.yearOver ? 'Year over' : 'End Day ▸', b.x + b.w / 2, b.y + 26);
  ctx.textAlign = 'left';
}

export function drawGarden(ctx, garden, t) {
  const season = seasonOfDay(garden.day);
  const sky = ctx.createLinearGradient(0, 0, 0, LAYOUT.height);
  sky.addColorStop(0, season.sky);
  sky.addColorStop(0.35, season.ground);
  sky.addColorStop(1, '#4e7d3a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
  ctx.fillStyle = season.accent;
  ctx.beginPath(); ctx.arc(916, 34, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#274b22';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Moondew Beds', 16, 34);
  ctx.font = '12.5px system-ui, sans-serif';
  ctx.fillText('a gardening game', 16, 52);
  drawCalendar(ctx, garden);
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#274b22';
  ctx.fillText(`🪙 ${garden.coins}`, 806, 34);
  ctx.textAlign = 'left';
  drawLeftPanel(ctx, garden);
  drawRightPanel(ctx, garden);
  for (const bed of garden.beds) drawBed(ctx, garden, bed, t);
  if (garden.tool === 'can') {
    const focusBed = garden.beds[garden.focus];
    const r = bedRect(focusBed);
    const pouring = focusBed.justWatered > 0;
    drawWateringCan(ctx, garden.mouse.x > 0 ? garden.mouse.x : r.x + r.w / 2, garden.mouse.y > 0 ? garden.mouse.y : r.y + 26, pouring);
  }
  ctx.fillStyle = 'rgba(255,255,255,.92)';
  roundRect(ctx, 8, 548, 964, 64, 10); ctx.fill();
  ctx.fillStyle = '#274b22';
  ctx.font = 'bold 13.5px system-ui, sans-serif';
  ctx.fillText(garden.message, 18, 572);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#5b7a52';
  ctx.fillText('Click a bed to use the tool in hand · 1–5 seeds · W watering can · H harvest hand · Arrows + Enter · Space ends the day', 18, 594);
  if (garden.yearOver) {
    ctx.fillStyle = 'rgba(20,35,16,.72)';
    ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Year complete!', LAYOUT.width / 2, 280);
    ctx.font = '19px system-ui, sans-serif';
    ctx.fillText(`Coins ${garden.coins} · Basket value ${basketValue(garden)} · Earned ${garden.earned}`, LAYOUT.width / 2, 318);
    ctx.font = '15px system-ui, sans-serif';
    ctx.fillText('Press R to garden another year', LAYOUT.width / 2, 352);
    ctx.textAlign = 'left';
  }
}
