// Page animations. Visitors who turn off motion in their device settings get the plain page.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = "cubic-bezier(.2, .7, .2, 1)";
const all = (selector) => [...document.querySelectorAll(selector)];

export function initAnimations() {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  hero();
  onFirstView(all(".progress"), hours);
  reveal();
  cable();
}

// Runs "play" once, the first time each element scrolls into view.
function onFirstView(elements, play) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      observer.unobserve(e.target);
      play(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  elements.forEach((e) => observer.observe(e));
}

// Top of the page: text rises in, photo is uncovered from the bottom up.
function hero() {
  all(".hero h1, .intro").forEach((e, i) =>
    e.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
      { duration: 800, delay: i * 130, easing: ease, fill: "backwards" }));
  const photo = document.querySelector(".hero-photo");
  photo.animate([{ clipPath: "inset(100% 0 0 0 round 8px)" }, { clipPath: "inset(0 0 0 0 round 8px)" }],
    { duration: 1100, delay: 150, easing: ease, fill: "backwards" });
  photo.firstElementChild.animate([{ transform: "scale(1.25)" }, { transform: "none" }],
    { duration: 1500, delay: 150, easing: ease, fill: "backwards" });
}

// Hours count up while the bar fills.
function hours(box) {
  const duration = 1400;
  const text = box.querySelector("p");
  const finalText = text.textContent;
  const total = parseInt(finalText, 10);
  box.querySelector(".fill").animate([{ transform: "scaleX(0)" }, { transform: "none" }], { duration, easing: "ease-out" });
  const start = performance.now();
  requestAnimationFrame(function tick(now) {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    text.textContent = t < 1 ? finalText.replace(/^\d+/, Math.round(total * (1 - (1 - t) ** 2))) : finalText;
    if (t < 1) requestAnimationFrame(tick);
  });
}

// Details, week text and photos fade up as they scroll into view; photos follow one another.
function reveal() {
  const items = all(".details div, .entry-meta, .entry-body h3, .entry-body p, .thumb:not(.extra)");
  items.forEach((e) => e.classList.add("reveal"));
  onFirstView(items, (e) => {
    const delay = e.matches(".thumb") ? [...e.parentNode.children].indexOf(e) * 80 : 0;
    e.classList.remove("reveal");
    e.animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }],
      { duration: 650, delay, easing: ease, fill: "backwards" });
  });
}

// The cable beside the journal: it fills as you scroll and lights up each week it reaches.
function cable() {
  const journal = document.getElementById("entries");
  const weeks = all(".entry");
  journal.classList.add("has-cable");
  let queued = false;
  const update = () => {
    queued = false;
    const line = innerHeight * 0.6;
    const box = journal.getBoundingClientRect();
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const filled = atBottom ? 1 : Math.min(1, Math.max(0, (line - box.top) / box.height));
    journal.style.setProperty("--cable", filled);
    weeks.forEach((w) => w.classList.toggle("reached", w.getBoundingClientRect().top + 44 <= line));
  };
  const queue = () => {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  new ResizeObserver(queue).observe(journal); // "See all photos" changes the height
}

// Photo viewer: the new photo slides in from the side you are moving to.
export function slidePhoto(img, direction) {
  if (reduceMotion) return;
  img.animate([{ opacity: 0, transform: `translateX(${direction * 40}px)` }, { opacity: 1, transform: "none" }],
    { duration: 280, easing: ease });
}
