import { useEffect, useRef } from "react";
import { normalizeLocale } from "../copy";

const icons = [
  "dailyapod",
  "tutu",
  "moodsk",
  "gosleep",
  "typenote",
  "loglift",
  "deskdeck",
  "walkbox",
  "nameplate",
];
const labels = {
  en: ["A little collection of our apps", "Hold to gather · move to scatter", "Shuffle icons"],
  "zh-Hans": ["我们的小小应用集合", "按住聚拢 · 移动拨开", "拨动图标"],
  "zh-Hant": ["我們的小小應用集合", "按住聚攏 · 移動撥開", "撥動圖示"],
  ja: ["アプリの小さなコレクション", "長押しで集める · 動かして散らす", "アイコンを動かす"],
  ko: ["우리의 작은 앱 모음", "길게 눌러 모으고 · 움직여 흩뜨리기", "아이콘 흔들기"],
  de: ["Eine kleine Sammlung unserer Apps", "Gedrückt halten zum Sammeln", "Symbole bewegen"],
  fr: ["Une petite collection de nos apps", "Maintenir pour rassembler", "Déplacer les icônes"],
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  angle: number;
  spin: number;
  icon: number;
};

export function FooterIconPlay({ locale }: { locale: string }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const stir = useRef<() => void>(() => {});
  const copy = labels[normalizeLocale(locale)];

  useEffect(() => {
    const canvas = surface.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const images = icons.map((id) => {
      const image = new Image();
      image.src = `/studio/icons/${id}.webp`;
      return image;
    });
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let active = false;
    let visible = false;
    let pointer: { x: number; y: number; down: boolean } | null = null;
    let previous = 0;
    let accumulator = 0;
    let idleFrames = 0;

    const paint = () => {
      context.clearRect(0, 0, width, height);
      for (const particle of particles) {
        const image = images[particle.icon];
        if (!image.complete || !image.naturalWidth) continue;
        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.angle);
        context.shadowColor = "rgba(27, 30, 46, .18)";
        context.shadowBlur = 7;
        context.shadowOffsetY = 3;
        context.beginPath();
        context.roundRect(
          -particle.radius,
          -particle.radius,
          particle.radius * 2,
          particle.radius * 2,
          particle.radius * 0.46,
        );
        context.fillStyle = "#fff";
        context.fill();
        context.shadowColor = "transparent";
        context.clip();
        context.drawImage(
          image,
          -particle.radius,
          -particle.radius,
          particle.radius * 2,
          particle.radius * 2,
        );
        context.restore();
      }
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const density = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      const size = Math.max(15, Math.min(24, width / 24));
      const count = width < 500 ? 18 : 32;
      particles = Array.from({ length: count }, (_, index) => {
        const columns = Math.floor(width / (size * 2.15));
        const x =
          width / 2 +
          ((index % columns) - (columns - 1) / 2) * size * 2.05 +
          (((index * 11) % 7) - 3) * size * 0.1;
        const y = media.matches
          ? height - size - Math.floor(index / columns) * size * 1.55
          : -size - Math.floor(index / columns) * size * 2.3;
        return {
          x,
          y,
          vx: 0,
          vy: 0,
          radius: size * (index % 5 === 0 ? 0.85 : 1),
          angle: (((index * 17) % 13) - 6) / 35,
          spin: 0,
          icon: index % icons.length,
        };
      });
      paint();
      wake();
    };
    const step = () => {
      for (const p of particles) {
        p.vy += 0.27;
        if (pointer) {
          const dx = pointer.x - p.x,
            dy = pointer.y - p.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (pointer.down && distance < 350) {
            p.vx += (dx / distance) * 0.5;
            p.vy += (dy / distance) * 0.5;
          } else if (!pointer.down && distance < p.radius + 35) {
            p.vx -= (dx / distance) * 0.55;
            p.vy -= (dy / distance) * 0.55;
          }
        }
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        p.spin *= 0.985;
        if (p.x < p.radius) {
          p.x = p.radius;
          p.vx = Math.abs(p.vx) * 0.45;
        }
        if (p.x > width - p.radius) {
          p.x = width - p.radius;
          p.vx = -Math.abs(p.vx) * 0.45;
        }
        if (p.y > height - p.radius) {
          p.y = height - p.radius;
          p.vy = -Math.abs(p.vy) * 0.28;
          p.vx *= 0.96;
          p.spin += p.vx * 0.0005;
        }
      }
      for (let i = 0; i < particles.length; i++)
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i],
            b = particles[j];
          const dx = b.x - a.x,
            dy = b.y - a.y,
            distance = Math.hypot(dx, dy) || 0.001,
            overlap = a.radius + b.radius - distance;
          if (overlap <= 0) continue;
          const nx = dx / distance,
            ny = dy / distance;
          a.x -= (nx * overlap) / 2;
          a.y -= (ny * overlap) / 2;
          b.x += (nx * overlap) / 2;
          b.y += (ny * overlap) / 2;
          const relative = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (relative < 0) {
            const impulse = -relative * 0.58;
            a.vx -= impulse * nx;
            a.vy -= impulse * ny;
            b.vx += impulse * nx;
            b.vy += impulse * ny;
          }
        }
    };
    const tick = (time: number) => {
      if (!active || !visible || document.hidden || media.matches) {
        frame = 0;
        previous = 0;
        return;
      }
      accumulator += Math.min((time - (previous || time)) / (1000 / 60), 3);
      previous = time;
      while (accumulator >= 1) {
        step();
        accumulator -= 1;
      }
      paint();
      if (!pointer?.down && ++idleFrames > 600) {
        frame = 0;
        previous = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    function wake() {
      idleFrames = 0;
      if (active && visible && !document.hidden && !media.matches && !frame)
        frame = requestAnimationFrame(tick);
    }
    const updatePointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        down: event.buttons > 0,
      };
      wake();
    };
    const clearPointer = () => {
      pointer = null;
    };
    const onDown = (event: PointerEvent) => {
      canvas.setPointerCapture(event.pointerId);
      updatePointer(event);
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerType === "touch") clearPointer();
      else updatePointer(event);
    };
    const onVisibility = () => wake();
    const onMotion = () => resize();
    stir.current = () => {
      if (media.matches) return;
      for (const p of particles) {
        p.vy -= 3 + Math.random() * 3;
        p.vx += (Math.random() - 0.5) * 4;
        p.spin += (Math.random() - 0.5) * 0.04;
      }
      wake();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { threshold: 0.05 },
    );
    const resizeObserver = new ResizeObserver(resize);
    images.forEach((image) => {
      image.onload = () => paint();
    });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", clearPointer);
    canvas.addEventListener("pointerleave", clearPointer);
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", onMotion);
    active = true;
    resizeObserver.observe(canvas);
    observer.observe(canvas);
    resize();
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", onMotion);
      images.forEach((image) => {
        image.onload = null;
      });
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", clearPointer);
      canvas.removeEventListener("pointerleave", clearPointer);
      stir.current = () => {};
    };
  }, []);

  return (
    <section className="footer-icon-play" aria-label={copy[0]}>
      <noscript>
        <style>{".footer-icon-canvas,.footer-icon-controls{display:none!important}"}</style>
        <div className="footer-icon-fallback" aria-hidden="true">
          {icons.map((id) => (
            <img
              key={id}
              src={`/studio/icons/${id}.webp`}
              alt=""
              width="40"
              height="40"
              loading="lazy"
            />
          ))}
        </div>
      </noscript>
      <canvas ref={surface} className="footer-icon-canvas" aria-hidden="true" />
      <div className="footer-icon-controls">
        <span>{copy[1]}</span>
        <button type="button" onClick={() => stir.current()}>
          {copy[2]}
        </button>
      </div>
    </section>
  );
}
