class Tour {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.desc = data.desc;
    this.price = data.price;
    this.days = data.days;
    this.img = data.img || '';
    this.country = CountryFactory.get(data.country);
    this.program = ProgramGroup.fromData('Тур бағдарламасы', data.program);
  }
  get category() { throw new Error('category іске асырылмаған'); }
  get categoryLabel() { throw new Error('categoryLabel іске асырылмаған'); }
  get feature() { return ''; }
  accept(visitor, booking) { throw new Error('accept() іске асырылмаған'); }
}

class BeachTour extends Tour {
  constructor(data) { super(data); this.sea = data.sea; }
  get category() { return 'beach'; }
  get categoryLabel() { return 'Жағажай'; }
  get feature() { return `Теңіз: ${this.sea}`; }
  accept(visitor, booking) { return visitor.visitBeachTour(this, booking); }
}

class CityTour extends Tour {
  constructor(data) { super(data); this.landmarks = data.landmarks || []; }
  get category() { return 'city'; }
  get categoryLabel() { return 'Қалалық'; }
  get feature() { return `Көрікті жерлер: ${this.landmarks.join(', ')}`; }
  accept(visitor, booking) { return visitor.visitCityTour(this, booking); }
}

class ExcursionTour extends Tour {
  constructor(data) { super(data); this.guideLanguage = data.guideLanguage; }
  get category() { return 'excursion'; }
  get categoryLabel() { return 'Экскурсиялық'; }
  get feature() { return `Гид тілі: ${this.guideLanguage}`; }
  accept(visitor, booking) { return visitor.visitExcursionTour(this, booking); }
}

class TourCreator {
  createTour(data) { throw new Error('createTour() іске асырылмаған'); }

  register(data) {
    const tour = this.createTour(data);
    if (!tour.name || !(tour.price > 0)) {
      throw new Error(`Тур деректері қате: ${data.id}`);
    }
    return tour;
  }

  static for(category) {
    const creators = {
      beach: BeachTourCreator,
      city: CityTourCreator,
      excursion: ExcursionTourCreator
    };
    const Creator = creators[category];
    if (!Creator) throw new Error(`Белгісіз тур түрі: ${category}`);
    return new Creator();
  }
}

class BeachTourCreator extends TourCreator {
  createTour(data) { return new BeachTour(data); }
}
class CityTourCreator extends TourCreator {
  createTour(data) { return new CityTour(data); }
}
class ExcursionTourCreator extends TourCreator {
  createTour(data) { return new ExcursionTour(data); }
}
