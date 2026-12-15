// Builds the page from src/data.js. To change text or photos, edit that file.
import "./style.css";
import { BLOG } from "./data.js";
import { initAnimations, slidePhoto } from "./animations.js";

const PREVIEW_COUNT = 4; // photos shown per week before "See all" is clicked

const $ = (id) => document.getElementById(id);

// Creates an element with optional class and text.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Builds an <img>; if the file is missing, shows the path it expected.
function photo(src, alt = "") {
  const img = el("img", "photo");
  img.alt = alt;
  img.onerror = () => img.replaceWith(el("span", "placeholder", "Add photo: " + src));
  img.src = src;
  return img;
}

// ---------- Top of the page ----------
document.title = BLOG.name + " · OJT Journal";
$("hero-title").textContent = BLOG.name;
$("intro").textContent = BLOG.intro;
$("hero-photo").append(photo(BLOG.heroPhoto, BLOG.name));
$("footer-text").textContent = `${BLOG.name} · OJT at ${BLOG.company}`;

// ---------- About ----------
const startDate = new Date(BLOG.startDate + "T00:00").toLocaleDateString("en-US", { dateStyle: "long" });
[
  ["Course", BLOG.course],
  ["School", BLOG.school],
  ["Company", BLOG.company],
  ["Department", BLOG.department],
  ["Supervisor", BLOG.supervisor],
  ["Start date", startDate],
].forEach(([label, value]) => {
  const row = el("div");
  row.append(el("dt", "", label), el("dd", "", value));
  $("about-list").append(row);
});

// The hours of every week are added up here.
const required = BLOG.requiredHours;
const done = BLOG.entries.reduce((sum, e) => sum + (Number(e.hours) || 0), 0);
$("progress-text").textContent =
  `${done} of ${required} hours completed` + (done < required ? `, ${required - done} to go` : "");
$("bar-fill").style.width = Math.min(100, (done / required) * 100) + "%";

// ---------- Weekly journal ----------
const allPhotos = []; // every photo in week order, for the viewer

BLOG.entries.forEach((entry) => {
  const link = el("a", "", "Week " + entry.week);
  link.href = "#week-" + entry.week;
  $("week-index").append(link);

  const article = el("article", "entry");
  article.id = "week-" + entry.week;

  const meta = el("div", "entry-meta");
  meta.append(el("strong", "", "Week " + entry.week), el("span", "", entry.date), el("span", "", entry.hours + " hours"));

  const body = el("div", "entry-body");
  body.append(el("h3", "", entry.title));
  [].concat(entry.text || []).forEach((t) => body.append(el("p", "", t)));
  if (entry.photos?.length) body.append(...photoGrid(entry));

  article.append(meta, body);
  $("entries").append(article);
});

// Returns the week's photo grid, plus a "See all" button when there are many.
function photoGrid(entry) {
  const total = entry.photos.length;
  const grid = el("div", "photos");
  const thumbs = entry.photos.map((src, i) => {
    const index = allPhotos.push({ src, caption: `Week ${entry.week}, photo ${i + 1} of ${total}` }) - 1;
    const button = el("button", "thumb");
    button.setAttribute("aria-label", "View " + allPhotos[index].caption);
    const img = photo(src);
    img.loading = "lazy";
    button.append(img);
    button.addEventListener("click", () => {
      showPhoto(index);
      $("lightbox").showModal();
    });
    return button;
  });
  grid.append(...thumbs);
  if (total <= PREVIEW_COUNT) return [grid];

  // "extra" photos pop in one after another when they are shown
  thumbs.slice(PREVIEW_COUNT).forEach((t, i) => {
    t.classList.add("extra");
    t.style.setProperty("--i", i);
  });

  const more = el("button", "more");
  const setOpen = (open) => {
    thumbs.slice(PREVIEW_COUNT).forEach((t) => (t.hidden = !open));
    more.textContent = open ? "Show fewer photos" : `See all ${total} photos`;
    more.setAttribute("aria-expanded", open);
  };
  more.addEventListener("click", () => setOpen(more.getAttribute("aria-expanded") === "false"));
  setOpen(false);
  return [grid, more];
}

// ---------- Photo viewer (Escape closes it, arrow keys move) ----------
let current = 0;
function showPhoto(i) {
  current = (i + allPhotos.length) % allPhotos.length;
  $("lb-img").src = allPhotos[current].src;
  $("lb-img").alt = allPhotos[current].caption;
  $("lb-caption").textContent = allPhotos[current].caption;
}
function step(direction) {
  showPhoto(current + direction);
  slidePhoto($("lb-img"), direction);
}
$("lb-prev").addEventListener("click", () => step(-1));
$("lb-next").addEventListener("click", () => step(1));
$("lb-close").addEventListener("click", () => $("lightbox").close());
$("lightbox").addEventListener("click", (ev) => {
  if (ev.target === $("lightbox")) $("lightbox").close();
});
$("lightbox").addEventListener("keydown", (ev) => {
  if (ev.key === "ArrowLeft") step(-1);
  if (ev.key === "ArrowRight") step(1);
});

// The weeks are added after the page loads, so follow links like #week-5 here.
if (location.hash.startsWith("#week-")) $(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

initAnimations();
