const floor = 3.05;
const gravity = 15;
const interval = 1 / 48;

function ring(ctx, x, y, radius, alpha, colour) {
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * 0.29, 0, 0, Math.PI * 2);
  ctx.stroke();
}

export function createWater() {
  let stream = [];
  let splashes = [];
  let time = 0;
  let previous = null;
  let next = 0;
  let lastSplash = 0;

  return function drawWater(ctx, tip, angle, dt) {
    time += dt;
    const flow = Math.min(1, Math.max(0, (angle - 0.4) / 0.46));
    const source = {
      x: tip.sx, y: tip.sy, width: 0.055 + 0.17 * flow,
      vx: 1.12 + 0.48 * flow, vy: 0.6 + 0.8 * flow, born: time
    };

    if (flow > 0) {
      if (!previous) {
        next = time;
        previous = source;
      }
      while (next <= time) {
        const f = (time - next) / dt;
        stream.push({
          ...source, born: next,
          x: source.x + (previous.x - source.x) * f,
          y: source.y + (previous.y - source.y) * f
        });
        next += interval;
      }
      previous = source;
    } else {
      previous = null;
    }
    if (!stream.length && !splashes.length) return;

    const rows = [];
    stream = stream.filter(part => {
      const age = time - part.born;
      const x = part.x + part.vx * age;
      const y = part.y + part.vy * age + gravity * age * age / 2;
      if (y >= floor) {
        if (time - lastSplash > 0.095) {
          splashes.push({ x, born: time, width: part.width });
          lastSplash = time;
        }
        return false;
      }
      const radius = part.width * (1 + 0.09 * Math.sin(part.born * 34)) / Math.sqrt(1 + age * 3);
      rows.push({ x, y, radius, born: part.born });
      return true;
    });
    if (previous) rows.push({ ...source, radius: source.width });

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = 0.014;
    for (let i = 0; i <= 8; i++) {
      const offset = (i - 4) / 4;
      ctx.strokeStyle = i % 2 ? "#516aff" : "#6bccff";
      ctx.globalAlpha = i % 2 ? 0.66 : 0.94;
      ctx.beginPath();
      let last;
      for (const row of rows) {
        const x = row.x + row.radius * offset + 0.015 * Math.sin(22 * row.born + i);
        if (!last || row.born - last.born > interval * 1.6) ctx.moveTo(x, row.y);
        else ctx.lineTo(x, row.y);
        last = row;
      }
      ctx.stroke();
    }
    rows.forEach((row, i) => {
      if (i % 2 === 0) ring(ctx, row.x, row.y, row.radius, 0.64, "#7989ff");
    });
    splashes = splashes.filter(splash => {
      const age = time - splash.born;
      const fade = 1 - age / 0.52;
      if (fade <= 0) return false;
      ring(ctx, splash.x, floor, 0.04 + age * 1.25, fade, "#8d9aff");
      for (let i = -2; i <= 2; i++) {
        const speed = 1.3 + splash.width * 4 + Math.sin(splash.born * 18 + i) * 0.6;
        const y = floor - speed * age + gravity * age * age / 2;
        if (y > floor) continue;
        ctx.fillStyle = "#83deff";
        ctx.globalAlpha = fade;
        ctx.beginPath();
        ctx.arc(splash.x + i * age * 0.96, y, 0.024, 0, Math.PI * 2);
        ctx.fill();
      }
      return true;
    });
    ctx.restore();
  };
}
