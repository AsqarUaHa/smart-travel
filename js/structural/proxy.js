class RateService {
  getRate(currency) { throw new Error('getRate() іске асырылмаған'); }
}

class DemoRateService extends RateService {
  constructor() {
    super();
    this.calls = 0;
    this.rates = { KZT: 1, USD: 500, EUR: 540, RUB: 6 };
  }
  getRate(currency) {
    this.calls++;
    const rate = this.rates[currency];
    if (!rate) throw new Error(`Бағам жоқ: ${currency}`);
    return rate;
  }
}

class CachedRateProxy extends RateService {
  constructor(service, ttlMs = 10 * 60 * 1000) {
    super();
    this.service = service;
    this.ttlMs = ttlMs;
    this.cache = new Map();
    this.hits = 0;
  }
  getRate(currency) {
    const cached = this.cache.get(currency);
    if (cached && Date.now() - cached.time < this.ttlMs) {
      this.hits++;
      return cached.rate;
    }
    const rate = this.service.getRate(currency);
    this.cache.set(currency, { rate, time: Date.now() });
    return rate;
  }
  convert(amountKzt, currency) {
    return amountKzt / this.getRate(currency);
  }
  stats() {
    return { serviceCalls: this.service.calls, cacheHits: this.hits };
  }
}
