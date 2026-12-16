import { useEffect, useRef } from "react";
import { normalizeLocale } from "../copy";

const appIcons = [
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
const featureItems: Record<string, { symbol: string; color: string }[]> = {
  dailyapod: [
    { symbol: "🌌", color: "#44396b" },
    { symbol: "📅", color: "#5a426f" },
    { symbol: "🔭", color: "#34587c" },
    { symbol: "🪐", color: "#5a4b86" },
    { symbol: "🧭", color: "#39566c" },
    { symbol: "⭐", color: "#82643e" },
    { symbol: "🖼️", color: "#596b83" },
  ],
  tutu: [
    { symbol: "🖼️", color: "#7793bd" },
    { symbol: "🪄", color: "#ad8fb9" },
    { symbol: "✨", color: "#b18caa" },
    { symbol: "✂️", color: "#99b7bb" },
    { symbol: "🖌️", color: "#c88f87" },
    { symbol: "🧩", color: "#93a3c0" },
  ],
  moodsk: [
    { symbol: "🗂️", color: "#789bca" },
    { symbol: "🎨", color: "#c497b9" },
    { symbol: "🖥️", color: "#789eb5" },
    { symbol: "🫧", color: "#95b7d0" },
    { symbol: "☁️", color: "#a0a7cb" },
    { symbol: "🌈", color: "#c0a0c5" },
  ],
  gosleep: [
    { symbol: "🌙", color: "#6d6495" },
    { symbol: "🛏️", color: "#8193ad" },
    { symbol: "🎙️", color: "#8d80a8" },
    { symbol: "💤", color: "#778fb1" },
    { symbol: "🔊", color: "#9b88a7" },
    { symbol: "📊", color: "#8696b1" },
  ],
  typenote: [
    { symbol: "⌨️", color: "#bd8f62" },
    { symbol: "🎹", color: "#a9a0af" },
    { symbol: "🎵", color: "#d5a36d" },
    { symbol: "🎸", color: "#c99573" },
    { symbol: "🥁", color: "#bf8f88" },
    { symbol: "🌊", color: "#7ea7ba" },
  ],
  loglift: [
    { symbol: "🎬", color: "#6b778c" },
    { symbol: "🎞️", color: "#8a7a92" },
    { symbol: "🎨", color: "#be8f8a" },
    { symbol: "📹", color: "#718b9c" },
    { symbol: "🖥️", color: "#819bab" },
    { symbol: "🎛️", color: "#9c8c9c" },
  ],
  deskdeck: [
    { symbol: "🖥️", color: "#7999bd" },
    { symbol: "🗂️", color: "#82a7c7" },
    { symbol: "🎨", color: "#b799b7" },
    { symbol: "✍️", color: "#b99a85" },
    { symbol: "📁", color: "#85a5c4" },
    { symbol: "🔄", color: "#8ea4bd" },
  ],
  walkbox: [
    { symbol: "🚶", color: "#91ad88" },
    { symbol: "🗺️", color: "#a1b79b" },
    { symbol: "📍", color: "#c68e80" },
    { symbol: "🧭", color: "#8fa9ae" },
    { symbol: "🌳", color: "#86ab8f" },
    { symbol: "🧾", color: "#c8ad89" },
  ],
  nameplate: [
    { symbol: "🏷️", color: "#c4a27d" },
    { symbol: "🎨", color: "#be9bb7" },
    { symbol: "🖨️", color: "#9da9bc" },
    { symbol: "✍️", color: "#c3a091" },
    { symbol: "📐", color: "#b7a681" },
    { symbol: "📄", color: "#a2b3b5" },
  ],
};
const labels = {
  en: ["A little collection of our apps", "Hold to gather · move to scatter", "Shuffle icons"],
  "zh-Hans": ["我们的小小应用集合", "按住聚拢 · 移动拨开", "拨动图标"],
  "zh-Hant": ["我們的小小應用集合", "按住聚攏 · 移動撥開", "撥動圖示"],
  ja: ["アプリの小さなコレクション", "長押しで集める · 動かして散らす", "アイコンを動かす"],
  ko: ["우리의 작은 앱 모음", "길게 눌러 모으고 · 움직여 흩뜨리기", "아이콘 흔들기"],
  de: ["Eine kleine Sammlung unserer Apps", "Gedrückt halten zum Sammeln", "Symbole bewegen"],
  fr: ["Une petite collection de nos apps", "Maintenir pour rassembler", "Déplacer les icônes"],
};

const featureLabels = {
  en: "Explore app features",
  "zh-Hans": "探索应用功能",
  "zh-Hant": "探索應用功能",
  ja: "アプリの機能を探る",
  ko: "앱 기능 살펴보기",
  de: "App-Funktionen entdecken",
  fr: "Découvrir les fonctions de l’app",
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

export function FooterIconPlay({
  locale,
  productId,
  appIds = appIcons,
}: {
  locale: string;
  productId?: string;
  appIds?: string[];
}) {
  const features = productId ? featureItems[productId] : undefined;
  const uniqueAppIcons = [...new Set(appIds)];
  const itemCount = features?.length ?? uniqueAppIcons.length;
  const surface = useRef<HTMLCanvasElement>(null);
  const stir = useRef<() => void>(() => {});
  const copy = labels[normalizeLocale(locale)];

  useEffect(() => {
    const canvas = surface.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const images = (features ? [] : uniqueAppIcons).map((id) => {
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
        const feature = features?.[particle.icon];
        if (!feature && (!image?.complete || !image.naturalWidth)) continue;
        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.angle);
        const radius = particle.radius;
        const side = radius * 2;
        const corner = radius * 0.46;
        context.shadowColor = "rgba(27, 30, 46, .24)";
        context.shadowBlur = 9;
        context.shadowOffsetY = 5;
        context.beginPath();
        context.roundRect(-radius, -radius + 4, side, side - 1, corner);
        context.fillStyle = feature?.color || "#777b8b";
        context.fill();
        context.shadowColor = "transparent";
        context.beginPath();
        context.roundRect(-radius, -radius, side, side - 3, corner);
        const face = context.createLinearGradient(0, -radius, 0, radius);
        face.addColorStop(0, feature?.color || "#ffffff");
        face.addColorStop(1, feature?.color || "#d9dbe2");
        context.fillStyle = face;
        context.fill();
        context.save();
        context.clip();
        if (feature) {
          const shine = context.createLinearGradient(0, -radius, 0, radius);
          shine.addColorStop(0, "rgba(255,255,255,.40)");
          shine.addColorStop(0.55, "rgba(255,255,255,.06)");
          shine.addColorStop(1, "rgba(0,0,0,.12)");
          context.fillStyle = shine;
          context.fillRect(-radius, -radius, side, side);
          context.font = `${Math.round(radius * 1.18)}px system-ui`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(feature.symbol, 0, -1);
        } else {
          context.drawImage(image, -radius + 2, -radius + 2, side - 4, side - 7);
        }
        context.restore();
        context.strokeStyle = "rgba(255,255,255,.5)";
        context.lineWidth = 1;
        context.stroke();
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
      const size = Math.max(21, Math.min(32, width / 13));
      const count = itemCount;
      particles = Array.from({ length: count }, (_, index) => {
        const columns = Math.min(count, Math.max(1, Math.floor(width / (size * 2.15))));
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
          icon: index,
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
  }, [productId, appIds]);

  return (
    <section
      className="footer-icon-play"
      aria-label={productId ? featureLabels[normalizeLocale(locale)] : copy[0]}
      data-product={productId || "ajigu"}
      data-item-count={itemCount}
    >
      <noscript>
        <style>{".footer-icon-canvas,.footer-icon-controls{display:none!important}"}</style>
        <div className="footer-icon-fallback" aria-hidden="true">
          {features
            ? features.map((item) => (
                <span
                  key={item.symbol}
                  className="footer-feature-fallback"
                  style={{ background: item.color }}
                >
                  {item.symbol}
                </span>
              ))
            : uniqueAppIcons.map((id) => (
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
