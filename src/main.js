import "./style.css";
import { BLOG } from "./data.js";
import { initAnimations, revealPhotos, lightboxOpen, lightboxSwap, lightboxClose } from "./animations.js";

const $ = (id) => document.getElementById(id);
const PREVIEW_COUNT = 4; // photos shown per week before "See all" is clicked

const PLACEHOLDER_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>';

// Builds an <img>; if the file is missing, swaps in a labeled placeholder.
function photo(src) {
  const img = document.createElement("img");
  img.className = "photo";
  img.src = src;
  img.alt = "";
  img.loading = "lazy";
  img.onerror = () => {
    const ph = document.createElement("div");
    ph.className = "placeholder";
    ph.innerHTML = PLACEHOLDER_ICON + "<span>Add photo:<br>" + src + "</span>";
    img.replaceWith(ph);
  };
  return img;
}

// Text can be one string, or a list of strings for several paragraphs.
function fillParagraphs(container, text) {
  [].concat(text || []).forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    container.appendChild(p);
  });
}

// Every photo in week order. "el" is its thumbnail in the journal.
const allPhotos = BLOG.entries.flatMap((e) =>
  (e.photos || []).map((src, i) => ({
    src,
    week: e.week,
    caption: `Week ${e.week}: ${e.title}`,
    label: `Week ${e.week}, photo ${i + 1} of ${e.photos.length}`,
    el: null,
  }))
);

function thumb(item) {
  const btn = document.createElement("button");
  btn.className = "thumb";
  btn.setAttribute("aria-label", "View " + item.label);
  btn.appendChild(photo(item.src));
  btn.addEventListener("click", () => openLightbox(allPhotos.indexOf(item)));
  item.el = btn;
  return btn;
}

// Header, hero, about
$("hero-eyebrow").textContent = BLOG.name + " · " + BLOG.company;
$("intro").textContent = BLOG.intro;
$("hero-photo").appendChild(photo(BLOG.heroPhoto));
document.title = BLOG.name + " · OJT Journal";

const about = [
  ["Trainee", BLOG.name],
  ["Course", BLOG.course],
  ["School", BLOG.school],
  ["Company", BLOG.company],
  ["Department", BLOG.department],
  ["Supervisor", BLOG.supervisor],
  ["Start date", new Date(BLOG.startDate).toLocaleDateString(undefined, { dateStyle: "long" })],
  ["Required hours", BLOG.requiredHours + " hours"],
];
$("about-list").innerHTML = about
  .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
  .join("");

// Progress
const done = BLOG.entries.reduce((sum, e) => sum + (Number(e.hours) || 0), 0);
const req = BLOG.requiredHours;
const pct = Math.min(100, Math.round((done / req) * 100));
$("hours-done").textContent = done;
$("hours-req").textContent = req;
$("hours-left").textContent = Math.max(0, req - done) + " hrs";
$("weeks").textContent = BLOG.entries.length;
$("percent").textContent = pct + "%";
const fill = $("bar-fill");
fill.style.width = pct + "%";
fill.dataset.pct = pct;

// Journal entries (newest first), grouped under the month each week starts in
let running = 0;
const withTotals = BLOG.entries.map((e) => ({ ...e, total: (running += Number(e.hours) || 0) }));
const timeline = $("timeline");
let month = "";

withTotals.slice().reverse().forEach((e) => {
  const entryMonth = monthOf(e.date);
  if (entryMonth !== month) {
    month = entryMonth;
    const heading = document.createElement("h3");
    heading.className = "month";
    heading.textContent = month;
    timeline.appendChild(heading);
  }

  const card = document.createElement("article");
  card.className = "entry";
  card.id = "week-" + e.week;
  card.innerHTML = `
    <div class="entry-meta">
      <span class="chip">Week ${e.week}</span>
      <span class="chip">${e.date}</span>
      <span class="chip warm">${e.hours} hrs · ${e.total}/${req} total</span>
    </div>
    <h4></h4>
    <div class="body"></div>
    ${e.learned ? '<p class="learned"><strong>What I learned:</strong> <span></span></p>' : ""}
    <div class="entry-photos"></div>`;
  card.querySelector("h4").textContent = e.title;
  fillParagraphs(card.querySelector(".body"), e.text);
  if (e.learned) card.querySelector(".learned span").textContent = e.learned;

  const photos = card.querySelector(".entry-photos");
  const weekPhotos = allPhotos.filter((p) => p.week === e.week);
  weekPhotos.forEach((p) => photos.appendChild(thumb(p)));
  if (weekPhotos.length > PREVIEW_COUNT) {
    const extra = [...photos.children].slice(PREVIEW_COUNT);
    const more = document.createElement("button");
    more.className = "more-photos";
    const setOpen = (open) => {
      extra.forEach((t) => (t.hidden = !open));
      more.textContent = open ? "Show fewer photos" : `See all ${weekPhotos.length} photos`;
      more.setAttribute("aria-expanded", open);
    };
    more.addEventListener("click", () => {
      const open = extra[0].hidden;
      setOpen(open);
      revealPhotos(open ? extra : []);
    });
    setOpen(false);
    card.appendChild(more);
  }
  timeline.appendChild(card);
});

// "August 24 – August 28, 2026" -> "August 2026"
function monthOf(date) {
  const name = (date.match(/[A-Za-z]+/) || [""])[0];
  const year = (date.match(/\d{4}/) || [""])[0];
  return (name + " " + year).trim();
}

// Jump links to each week, in order
BLOG.entries.forEach((e) => {
  const a = document.createElement("a");
  a.href = "#week-" + e.week;
  a.innerHTML = "<strong></strong><span></span>";
  a.firstChild.textContent = "Week " + e.week;
  a.lastChild.textContent = e.title;
  $("week-index").appendChild(a);
});

$("footer-text").textContent =
  `© ${new Date().getFullYear()} ${BLOG.name} · ${BLOG.school} · ${req}-hour OJT at ${BLOG.company}`;

// Lightbox
const lb = $("lightbox");
const lbImg = $("lb-img");
let current = 0;
function showPhoto(i) {
  current = (i + allPhotos.length) % allPhotos.length;
  lbImg.src = allPhotos[current].src;
  $("lb-caption").textContent = allPhotos[current].caption;
}
function openLightbox(i) {
  showPhoto(i);
  lb.hidden = false;
  lightboxOpen(lb, lbImg, allPhotos[current].el);
}
function step(dir) {
  lightboxSwap(lbImg, dir, () => showPhoto(current + dir));
}
function closeLightbox() {
  if (!lb.hidden) lightboxClose(lb, lbImg, allPhotos[current].el, () => (lb.hidden = true));
}
lb.querySelector(".lb-close").onclick = closeLightbox;
lb.querySelector(".lb-prev").onclick = () => step(-1);
lb.querySelector(".lb-next").onclick = () => step(1);
lb.addEventListener("click", (ev) => { if (ev.target === lb) closeLightbox(); });
document.addEventListener("keydown", (ev) => {
  if (lb.hidden) return;
  if (ev.key === "Escape") closeLightbox();
  if (ev.key === "ArrowLeft") step(-1);
  if (ev.key === "ArrowRight") step(1);
});

initAnimations();
