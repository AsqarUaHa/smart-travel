class BookingState {
  constructor(booking) { this.booking = booking; }
  get name() { throw new Error('name іске асырылмаған'); }
  get label() { throw new Error('label іске асырылмаған'); }
  get canConfirm() { return false; }
  get canPay() { return false; }
  get canCancel() { return false; }
  confirm() { throw new Error(`"${this.label}" күйінде растау мүмкін емес`); }
  pay() { throw new Error(`"${this.label}" күйінде төлеу мүмкін емес`); }
  cancel() { throw new Error(`"${this.label}" күйінде болдырмау мүмкін емес`); }
}

class NewState extends BookingState {
  get name() { return 'new'; }
  get label() { return 'Жаңа'; }
  get canConfirm() { return true; }
  get canCancel() { return true; }
  confirm() { this.booking.setState(new ConfirmedState(this.booking)); }
  cancel() { this.booking.setState(new CancelledState(this.booking)); }
}

class ConfirmedState extends BookingState {
  get name() { return 'confirmed'; }
  get label() { return 'Расталды (төлем күтілуде)'; }
  get canPay() { return true; }
  get canCancel() { return true; }
  pay() { this.booking.setState(new PaidState(this.booking)); }
  cancel() { this.booking.setState(new CancelledState(this.booking)); }
}

class PaidState extends BookingState {
  get name() { return 'paid'; }
  get label() { return 'Төленді'; }
  get canCancel() { return true; }
  cancel() {
    this.booking.refundRequested = true;
    this.booking.setState(new CancelledState(this.booking));
  }
}

class CancelledState extends BookingState {
  get name() { return 'cancelled'; }
  get label() { return 'Болдырылмады'; }
}

const BookingStates = {
  create(name, booking) {
    const map = { new: NewState, confirmed: ConfirmedState, paid: PaidState, cancelled: CancelledState };
    return new (map[name] || NewState)(booking);
  }
};
