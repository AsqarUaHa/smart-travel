class SmartTravelFacade {
  constructor() {
    this.catalog = TOUR_CATALOG;
    this.repository = BookingRepository.getInstance();
    this.rates = new CachedRateProxy(new DemoRateService());
    this.calculator = new PriceCalculator();
    this.director = new BookingDirector(new BookingBuilder());
  }

  tours(options) { return this.catalog.createIterator(options); }
  findTour(id) { return this.catalog.findById(id); }

  validateSelection(selection) { return ValidationChains.selection().handle(selection); }

  quote(sel) {
    const tour = this.catalog.findById(sel.tourId);
    if (!tour) return null;
    const travelers = Number(sel.travelers);
    const ctx = { travelers };

    const pkg = PackageFactory.for(sel.packageLevel).createPackage();

    const base = new BaseTourPrice(tour, pkg, travelers);
    const baseCost = base.getCost();
    const decorated = ServiceCatalog.decorate(base, sel.services || []);

    let strategy = DiscountStrategies.get(sel.discountKey);
    if (!strategy.isApplicable(ctx)) strategy = new NoDiscount();
    const discount = this.calculator.setStrategy(strategy).discountFor(baseCost, ctx);

    const lines = decorated.getLines();
    if (discount > 0) lines.push({ name: `Жеңілдік: ${strategy.label}`, amount: -discount });

    let total = decorated.getCost() - discount;
    const promo = PromoCodes.find(sel.promoCode);
    if (promo) {
      const promoAmount = Math.min(promo.amount, total);
      lines.push({ name: `Промокод ${promo.code}`, amount: -promoAmount });
      total -= promoAmount;
    }

    return {
      tourId: tour.id,
      tourName: tour.name,
      travelers,
      packageLabel: pkg.label,
      packageItems: pkg.items.map((i) => i.name),
      discountLabel: strategy.label,
      promoApplied: !!promo,
      services: (sel.services || []).map((k) => ServiceCatalog.info(k).title),
      paymentLabel: PaymentMethods.get(sel.paymentMethod).label,
      lines,
      total: Math.max(0, Math.round(total))
    };
  }

  convert(amountKzt, currency) { return this.rates.convert(amountKzt, currency); }

  saveDraft(selection) { this.repository.saveDraft(selection); }
  loadDraft() { return this.repository.loadDraft(); }

  confirmBooking(selection, customer, channel) {
    const check = ValidationChains.booking().handle({ ...selection, ...customer });
    if (!check.ok) return { ok: false, error: check };

    const quote = this.quote(selection);
    const booking = this.director.buildFromSelection(selection, customer, channel, quote);
    booking.confirm();

    const processor = PaymentMethods.get(selection.paymentMethod);
    const payment = processor.pay(quote.total, booking);
    booking.paymentRef = payment.reference;
    if (processor.isInstant && payment.success) booking.pay();

    this.repository.save(booking);
    this.repository.clearDraft();

    const messages = [this.#notify(BookingConfirmedNotification, booking)];
    if (booking.status === 'paid') messages.push(this.#notify(PaymentReceivedNotification, booking));
    return { ok: true, booking, payment, messages };
  }

  payBooking(id) {
    const booking = this.repository.findById(id);
    booking.pay();
    if (!booking.paymentRef || booking.paymentRef.startsWith('RES-')) {
      booking.paymentRef = 'OFFICE-' + Date.now().toString(36).toUpperCase();
    }
    this.repository.save(booking);
    this.#notify(PaymentReceivedNotification, booking);
    return booking;
  }

  cancelBooking(id) {
    const booking = this.repository.findById(id);
    booking.cancel();
    this.repository.save(booking);
    this.#notify(BookingCancelledNotification, booking);
    return booking;
  }

  repeatBooking(id) {
    const copy = this.repository.findById(id).clone();
    const selection = copy.toSelection();
    if (selection.date < Utils.todayLocal()) selection.date = Utils.todayLocal();
    this.repository.saveDraft(selection);
    return copy;
  }

  history() { return this.repository.getAll(); }
  notifications() { return this.repository.getNotifications(); }

  statistics() {
    const visitor = new StatisticsVisitor();
    this.history().forEach((b) => b.tour.accept(visitor, b));
    return visitor.result();
  }
  exportCsv() {
    const visitor = new CsvExportVisitor();
    this.history().forEach((b) => b.tour.accept(visitor, b));
    return visitor.result();
  }
  receiptHtml(booking) { return new HtmlReceipt().generate(booking); }
  receiptText(booking) { return new TextReceipt().generate(booking); }

  #notify(NotificationType, booking) {
    const notification = new NotificationType(Channels.get(booking.channel));
    const entry = notification.notify(booking);
    entry.bookingId = booking.id;
    this.repository.addNotification(entry);
    return entry;
  }
}
