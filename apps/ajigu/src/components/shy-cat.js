const reduced = matchMedia("(prefers-reduced-motion: reduce)");

for (const button of document.querySelectorAll(".shy-cat")) {
  const part = (name) => button.querySelector(".cat-" + name);
  const look = part("look");
  const brand = button.parentElement;
  let side = 1;
  let playing = false;
  let visible = false;
  let blinkTimer;

  function animate(name, frames, duration) {
    const el = part(name);
    el.getAnimations().forEach((animation) => animation.cancel());
    return el.animate(
      frames.map(([offset, transform]) => ({
        offset,
        transform,
        easing: "cubic-bezier(.35,0,.18,1)",
      })),
      duration,
    );
  }

  function blink() {
    if (playing || reduced.matches) return;
    animate(
      "eyes",
      [
        [0, "none"],
        [0.43, "scaleY(.1)"],
        [1, "none"],
      ],
      190,
    );
    animate(
      "tail",
      [
        [0, "none"],
        [0.3, "rotate(9deg)"],
        [0.7, "rotate(-5deg)"],
        [1, "none"],
      ],
      720,
    );
  }

  function peek() {
    if (playing || reduced.matches) return;
    playing = true;
    look.style.transform = "";
    const direction = side;
    side *= -1;
    const duration = 1850;
    const hidden = "translateY(70px)";
    const lean = (x, y, angle) =>
      `translate(${x * direction}px,${y}px) rotate(${angle * direction}deg)`;
    // The head passes behind the front flap. The paws let go first and land last.
    const head = animate(
      "head",
      [
        [0, "none"],
        [0.06, "translateY(-7px)"],
        [0.19, hidden],
        [0.34, hidden],
        [0.46, lean(-13, 42, -6)],
        [0.53, lean(-13, 40, -6)],
        [0.6, hidden],
        [0.75, lean(17, -10, 8)],
        [0.87, lean(14, -6, 6)],
        [0.95, "translateY(3px)"],
        [1, "none"],
      ],
      duration,
    );
    for (const paw of ["left", "right"]) {
      const first = (paw === "left") === (direction === 1);
      const delay = first ? 0 : 0.035;
      const inward = paw === "left" ? 1 : -1;
      const lift = `translate(${4 * inward}px,-7px) rotate(${inward * 18}deg)`;
      const tucked = `translate(${6 * inward}px,1px) scale(.55,0)`;
      animate(
        paw,
        [
          [0, "none"],
          [0.05 + delay, lift],
          [0.12 + delay, tucked],
          [0.66 + delay, tucked],
          [0.75 + delay, lift],
          [0.81 + delay, "translateY(2px)"],
          [0.88 + delay, "none"],
          [1, "none"],
        ],
        duration,
      );
    }
    animate(
      "tail",
      [
        [0, "none"],
        [0.12, "rotate(13deg)"],
        [0.25, "translateY(58px) rotate(25deg)"],
        [0.48, "translateY(58px) rotate(25deg)"],
        [0.64, "rotate(-17deg)"],
        [0.81, "rotate(10deg)"],
        [1, "none"],
      ],
      duration,
    );
    animate(
      "spark",
      [
        [0, "none"],
        [0.12, "scale(0)"],
        [0.68, "scale(0)"],
        [0.78, "translate(6px,-4px) scale(1.12)"],
        [0.89, "translate(3px,-1px) scale(.94)"],
        [1, "none"],
      ],
      duration,
    );
    head.onfinish = head.oncancel = () => {
      playing = false;
    };
  }

  function reset() {
    clearTimeout(blinkTimer);
    if (!visible || document.hidden || reduced.matches) {
      button.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      playing = false;
      look.style.transform = "";
    } else {
      blinkTimer = setTimeout(
        () => {
          blink();
          reset();
        },
        4200 + Math.random() * 3800,
      );
    }
    button.disabled = reduced.matches;
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    reset();
  }).observe(button);
  reduced.addEventListener("change", reset);
  document.addEventListener("visibilitychange", reset);
  brand.addEventListener("pointermove", (event) => {
    if (playing || reduced.matches || event.pointerType === "touch") return;
    const rect = button.getBoundingClientRect();
    const offset = (value, start, size) =>
      Math.max(-1, Math.min(1, ((value - start) / size) * 2 - 1));
    look.style.transform = `translate(${offset(event.clientX, rect.left, rect.width) * 8}px,${offset(event.clientY, rect.top, rect.height) * 4}px)`;
  });
  brand.addEventListener("pointerleave", () => {
    look.style.transform = "";
  });
  button.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") peek();
  });
  button.addEventListener("click", peek);
}
