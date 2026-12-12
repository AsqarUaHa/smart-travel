class PriceComponent {
  getCost() { throw new Error('getCost() іске асырылмаған'); }
  getLines() { throw new Error('getLines() іске асырылмаған'); }
}

class BaseTourPrice extends PriceComponent {
  constructor(tour, pkg, travelers) {
    super();
    this.tour = tour;
    this.pkg = pkg;
    this.travelers = travelers;
  }
  getCost() {
    return (this.tour.price + this.pkg.surchargePerPerson) * this.travelers;
  }
  getLines() {
    const lines = [{ name: `${this.tour.name} × ${this.travelers} адам`, amount: this.tour.price * this.travelers }];
    if (this.pkg.surchargePerPerson > 0) {
      lines.push({ name: `"${this.pkg.label}" пакеті × ${this.travelers} адам`, amount: this.pkg.surchargePerPerson * this.travelers });
    }
    return lines;
  }
}

class ServiceDecorator extends PriceComponent {
  constructor(wrapped) { super(); this.wrapped = wrapped; }
  get title() { throw new Error('title іске асырылмаған'); }
  get price() { throw new Error('price іске асырылмаған'); }
  getCost() { return this.wrapped.getCost() + this.price; }
  getLines() { return [...this.wrapped.getLines(), { name: this.title, amount: this.price, service: true }]; }
}

class TransferDecorator extends ServiceDecorator {
  get title() { return 'VIP трансфер (әуежайдан қарсы алу)'; }
  get price() { return 25000; }
}
class InsuranceDecorator extends ServiceDecorator {
  get title() { return 'Сақтандыру полисі'; }
  get price() { return 15000; }
}
class GuideDecorator extends ServiceDecorator {
  get title() { return 'Экскурсия гиді'; }
  get price() { return 40000; }
}

const ServiceCatalog = {
  transfer: TransferDecorator,
  insurance: InsuranceDecorator,
  guide: GuideDecorator,
  keys() { return ['transfer', 'insurance', 'guide']; },
  decorate(component, keys) {
    return keys.reduce((acc, key) => (this[key] ? new this[key](acc) : acc), component);
  },
  info(key) {
    const probe = new this[key](new BaseTourPrice({ price: 0 }, { surchargePerPerson: 0 }, 0));
    return { key, title: probe.title, price: probe.price };
  }
};
