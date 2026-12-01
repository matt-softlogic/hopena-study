/* HOPENA public study page: photo grid and lightbox only. */
const PHOTO_COUNT = 17;
const CAPTIONS = {
  1: "Port side. West Coast Multihulls listing photograph.",
  2: "Under sail. Listing photograph; broker marketing, not dated to a survey day.",
  3: "Raised port helm under a hard bimini, enclosure up.",
  4: "Aft cockpit lounge and table.",
  5: "Saloon, galley-up, looking aft toward the cockpit.",
  6: "Galley.",
  7: "Refrigeration in the galley.",
  8: "Owner’s berth in the starboard hull.",
  9: "Owner’s hull, desk and storage.",
  10: "Owner’s head.",
  11: "Owner’s head and shower compartment.",
  12: "Port guest cabin.",
  13: "Second port cabin.",
  14: "Port head.",
  15: "Port shower or second head.",
  16: "Owner’s-version layout drawing from the West Coast Multihulls listing page.",
  17: "Sailplan drawing from the listing page. Class artwork, not a photograph of this hull."
};
const $ = (id) => document.getElementById(id);
function caption(i) {
  return CAPTIONS[i] || `Listing photograph ${i} of ${PHOTO_COUNT}.`;
}
function renderGallery() {
  const grid = $("grid");
  if (!grid) return;
  let html = "";
  for (let i = 1; i <= PHOTO_COUNT; i++) {
    html += `<button type="button" data-i="${i}" aria-label="Open photo ${i}"><img src="photos/${String(i).padStart(2,"0")}.jpg" alt="${caption(i).replace(/"/g, "&quot;")}" loading="lazy"></button>`;
  }
  grid.innerHTML = html;
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) openLightbox(Number(btn.dataset.i));
  });
}
let current = 1;
function openLightbox(i) {
  current = i;
  const box = $("lightbox");
  box.classList.add("open");
  box.querySelector("img").src = `photos/${String(i).padStart(2,"0")}.jpg`;
  box.querySelector("p").textContent = caption(i);
}
function move(delta) {
  openLightbox(((current - 1 + delta + PHOTO_COUNT) % PHOTO_COUNT) + 1);
}
function init() {
  renderGallery();
  document.querySelector(".lightbox .x").addEventListener("click", () => $("lightbox").classList.remove("open"));
  document.querySelector(".lightbox .prev").addEventListener("click", () => move(-1));
  document.querySelector(".lightbox .next").addEventListener("click", () => move(1));
  document.addEventListener("keydown", (e) => {
    if (!$("lightbox").classList.contains("open")) return;
    if (e.key === "Escape") $("lightbox").classList.remove("open");
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  });
}
init();
