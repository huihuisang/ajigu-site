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
  en: ["A little collection of our apps", "Make a wave"],
  "zh-Hans": ["我们的小小应用集合", "来个波浪"],
  "zh-Hant": ["我們的小小應用集合", "來個波浪"],
  ja: ["アプリの小さなコレクション", "波を起こす"],
  ko: ["우리의 작은 앱 모음", "파도 만들기"],
  de: ["Eine kleine Sammlung unserer Apps", "Welle starten"],
  fr: ["Une petite collection de nos apps", "Faire une vague"],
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
    let width = 0;
    let height = 0;
    let density = 1;
    let frame = 0;
    let visible = false;
    let pointer: number | null = null;
    let wave: { origin: number; start: number } | null = null;
    let previous = 0;
    let reverse = false;
    const springs = Array.from({ length: itemCount }, () => ({ lift: 0, velocity: 0 }));
    const gap = () => Math.min(112, width / (itemCount + 0.65));
    const center = (index: number) => width / 2 + (index - (itemCount - 1) / 2) * gap();

    function paint(time: number) {
      if (!context || !width || !height) return;
      const step = gap();
      const compact = step < 53;
      const size = compact ? Math.min(44, step * 1.1) : Math.min(72, step * 0.74);
      const baseline = height * (compact ? 0.5 : 0.56);
      const curve = (x: number) =>
        baseline +
        (compact
          ? 24 * Math.cos((Math.PI * (x - center(0))) / step)
          : Math.min(22, step * 0.25) * Math.sin(((x - width / 2) * Math.PI) / (step * 2.65)));
      context.clearRect(0, 0, width, height);
      context.save();
      const ink = context.createLinearGradient(0, 0, width, 0);
      ink.addColorStop(0, "transparent");
      ink.addColorStop(0.14, "#a6a8b3");
      ink.addColorStop(0.86, "#a6a8b3");
      ink.addColorStop(1, "transparent");
      context.strokeStyle = ink;
      context.lineWidth = 1.5;
      context.lineCap = "round";
      context.setLineDash([3, 6]);
      context.beginPath();
      for (let x = 0; x <= width; x += 2) context.lineTo(x, curve(x));
      context.stroke();
      context.restore();

      const dt = Math.max(0, Math.min((time - previous) / 1000, 0.032));
      previous = time;
      let moving = false;
      springs.forEach((spring, i) => {
        const x = center(i);
        const proximity =
          pointer === null ? 0 : Math.max(0, 1 - Math.abs(pointer - x) / (step * 1.55));
        const target = (1 - Math.cos(Math.PI * proximity)) / 2;
        spring.velocity += ((target - spring.lift) * 330 - spring.velocity * 25) * dt;
        spring.lift += spring.velocity * dt;
        if (Math.abs(target - spring.lift) + Math.abs(spring.velocity) > 0.001) moving = true;
        else {
          spring.lift = target;
          spring.velocity = 0;
        }
        const age = wave ? time - wave.start - Math.abs(i - wave.origin) * 76 : -1;
        const phase = Math.max(0, Math.min(1, age / 520));
        const bounce = Math.sin(phase * Math.PI) ** 2;
        const lift = Math.min(1, spring.lift + bounce);
        const side = size * (1 + lift * (compact ? 0.12 : 0.24));
        const r = side / 2;
        const angle =
          Math.sin(i * 4.2 + 1) * 0.16 * (1 - lift) + Math.sin(phase * Math.PI * 2) * bounce * 0.52;
        // On two rows, spring away from the center so tiles never cross.
        const rise = compact ? (i % 2 ? 17 : -17) : 42;
        const y = Math.max(r * 1.22 + 9, curve(x) - lift * rise);
        const image = images[i];
        const feature = features?.[i];
        if (!feature && (!image?.complete || !image.naturalWidth)) return;
        context.save();
        context.translate(x, y);
        if (bounce > 0.01) {
          context.save();
          context.globalAlpha = bounce;
          for (let j = 0; j < 6; j++) {
            context.rotate(Math.PI / 3);
            context.fillStyle = ["#ffae24", "#489dff", "#ff706a"][j % 3];
            context.fillRect(-1.5, r + 5 + phase * size * 0.4, 3, 6);
          }
          context.restore();
        }
        context.rotate(angle);
        context.shadowColor = "rgba(30,32,48,.22)";
        context.shadowBlur = (6 + lift * 6) * density;
        context.shadowOffsetY = (3 + lift * 4) * density;
        const rim = compact ? 2 : 3;
        context.beginPath();
        context.roundRect(-r - rim, -r - rim, side + rim * 2, side + rim * 2, r * 0.48 + rim);
        context.fillStyle = "#fff";
        context.fill();
        context.shadowColor = "transparent";
        context.beginPath();
        context.roundRect(-r, -r, side, side, r * 0.48);
        context.clip();
        if (feature) {
          context.fillStyle = feature.color;
          context.fill();
          context.font = `${Math.round(side * 0.62)}px system-ui`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(feature.symbol, 0, 0);
        } else context.drawImage(image, -r, -r, side, side);
        context.restore();
      });
      if (wave && time - wave.start > 520 + (itemCount - 1) * 76) wave = null;
      if (moving || wave) wake();
    }
    function wake() {
      if (!visible || document.hidden || media.matches || frame) return;
      frame = requestAnimationFrame((time) => {
        frame = 0;
        paint(time);
      });
    }
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      density = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      wave = null;
      pointer = null;
      springs.forEach((s) => {
        s.lift = s.velocity = 0;
      });
      paint(performance.now());
    };
    const updatePointer = (event: PointerEvent) => {
      if (media.matches) return;
      pointer = event.clientX - canvas.getBoundingClientRect().left;
      wake();
    };
    const clearPointer = () => {
      pointer = null;
      wake();
    };
    const launch = (origin: number) => {
      if (media.matches) return;
      wave = { origin, start: performance.now() };
      wake();
    };
    const onDown = (event: PointerEvent) => {
      updatePointer(event);
      if (pointer !== null)
        launch(Math.max(0, Math.min(itemCount - 1, Math.round((pointer - center(0)) / gap()))));
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") clearPointer();
    };
    stir.current = () => {
      launch(reverse ? itemCount - 1 : 0);
      reverse = !reverse;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    const resizeObserver = new ResizeObserver(resize);
    images.forEach((image) => {
      image.onload = () => (media.matches ? paint(performance.now()) : wake());
    });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", clearPointer);
    canvas.addEventListener("pointerleave", clearPointer);
    document.addEventListener("visibilitychange", wake);
    media.addEventListener("change", resize);
    resizeObserver.observe(canvas);
    observer.observe(canvas);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", wake);
      media.removeEventListener("change", resize);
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
        <button type="button" onClick={() => stir.current()}>
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M2 12Q5 2 8 12T14 12T20 12L22 12" />
          </svg>
          {copy[1]}
        </button>
      </div>
    </section>
  );
}
