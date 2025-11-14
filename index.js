import { podcasts, genres, seasons } from "./data.js";
import { GenreService } from "./src/utils/GenreService.js";
import { openPodcastModal } from "./src/components/createModal.js";

const grid = document.getElementById("podcastGrid");
const genreSelect = document.getElementById("genreSelect");
const sortSelect = document.getElementById("sortSelect");

const genreService = new GenreService(genres);

/* ---------- Filters ---------- */
function populateGenres() {
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = "All Genres";
  genreSelect.appendChild(all);

  genres.forEach((g) => {
    const opt = document.createElement("option");
    opt.value = String(g.id);
    opt.textContent = g.title;
    genreSelect.appendChild(opt);
  });
}
let activeGenre = "all";
let activeSort = "recent";

/* ---------- List shaping ---------- */
function listForView() {
  let list = [...podcasts];

  if (activeGenre !== "all") {
    const id = Number(activeGenre);
    list = list.filter((p) => p.genres.includes(id));
  }

  if (activeSort === "popular") list.sort((a, b) => b.seasons - a.seasons);
  else if (activeSort === "newest")
    list.sort((a, b) => new Date(b.updated) - new Date(a.updated));
  else list.sort((a, b) => new Date(b.updated) - new Date(a.updated));

  return list;
}

/* ---------- Render grid ---------- */
function renderGrid() {
  grid.innerHTML = "";
  listForView().forEach((p) => {
    const el = document.createElement("podcast-card");
    el.podcast = {
      id: p.id,
      title: p.title,
      image: p.image,
      seasons: p.seasons,
      updated: p.updated,
      genreNames: genreService.namesFromIds(p.genres),
      description: p.description,
      genres: p.genres,
      raw: p,
    };
    el.addEventListener("podcast:open", () => {
      openPodcastModal({ podcast: p, genres, seasons });
    });
    grid.appendChild(el);
  });
}

/* ---------- Events ---------- */
genreSelect.addEventListener("change", (e) => {
  activeGenre = e.target.value;
  renderGrid();
});
sortSelect.addEventListener("change", (e) => {
  activeSort = e.target.value;
  renderGrid();
});

/* ---------- Boot ---------- */
populateGenres();
renderGrid();
