class Booking {
  constructor(props) {
    this.id = props.id || Utils.uid();
    this.tourId = props.tourId;
    this.date = props.date;
    this.travelers = props.travelers;
    this.packageLevel = props.packageLevel || 'economy';
    this.discountKey = props.discountKey || 'none';
    this.services = [...(props.services || [])];
    this.promoCode = props.promoCode || '';
    this.paymentMethod = props.paymentMethod || 'card';
    this.customer = { name: '', phone: '', ...(props.customer || {}) };
    this.channel = props.channel || 'sms';
    this.quote = props.quote ? Utils.deepCopy(props.quote) : null;
    this.createdAt = props.createdAt || new Date().toLocaleString('ru-RU');
    this.paymentRef = props.paymentRef || '';
    this.refundRequested = !!props.refundRequested;
    this.state = BookingStates.create(props.status || 'new', this);
  }

  setState(state) { this.state = state; }
  get status() { return this.state.name; }
  confirm() { this.state.confirm(); }
  pay() { this.state.pay(); }
  cancel() { this.state.cancel(); }

  get tour() { return TOUR_CATALOG.findById(this.tourId); }

  get total() { return this.quote ? this.quote.total : 0; }

  clone() {
    const copy = new Booking(Utils.deepCopy(this.toJSON()));
    copy.id = Utils.uid();
    copy.createdAt = new Date().toLocaleString('ru-RU');
    copy.paymentRef = '';
    copy.refundRequested = false;
    copy.setState(new NewState(copy));
    return copy;
  }

  toJSON() {
    return {
      id: this.id, tourId: this.tourId, date: this.date, travelers: this.travelers,
      packageLevel: this.packageLevel, discountKey: this.discountKey,
      services: this.services, promoCode: this.promoCode,
      paymentMethod: this.paymentMethod, customer: this.customer,
      channel: this.channel, quote: this.quote, createdAt: this.createdAt,
      paymentRef: this.paymentRef, refundRequested: this.refundRequested,
      status: this.status
    };
  }

  toSelection() {
    return {
      tourId: this.tourId, date: this.date, travelers: this.travelers,
      packageLevel: this.packageLevel, discountKey: this.discountKey,
      services: [...this.services], promoCode: this.promoCode,
      paymentMethod: this.paymentMethod
    };
  }
}
