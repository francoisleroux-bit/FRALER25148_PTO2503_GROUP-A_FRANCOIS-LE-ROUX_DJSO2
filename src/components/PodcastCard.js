import { humanizeRelative } from "../utils/DateUtils.js";

export class PodcastCard extends HTMLElement {
  static get observedAttributes() {
    return ["id", "title", "image", "seasons", "genres", "updated"];
  }

  constructor() {
    super();
    this._data = null;
    this._activate = this._activate.bind(this);
    this._onKey = this._onKey.bind(this);
  }

  set podcast(obj) {
    this._data = this._normalize(obj);
    this._render();
  }
  get podcast() {
    return this._data;
  }

  connectedCallback() {
    if (!this._data) this._data = this._normalize(this._fromAttributes());
    this._render();
    this.addEventListener("click", this._activate);
    this.addEventListener("keydown", this._onKey);
  }
  disconnectedCallback() {
    this.removeEventListener("click", this._activate);
    this.removeEventListener("keydown", this._onKey);
  }
  attributeChangedCallback() {
    this._data = this._normalize(this._fromAttributes());
    this._render();
  }

  _activate() {
    if (!this._data) return;
    this.dispatchEvent(
      new CustomEvent("podcast:open", {
        bubbles: true,
        detail: { podcast: this._data.raw },
      })
    );
  }
  _onKey(e) {
    if (e.key === "Enter") this._activate();
  }

  _fromAttributes() {
    const g = this.getAttribute("genres");
    let genres = [];
    if (g) {
      try {
        genres = g.trim().startsWith("[")
          ? JSON.parse(g)
          : g
              .split(",")
              .map((s) => Number(s.trim()))
              .filter(Boolean);
      } catch {
        genres = [];
      }
    }
    return {
      id: this.getAttribute("id") || "",
      title: this.getAttribute("title") || "",
      image: this.getAttribute("image") || "",
      seasons: Number(this.getAttribute("seasons") || 0),
      genres,
      updated: this.getAttribute("updated") || "",
      genreNames: [],
      description: this.getAttribute("description") || "",
    };
  }

  _normalize(p = {}) {
    const title = String(p.title ?? "");
    const image = String(p.image ?? "");
    const seasons = Number(p.seasons ?? 0);
    const updated = String(p.updated ?? "");
    const updatedHuman = updated ? humanizeRelative(updated, "Updated ") : "";
    const genreNames = Array.isArray(p.genreNames) ? p.genreNames : [];
    return {
      id: String(p.id ?? ""),
      title,
      image,
      seasons,
      updated,
      updatedHuman,
      genreNames,
      raw: p,
    };
  }

  _render() {
    if (!this.isConnected || !this._data) return;
    const { title, image, seasons, genreNames, updatedHuman } = this._data;

    this.innerHTML = `
      <article class="podcast-card" tabindex="0" role="button" aria-label="${escapeHtml(
        title
      )}">
        <div class="card-cover">
          ${
            image
              ? `<img src="${escapeAttr(image)}" alt="${escapeHtml(
                  title
                )} cover" />`
              : ""
          }
        </div>

        <h3 class="card-title">${escapeHtml(title)}</h3>

        <div class="card-row-meta">
          <span aria-hidden="true">📅</span>
          <span>${seasons} season${seasons === 1 ? "" : "s"}</span>
        </div>

        <div class="tag-row">
          ${genreNames
            .map((g) => `<span class="tag-chip">${escapeHtml(g)}</span>`)
            .join("")}
        </div>

        <div class="card-updated">${escapeHtml(updatedHuman)}</div>
      </article>
    `;
  }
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

customElements.define("podcast-card", PodcastCard);
