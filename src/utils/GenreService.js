export class GenreService {
  constructor(genres) {
    this.map = new Map(genres.map((g) => [g.id, g.title]));
  }
  namesFromIds(ids = []) {
    return ids.map((id) => this.map.get(id)).filter(Boolean);
  }
}
