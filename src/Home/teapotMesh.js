import { points, patches } from "./teapot.json";

function basis(t) {
  const s = 1 - t;
  return [s ** 3, 3 * s * s * t, 3 * s * t * t, t ** 3];
}

function sample(patch, u, v, lid) {
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < 16; i++) {
    const weight = u[i % 4] * v[Math.floor(i / 4)];
    const p = points[patch[i]];
    x += p[0] * weight;
    y += p[1] * weight;
    z += p[2] * weight;
  }
  return { x, y, z, lid, sx: 0, sy: 0, depth: 0 };
}

export function makeMesh(steps) {
  const vertices = [];
  const faces = [];
  const handle = [];
  let tip;
  const weights = Array.from({ length: steps + 1 }, (_, i) => basis(i / steps));
  patches.forEach((patch, index) => {
    const lid = index >= 20 && index < 28;
    const start = vertices.length;
    for (let row = 0; row <= steps; row++) {
      for (let col = 0; col <= steps; col++) {
        const point = sample(patch, weights[col], weights[row], lid);
        vertices.push(point);
        if (index >= 12 && index <= 15) handle.push(point);
        if (index === 18 && col === steps && row === Math.round(steps / 2)) tip = point;
        if (!row || !col) continue;
        const i = start + row * (steps + 1) + col;
        faces.push({
          a: vertices[i - steps - 2], b: vertices[i - steps - 1],
          c: vertices[i], d: vertices[i - 1], depth: 0
        });
      }
    }
  });
  return { vertices, faces, handle, tip };
}

export function paintMesh(ctx, mesh) {
  for (const face of mesh.faces) {
    face.depth = face.a.depth + face.b.depth + face.c.depth + face.d.depth;
  }
  mesh.faces.sort((a, b) => a.depth - b.depth);
  ctx.lineWidth = mesh.faces.length < 2000 ? 0.015 : 0.011;
  ctx.lineJoin = "round";
  for (const { a, b, c, d, depth } of mesh.faces) {
    const hue = Math.round(236 + 11 * a.sx - 6 * a.sy);
    const light = Math.round(18 + depth * 1.45 - a.sy * 3);
    ctx.beginPath();
    ctx.moveTo(a.sx, a.sy);
    ctx.lineTo(b.sx, b.sy);
    ctx.lineTo(c.sx, c.sy);
    ctx.lineTo(d.sx, d.sy);
    ctx.closePath();
    ctx.fillStyle = `hsla(${hue},76%,${light}%,0.84)`;
    ctx.fill();
    ctx.strokeStyle = `hsla(${hue},100%,${light + 45}%,0.85)`;
    ctx.stroke();
  }
}
