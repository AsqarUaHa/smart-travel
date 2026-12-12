class TourIterator {
  constructor(items) {
    this.items = items;
    this.position = 0;
  }
  hasNext() { return this.position < this.items.length; }
  next() { return this.hasNext() ? this.items[this.position++] : null; }
  reset() { this.position = 0; }
}

class TourCollection {
  constructor() { this.byId = new Map(); }

  add(tour) { this.byId.set(tour.id, tour); return this; }
  findById(id) { return this.byId.get(id) || null; }
  get size() { return this.byId.size; }

  createIterator({ category = 'all', sort = 'default' } = {}) {
    let items = [...this.byId.values()];
    if (category !== 'all') items = items.filter((t) => t.category === category);
    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
    return new TourIterator(items);
  }

  [Symbol.iterator]() {
    const it = this.createIterator();
    return { next: () => (it.hasNext() ? { value: it.next(), done: false } : { value: undefined, done: true }) };
  }
}
