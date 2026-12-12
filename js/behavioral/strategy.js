class DiscountStrategy {
  get key() { throw new Error('key іске асырылмаған'); }
  get label() { throw new Error('label іске асырылмаған'); }
  isApplicable(ctx) { return true; }
  calculate(amount, ctx) { throw new Error('calculate() іске асырылмаған'); }
}

class NoDiscount extends DiscountStrategy {
  get key() { return 'none'; }
  get label() { return 'Жеңілдік жоқ'; }
  calculate() { return 0; }
}

class VipDiscount extends DiscountStrategy {
  get key() { return 'vip'; }
  get label() { return 'VIP клиент (-10%)'; }
  calculate(amount) { return amount * 0.10; }
}

class SeasonalDiscount extends DiscountStrategy {
  get key() { return 'seasonal'; }
  get label() { return 'Маусымдық (-5%)'; }
  calculate(amount) { return amount * 0.05; }
}

class GroupDiscount extends DiscountStrategy {
  get key() { return 'group'; }
  get label() { return 'Топтық, 5+ адам (-12%)'; }
  isApplicable(ctx) { return ctx.travelers >= 5; }
  calculate(amount, ctx) { return this.isApplicable(ctx) ? amount * 0.12 : 0; }
}

const DiscountStrategies = {
  all() { return [new NoDiscount(), new VipDiscount(), new SeasonalDiscount(), new GroupDiscount()]; },
  get(key) { return this.all().find((s) => s.key === key) || new NoDiscount(); }
};

class PriceCalculator {
  constructor(strategy = new NoDiscount()) { this.strategy = strategy; }
  setStrategy(strategy) { this.strategy = strategy; return this; }
  discountFor(amount, ctx) {
    return Math.round(this.strategy.calculate(amount, ctx));
  }
}

const PromoCodes = {
  SMART2026: 5000,
  find(code) {
    const c = String(code || '').trim().toUpperCase();
    return this[c] && c !== 'find' ? { code: c, amount: this[c] } : null;
  }
};
