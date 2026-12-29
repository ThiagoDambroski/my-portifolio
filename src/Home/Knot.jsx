import { useLanguage } from "../Language";
import { useEffect, useRef, useState } from "react";

import "./knot.css";

import { createWater } from "./teapotWater";
import TeapotStory from "./TeapotStory";
import { makeMesh, paintMesh } from "./teapotMesh";

const { sin, cos } = Math;
const span = 8.6;

function spring() {
  let velocity = 0;
  let value = 0;
  return (target, dt, held) => {
    const steps = Math.ceil(dt * 120);
    const step = dt / steps;
    for (let i = 0; i < steps; i++) {
      const force = (target - value) * (held ? 1200 : 315);
      velocity += (force - velocity * (held ? 59 : 10)) * step;
      value += velocity * step;
    }
    return value;
  };
}

function bounded(value) {
  const edge = 3.65;
  if (Math.abs(value) <= edge) return value;
  return Math.sign(value) * (edge + 0.6 * Math.tanh((Math.abs(value) - edge) / 0.6));
}

export default function Knot() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const elapsed = useRef(0);
  const surfaceRef = useRef(null);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const surface = surfaceRef.current;
    const sculpture = canvas.parentElement;
    let mesh;
    let turning = false, rotation = 0, startAngle = 0;
    let water = createWater();

    function hitsHandle() {
      const margin = 0.31;
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      for (const point of mesh.handle) {
        left = Math.min(left, point.sx);
        right = Math.max(right, point.sx);
        top = Math.min(top, point.sy);
        bottom = Math.max(bottom, point.sy);
        if ((point.sx - x) ** 2 + (point.sy - y) ** 2 < margin ** 2) return true;
      }
      return x >= left && x <= right - 0.28 && y >= top && y <= bottom;
    }

    let lifting = false, flight = null;
    let lift = 0, slide = 0, tilt = 0;

    function resetLid() {
      lifting = false;
      flight = null;
      lift = slide = tilt = 0;
      delete sculpture.dataset.airborne;
    }

    function pullLid() {
      slide = 2.25 * Math.tanh((x - anchorX) / 2.25);
      lift = 1.4 * Math.tanh(Math.max(0, anchorY - y) / 1.4) + Math.abs(slide) * 0.15;
      tilt = slide * 0.12;
    }

    function updateLid(dt) {
      if (lifting) pullLid();
      if (!flight) return;
      flight.time += dt;
      const progress = flight.time / flight.duration;
      if (progress < 1) {
        const arc = 4 * progress * (1 - progress);
        const remaining = 1 - progress;
        lift = flight.height * remaining + flight.rise * arc;
        slide = flight.offset * remaining + flight.drift * arc;
        tilt = flight.angle * remaining + flight.drift * sin(progress * Math.PI * 2) * 0.52;
      } else {
        const landed = flight.time - flight.duration;
        slide = tilt = 0;
        lift = 0.32 * Math.exp(-7 * landed) * Math.abs(sin(landed * 19));
        if (landed >= 0.48) resetLid();
      }
    }

    let frame, last, visible = false;
    let pointer = null, hovering = false;
    let x = 0, y = 0, anchorX = 0, anchorY = 0;
    let hoverX = 0, hoverY = 0, intensity = 0, waveAge = 2;
    const pullX = spring(), pullY = spring(), press = spring();

    function draw(dt) {
      updateLid(dt);
      const target = turning ? Math.max(-0.55, Math.min(1.02, startAngle + (anchorY - y) * 0.48)) : 0;
      rotation += (target - rotation) * (1 - Math.exp(-dt * (turning ? 20 : 7)));
      const pouring = Math.min(1, Math.max(0, rotation / 0.51));
      const held = pointer !== null && !lifting && !turning;
      const dragX = pullX(held ? 2.8 * Math.tanh((x - anchorX) / 2.8) : 0, dt, held);
      const dragY = pullY(held ? 2.8 * Math.tanh((y - anchorY) / 2.8) : 0, dt, held);
      const pressure = press(held ? 1 : 0, dt, held);
      const ease = 1 - Math.exp(-14 * dt);
      hoverX += (x - hoverX) * ease;
      hoverY += (y - hoverY) * ease;
      intensity += ((hovering && !held ? 1 : 0) - intensity) * ease;
      waveAge += dt;
      const wave = waveAge < 1.4 ? 1.6 * Math.exp(-3.4 * waveAge) : 0;
      const pulling = Math.abs(dragX) + Math.abs(dragY) + Math.abs(pressure) > 0.002;
      const t = elapsed.current;
      const yaw = 0.52 * sin(t * 0.62 + 0.48);
      const pitch = 0.32 + 0.11 * sin(t * 0.75);
      const roll = 0.055 * sin(t * 0.87) + rotation;
      const cy = cos(yaw), syaw = sin(yaw), cp = cos(pitch), sp = sin(pitch);
      const cr = cos(roll), sr = sin(roll);
      const scale = canvas.width / span;
      ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
      ctx.clearRect(-5, -5, 10, 10);
      const float = 0.095 * sin(t * 1.35);
      const bounce = wave * Math.abs(sin(waveAge * 11)) * 0.48;
      const lidCos = cos(tilt), lidSin = sin(tilt);
      for (const point of mesh.vertices) {
        const u = point.x * cy - point.y * syaw;
        const v = point.y * cy + point.x * syaw;
        const z = (point.z - 1.55) * 1.12 + (point.lid ? bounce : 0);
        const height = z * cp + v * sp;
        point.depth = z * sp - v * cp;
        const zoom = (1.17 - 0.24 * pouring) / (1 - point.depth * 0.035);
        let sx = (u * cr + height * sr) * zoom - 0.16 - 0.45 * pouring;
        let sy = (u * sr - height * cr) * zoom + float - 0.24 * pouring;
        if (point.lid && (lifting || flight)) {
          const dx = sx + 0.16, dy = sy + 1.2 - float;
          point.sx = dx * lidCos - dy * lidSin - 0.16 + slide;
          point.sy = dx * lidSin + dy * lidCos - 1.2 + float - lift;
          continue;
        }
        if (intensity > 0.005) {
          const dx = sx - hoverX, dy = sy - hoverY;
          const bulge = 0.49 * intensity * Math.exp(-(dx * dx + dy * dy) / 1.55);
          sx += dx * bulge;
          sy += dy * bulge;
        }
        if (pulling || wave) {
          const dx = sx - anchorX, dy = sy - anchorY;
          const distance2 = dx * dx + dy * dy;
          const weight = Math.exp(-distance2 / 3.5);
          let ripple = 0;
          if (wave) {
            const radius = Math.sqrt(distance2);
            const phase = radius - 5.2 * waveAge;
            ripple = wave * Math.exp(-phase * phase / 1.3) / (radius + 0.55);
          }
          sx += weight * (dragX - dx * pressure * 0.55) + dx * ripple;
          sy += weight * (dragY - dy * pressure * 0.55) + dy * ripple;
        }
        point.sx = bounded(sx);
        point.sy = bounded(sy);
      }
      paintMesh(ctx, mesh);
      water(ctx, mesh.tip, rotation, dt);
    }

    function animate(now) {
      const active = Math.abs(rotation) > 0.002 || flight || hovering || pointer !== null || waveAge < 1.4;
      if (!last || now - last >= (active ? 14 : 32)) {
        const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
        last = now;
        if (pointer === null) elapsed.current += dt;
        draw(dt);
      }
      frame = requestAnimationFrame(animate);
    }

    function position(event) {
      const rect = canvas.getBoundingClientRect();
      x = ((event.clientX - rect.left) / rect.width - 0.5) * span;
      y = ((event.clientY - rect.top) / rect.height - 0.5) * span;
    }

    function down(event) {
      if (!event.isPrimary || event.button !== 0 || pointer !== null) return;
      position(event);
      pointer = event.pointerId;
      lifting = !flight && mesh.vertices.some(point =>
        point.lid && (point.sx - x) ** 2 + (point.sy - y) ** 2 < 0.085
      );
      turning = !lifting && hitsHandle();
      if (turning) {
        startAngle = rotation;
        intensity = 0;
      }
      if (lifting) {
        sculpture.dataset.airborne = "true";
        intensity = 0;
      }
      surface.setPointerCapture(pointer);
      anchorX = x;
      anchorY = y;
      waveAge = 2;
      hovering = false;
    }

    function move(event) {
      if (!event.isPrimary || (pointer !== null && pointer !== event.pointerId)) return;
      position(event);
      hovering = event.pointerType !== "touch" && pointer === null;
    }

    function release(event) {
      if (pointer !== event.pointerId) return;
      pointer = null;
      hovering = false;
      if (turning) {
        turning = false;
        return;
      }
      if (lifting) {
        if (event.type !== "pointerup") {
          resetLid();
          return;
        }
        position(event);
        pullLid();
        lifting = false;
        if (Math.hypot(x - anchorX, y - anchorY) < 0.11) {
          resetLid();
          waveAge = 0;
          return;
        }
        flight = {
          time: 0, height: lift, offset: slide, angle: tilt,
          duration: 0.78 + 0.13 * lift,
          rise: 1.77 - 0.61 * lift,
          drift: Math.abs(slide) < 0.12 ? 0.36 : 0.85 * Math.tanh(slide)
        };
        return;
      }
      waveAge = event.type === "pointerup" ? 0 : 2;
    }

    function leave() { hovering = false; }

    function resize() {
      const width = canvas.clientWidth;
      const size = Math.max(1, Math.min(1200, Math.round(width * Math.max(1.5, window.devicePixelRatio))));
      if (size === canvas.width && mesh) return;
      canvas.width = canvas.height = size;
      mesh = makeMesh(width < 410 ? 6 : 9);
      draw(1 / 60);
    }

    function schedule() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!paused && visible && !document.hidden) {
        frame = requestAnimationFrame(animate);
      } else {
        hovering = false;
        pointer = null;
        turning = false;
        rotation = 0;
        water = createWater();
        resetLid();
      }
    }

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    const dimensions = new ResizeObserver(resize);
    resize();
    dimensions.observe(canvas);
    viewport.observe(canvas);
    document.addEventListener("visibilitychange", schedule);
    const events = {
      pointerdown: down, pointermove: move, pointerup: release,
      pointercancel: release, lostpointercapture: release, pointerleave: leave
    };
    if (!paused) {
      for (const [name, handler] of Object.entries(events)) surface.addEventListener(name, handler);
    }
    return () => {
      cancelAnimationFrame(frame);
      viewport.disconnect();
      dimensions.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      resetLid();
      for (const [name, handler] of Object.entries(events)) surface.removeEventListener(name, handler);
    };
  }, [paused]);

  return (
    <div className="sculpture" data-paused={paused}>
      <TeapotStory/>
      <canvas ref={ref} width="600" height="600" role="img" aria-label={t("Interactive Utah Teapot", "Bule do Utah interativo")} />
      <div className="teapot-surface" ref={surfaceRef} aria-hidden="true" />
      <button onClick={() => setPaused(!paused)} aria-label={paused ? t("Play animation", "Iniciar animação") : t("Pause animation", "Pausar animação")}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M4 2L14 8L4 14Z" : "M4 2h3v12H4zM9 2h3v12H9z"} />
        </svg>
      </button>
    </div>
  );
}
