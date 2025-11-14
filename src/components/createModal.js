import { humanizeRelative, formatAbsolute } from "../utils/DateUtils.js";

const modalEl = document.getElementById("podcastModal");
const backdropEl = document.getElementById("modalBackdrop");

export function openPodcastModal({ podcast, genres, seasons }) {
  if (!modalEl || !backdropEl) return;

  const genreMap = new Map((genres || []).map((g) => [g.id, g.title]));
  const genreNames = (podcast?.genres || [])
    .map((id) => genreMap.get(id))
    .filter(Boolean);

  const seasonEntry = (seasons || []).find((s) => s.id === podcast.id);
  const seasonDetails = seasonEntry?.seasonDetails || [];

  modalEl.innerHTML = `
    <div class="modal-panel">
      <button class="modal-close" aria-label="Close">×</button>
      <h2 class="modal-title">${escapeHtml(podcast.title || "")}</h2>

      <!-- Mobile-first -->
      <div class="mobile-layout">
        <div class="modal-cover-lg">
          <img src="${escapeAttr(podcast.image || "")}" alt="${escapeHtml(
    podcast.title || ""
  )} large cover" />
        </div>

        <div class="modal-block">
          <div class="modal-block-heading">Description</div>
          <p class="modal-desc">${escapeHtml(podcast.description || "")}</p>
        </div>

        <div class="modal-block">
          <div class="modal-block-heading">Genres</div>
          <div class="tag-row">
            ${genreNames
              .map((g) => `<span class="tag-chip">${escapeHtml(g)}</span>`)
              .join("")}
          </div>
          <div class="updated-row">
            <span class="updated-icon" aria-hidden="true">📅</span>
            <span class="updated-text">
              ${humanizeRelative(podcast.updated, "Updated ")} •
              Last updated: ${formatAbsolute(podcast.updated)}
            </span>
          </div>
        </div>

        <div class="modal-block">
          <div class="modal-block-heading">Seasons</div>
          ${renderSeasons(seasonDetails)}
        </div>
      </div>

      <!-- Desktop -->
      <div class="desktop-layout">
        <div class="modal-top-row">
          <div class="modal-cover-desktop">
            <img src="${escapeAttr(podcast.image || "")}" alt="${escapeHtml(
    podcast.title || ""
  )} large cover" />
          </div>
          <div class="modal-meta-col">
            <div class="modal-block">
              <div class="modal-block-heading">Description</div>
              <p class="modal-desc">${escapeHtml(podcast.description || "")}</p>
            </div>
            <div class="modal-block">
              <div class="modal-block-heading">Genres</div>
              <div class="tag-row">
                ${genreNames
                  .map((g) => `<span class="tag-chip">${escapeHtml(g)}</span>`)
                  .join("")}
              </div>
              <div class="updated-row">
                <span class="updated-icon" aria-hidden="true">📅</span>
                <span class="updated-text">
                  ${humanizeRelative(podcast.updated, "Updated ")} •
                  Last updated: ${formatAbsolute(podcast.updated)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-block">
          <div class="modal-block-heading">Seasons</div>
          ${renderSeasons(seasonDetails)}
        </div>
      </div>
    </div>
  `;

  // show
  backdropEl.classList.remove("hidden");
  modalEl.classList.remove("hidden");
  backdropEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // listeners
  const closeBtn = modalEl.querySelector(".modal-close");
  closeBtn?.addEventListener("click", closeModal, { once: true });
  const onBackdrop = (e) => {
    if (e.target === backdropEl) closeModal();
  };
  backdropEl.addEventListener("click", onBackdrop, { once: true });
  const onEsc = (e) => e.key === "Escape" && closeModal();
  window.addEventListener("keydown", onEsc, { once: true });

  // helpers to remove/close modal
  modalEl._teardown = () => {
    backdropEl.removeEventListener("click", onBackdrop);
    window.removeEventListener("keydown", onEsc);
  };
}

export function closeModal() {
  if (!modalEl || !backdropEl) return;
  modalEl.classList.add("hidden");
  backdropEl.classList.add("hidden");
  backdropEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (typeof modalEl._teardown === "function") modalEl._teardown();
  modalEl.innerHTML = "";
}

function renderSeasons(seasonDetails) {
  if (!seasonDetails.length) {
    return `
      <ul class="season-list">
        <li><div class="season-left"><span>No seasons found</span></div></li>
      </ul>`;
  }

  return `
    <ul class="season-list">
      ${seasonDetails
        .map((s, i) => {
          const seasonTitle = s.title || `Season ${i + 1}`;
          const desc =
            i === 0
              ? "Introduction to the fundamentals"
              : i === 1
              ? "Deep dives into complex subjects"
              : i === 2
              ? "Expert perspectives and case studies"
              : "Episode collection";
          const count = s.episodes ?? 0;
          return `
            <li>
              <div class="season-left">
                <span>${escapeHtml(seasonTitle)}</span>
                <span class="season-desc">${escapeHtml(desc)}</span>
              </div>
              <div class="season-episodes">${count} episode${
            count === 1 ? "" : "s"
          }</div>
            </li>`;
        })
        .join("")}
    </ul>`;
}

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
function escapeAttr(s) {
  return escapeHtml(s);
}
