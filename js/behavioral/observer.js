class Subject {
  constructor() { this.observers = new Set(); }
  attach(observer) { this.observers.add(observer); return this; }
  detach(observer) { this.observers.delete(observer); return this; }
  notify(data) { this.observers.forEach((o) => o.update(data)); }
}

class QuoteSubject extends Subject {
  constructor() { super(); this.quote = null; }
  setQuote(quote) {
    this.quote = quote;
    this.notify(quote);
  }
}

class QuoteObserver {
  update(quote) { throw new Error('update() іске асырылмаған'); }
}
