class TourVisitor {
  visitBeachTour(tour, booking) { throw new Error('іске асырылмаған'); }
  visitCityTour(tour, booking) { throw new Error('іске асырылмаған'); }
  visitExcursionTour(tour, booking) { throw new Error('іске асырылмаған'); }
}

class StatisticsVisitor extends TourVisitor {
  constructor() {
    super();
    this.data = {
      beach: { label: 'Жағажай', count: 0, people: 0, revenue: 0 },
      city: { label: 'Қалалық', count: 0, people: 0, revenue: 0 },
      excursion: { label: 'Экскурсиялық', count: 0, people: 0, revenue: 0 }
    };
  }
  #add(key, booking) {
    if (booking.status === 'cancelled') return;
    const row = this.data[key];
    row.count++;
    row.people += booking.travelers;
    row.revenue += booking.total;
  }
  visitBeachTour(t, b) { this.#add('beach', b); }
  visitCityTour(t, b) { this.#add('city', b); }
  visitExcursionTour(t, b) { this.#add('excursion', b); }
  result() { return Object.values(this.data); }
}

class CsvExportVisitor extends TourVisitor {
  constructor() {
    super();
    this.rows = [['ID', 'Тур', 'Түрі', 'Ерекшелігі', 'Күні', 'Адам', 'Клиент', 'Телефон', 'Сома', 'Күйі']];
  }
  #row(t, b, feature) {
    this.rows.push([b.id, t.name, t.categoryLabel, feature, b.date, b.travelers,
      b.customer.name, b.customer.phone, Math.round(b.total), b.state.label]);
  }
  visitBeachTour(t, b) { this.#row(t, b, `Теңіз: ${t.sea}`); }
  visitCityTour(t, b) { this.#row(t, b, `Көрікті жерлер: ${t.landmarks.join('; ')}`); }
  visitExcursionTour(t, b) { this.#row(t, b, `Гид тілі: ${t.guideLanguage}`); }
  result() {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    return this.rows.map((r) => r.map(esc).join(';')).join('\r\n');
  }
}
