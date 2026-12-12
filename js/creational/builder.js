class BookingBuilder {
  constructor() { this.reset(); }

  reset() {
    this.props = { services: [], customer: {} };
    return this;
  }

  forTour(tourId) { this.props.tourId = tourId; return this; }
  onDate(date) { this.props.date = date; return this; }
  withTravelers(n) { this.props.travelers = n; return this; }
  withPackage(level) { this.props.packageLevel = level; return this; }
  withDiscount(key) { this.props.discountKey = key; return this; }
  addService(key) { this.props.services.push(key); return this; }
  withPromo(code) { this.props.promoCode = code; return this; }
  payWith(method) { this.props.paymentMethod = method; return this; }
  forCustomer(name, phone) { this.props.customer = { name, phone }; return this; }
  notifyVia(channel) { this.props.channel = channel; return this; }
  withQuote(quote) { this.props.quote = quote; return this; }

  build() {
    const required = ['tourId', 'date', 'travelers'];
    const missing = required.filter((k) => this.props[k] === undefined || this.props[k] === '');
    if (missing.length) throw new Error(`Бронь толық емес: ${missing.join(', ')}`);
    const booking = new Booking(this.props);
    this.reset();
    return booking;
  }
}

class BookingDirector {
  constructor(builder) { this.builder = builder; }

  buildFromSelection(selection, customer, channel, quote) {
    const b = this.builder.reset()
      .forTour(selection.tourId)
      .onDate(selection.date)
      .withTravelers(selection.travelers)
      .withPackage(selection.packageLevel)
      .withDiscount(selection.discountKey)
      .withPromo(selection.promoCode)
      .payWith(selection.paymentMethod)
      .forCustomer(customer.name, customer.phone)
      .notifyVia(channel)
      .withQuote(quote);
    selection.services.forEach((s) => b.addService(s));
    return b.build();
  }
}
