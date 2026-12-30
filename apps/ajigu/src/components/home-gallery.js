import { saveLanguagePreference } from "@ajigu/site-kit/scripts/language";
const $ = (id) => document.getElementById(id);
const arc = [...$("arc").children];
const products = arc.map((button) =>
  document.querySelector('[data-product-id="' + button.dataset.id + '"]'),
);
let i = arc.findIndex((b) => b.getAttribute("aria-pressed") === "true");
arc.forEach((b, j) => (b.onclick = () => choose(j)));
let displayed = i;
let selection = 0;
const previewSizes = $("art").firstElementChild.sizes;
function setPreviewSource(image, product) {
  image.sizes = previewSizes;
  image.srcset = product.dataset.srcset;
  image.src = product.dataset.shot;
}
function warmNeighbors() {
  if (navigator.connection?.saveData) return;
  for (const offset of [-1, 1]) {
    const image = new Image();
    image.fetchPriority = "low";
    setPreviewSource(image, products[(displayed + offset + products.length) % products.length]);
  }
}
warmNeighbors();

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let rotationTimer;
function scheduleRotation() {
  clearTimeout(rotationTimer);
  if (
    document.hidden ||
    reducedMotion.matches ||
    $("art").hasAttribute("aria-busy") ||
    document.activeElement?.matches("#feature a")
  )
    return;
  rotationTimer = setTimeout(() => {
    if (!reducedMotion.matches && !document.hidden) choose(i + 1);
  }, 5000);
}
document.addEventListener("visibilitychange", scheduleRotation);
reducedMotion.addEventListener("change", scheduleRotation);
$("feature").addEventListener("focusin", scheduleRotation);
$("feature").addEventListener("focusout", scheduleRotation);
scheduleRotation();

async function choose(k) {
  clearTimeout(rotationTimer);
  const request = ++selection;
  i = (k + arc.length) % arc.length;
  const x = products[i];
  arc.forEach((b, j) => {
    const d =
      ((j - i + arc.length + Math.floor(arc.length / 2)) % arc.length) - Math.floor(arc.length / 2);
    if (Math.abs(Number(b.style.getPropertyValue("--x")) - d) > 4) {
      b.style.transition = "none";
      b.style.opacity = "0";
      b.getBoundingClientRect();
      requestAnimationFrame(() => {
        b.getBoundingClientRect();
        b.style.transition = "";
        b.style.opacity = "";
      });
    }
    b.style.setProperty("--x", d);
    b.style.setProperty("--y", d * d);
    b.classList.toggle("far", Math.abs(d) > 2);
    b.setAttribute("aria-pressed", !d);
  });
  const art = $("art");
  if (i === displayed) {
    art.removeAttribute("aria-busy");
    scheduleRotation();
    return;
  }

  // Keep the visible screenshot, title and links together until the next frame is ready.
  art.setAttribute("aria-busy", "true");
  const preview = new Image(1600, 1200);
  preview.alt = x.getAttribute("aria-label");
  setPreviewSource(preview, x);
  try {
    await preview.decode();
  } catch {
    if (request === selection) choose(displayed);
    return;
  }
  if (request !== selection) return;
  displayed = i;
  const previous = art.firstElementChild;
  art.parentElement.querySelector(":scope > img")?.remove();
  art.replaceChildren(preview);
  art.removeAttribute("aria-busy");
  scheduleRotation();
  warmNeighbors();
  for (const id of ["open", "art", "name"]) $(id).setAttribute("href", x.getAttribute("href"));
  $("name").textContent = x.getAttribute("aria-label");
  $("desc").textContent = x.dataset.description;

  art.style.setProperty("--wash", x.dataset.wash);
  if (!reducedMotion.matches) {
    previous.alt = "";
    previous.setAttribute("aria-hidden", "true");
    art.after(previous);
    const timing = { duration: 360, easing: "ease-in-out" };
    const fade = previous.animate({ opacity: [1, 0] }, timing);
    fade.onfinish = fade.oncancel = () => previous.remove();
    preview.animate({ opacity: [0, 1] }, timing);
    for (const id of ["name", "desc"])
      $(id).animate({ opacity: [0, 1] }, { duration: 260, easing: "ease-out" });
  }
}
$("prev").onclick = () => choose(i - 1);
$("next").onclick = () => choose(i + 1);

const picker = $("picker"),
  trigger = $("trigger"),
  panel = $("languages"),
  language = Number(picker.dataset.index);
const paths = [
  "M55 68V47L64 43V68M75 68V36H87V68M98 68V23L105 9L112 23V68M97 24H113M98 40H112M124 68V36H137V68M144 68V49H162V68",
  "M49 68V55H161V68M63 55V44H147V55M54 44Q92 39 105 26Q118 39 156 44ZM75 44V55M135 44V55M92 55V68M118 55V68M105 26V19",
  "M68 68V46H83V68M95 68L92 52H118L115 68M96 52L93 39H117L114 52M97 39L94 26H116L113 39M100 26V18H110V26M105 18V7M127 68V38H141V68",
  "M22 68L88 13H107L171 68M67 31L81 35L93 27L105 34L117 29L131 34M138 68V43M166 68V43M127 39Q152 45 177 39M130 48H174",
  "M45 68Q105 15 165 68M102 42L102 24H108V42M99 24V17H111V24ZM105 17V4M63 68V57H147V68M54 57Q87 57 105 46Q123 57 156 57M81 57V68M129 57V68",
];
function scene(n) {
  if ($("scene").dataset.id === String(n)) return;
  $("scene").dataset.id = n;
  $("scene").innerHTML =
    '<circle cx="140" cy="25" r="13" fill="#ffd778"/><path d="M0 68Q35 14 103 61Q162 21 210 68" fill="#f4ecdb"/><g stroke="#66533d" fill="#fffaf0" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    paths[n] +
    '"/>' +
    (n === 0 ? '<circle cx="105" cy="32" r="5" fill="#ffdf92"/><path d="M105 29v3l2 1"/>' : "") +
    "</g>";
}

const buttons = [...panel.querySelectorAll("a")];
buttons.forEach((b, n) => {
  b.onpointerenter = b.onfocus = () => scene(n);
  b.onclick = () => saveLanguagePreference(b.dataset.language);
});
function closePicker() {
  panel.hidden = true;
  trigger.setAttribute("aria-expanded", "false");
}
trigger.onclick = () => {
  if (!panel.hidden) return closePicker();
  panel.hidden = false;
  trigger.setAttribute("aria-expanded", "true");
  scene(language);
  buttons[language].focus({ preventScroll: true });
};
picker.onkeydown = (e) => {
  if (e.key === "Escape") {
    closePicker();
    trigger.focus();
  }
  if (["ArrowDown", "ArrowUp"].includes(e.key)) {
    e.preventDefault();
    if (panel.hidden) return trigger.click();
    buttons[
      (buttons.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : 4)) % 5
    ].focus();
  }
};
document.addEventListener("pointerdown", (e) => {
  if (!picker.contains(e.target)) closePicker();
});
document.addEventListener("focusin", (e) => {
  if (!picker.contains(e.target)) closePicker();
});

document.addEventListener("keydown", (e) => {
  if (picker.contains(e.target) || e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key === "ArrowLeft") choose(i - 1);
  if (e.key === "ArrowRight") choose(i + 1);
});
for (const el of [$("arc"), $("feature")]) {
  let start;
  el.ontouchstart = (e) => (start = e.touches[0]);
  el.ontouchend = (e) => {
    const end = e.changedTouches[0],
      dx = start.clientX - end.clientX;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(start.clientY - end.clientY))
      choose(i + Math.sign(dx));
  };
}
