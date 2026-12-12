class Hotel {
  constructor(name, surcharge) { this.kind = 'Қонақүй'; this.name = name; this.surcharge = surcharge; }
}
class Transport {
  constructor(name, surcharge) { this.kind = 'Көлік'; this.name = name; this.surcharge = surcharge; }
}
class Meal {
  constructor(name, surcharge) { this.kind = 'Тамақтану'; this.name = name; this.surcharge = surcharge; }
}

class PackageFactory {
  get level() { throw new Error('level іске асырылмаған'); }
  get label() { throw new Error('label іске асырылмаған'); }
  createHotel() { throw new Error('createHotel() іске асырылмаған'); }
  createTransport() { throw new Error('createTransport() іске асырылмаған'); }
  createMeal() { throw new Error('createMeal() іске асырылмаған'); }

  createPackage() {
    const items = [this.createHotel(), this.createTransport(), this.createMeal()];
    return {
      level: this.level,
      label: this.label,
      items,
      surchargePerPerson: items.reduce((s, i) => s + i.surcharge, 0)
    };
  }

  static for(level) {
    const factories = {
      economy: EconomyPackageFactory,
      comfort: ComfortPackageFactory,
      premium: PremiumPackageFactory
    };
    return new (factories[level] || EconomyPackageFactory)();
  }
}

class EconomyPackageFactory extends PackageFactory {
  get level() { return 'economy'; }
  get label() { return 'Эконом'; }
  createHotel() { return new Hotel('3★ қонақүй', 0); }
  createTransport() { return new Transport('Эконом-класс рейс', 0); }
  createMeal() { return new Meal('Таңғы ас', 0); }
}

class ComfortPackageFactory extends PackageFactory {
  get level() { return 'comfort'; }
  get label() { return 'Комфорт'; }
  createHotel() { return new Hotel('4★ қонақүй', 60000); }
  createTransport() { return new Transport('Эконом-класс рейс + багаж', 15000); }
  createMeal() { return new Meal('Таңғы және кешкі ас', 25000); }
}

class PremiumPackageFactory extends PackageFactory {
  get level() { return 'premium'; }
  get label() { return 'Премиум'; }
  createHotel() { return new Hotel('5★ қонақүй', 150000); }
  createTransport() { return new Transport('Бизнес-класс рейс', 200000); }
  createMeal() { return new Meal('Барлығы қосылған (All inclusive)', 50000); }
}
