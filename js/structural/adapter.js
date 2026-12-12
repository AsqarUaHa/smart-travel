class BankCardGateway {
  chargeCard(amountTiyn, description) {
    return { status: 'APPROVED', transactionId: 'CARD-' + Date.now().toString(36).toUpperCase(), amountTiyn, description };
  }
}
class MobileWalletApi {
  requestPayment({ token, sum, currency }) {
    return { ok: true, paymentToken: token, receipt: 'WALLET-' + Math.random().toString(36).slice(2, 8).toUpperCase(), sum, currency };
  }
}
class OfficeCashDesk {
  reserve(orderNo, sumText) {
    return `RES-${orderNo.slice(-4)}`;
  }
}

class PaymentProcessor {
  get label() { throw new Error('label іске асырылмаған'); }
  get isInstant() { return true; }
  pay(amountKzt, booking) { throw new Error('pay() іске асырылмаған'); }
}

class CardPaymentAdapter extends PaymentProcessor {
  constructor(gateway = new BankCardGateway()) { super(); this.gateway = gateway; }
  get label() { return 'Банк картасы (Kaspi / Halyk)'; }
  pay(amountKzt, booking) {
    const r = this.gateway.chargeCard(Math.round(amountKzt * 100), `Smart Travel ${booking.id}`);
    return { success: r.status === 'APPROVED', reference: r.transactionId, message: 'Картадан төленді (демо)' };
  }
}

class WalletPaymentAdapter extends PaymentProcessor {
  constructor(api = new MobileWalletApi()) { super(); this.api = api; }
  get label() { return 'Apple Pay / Google Pay'; }
  pay(amountKzt, booking) {
    const r = this.api.requestPayment({ token: booking.id, sum: amountKzt.toFixed(2), currency: 'KZT' });
    return { success: r.ok, reference: r.receipt, message: 'Әмиян арқылы төленді (демо)' };
  }
}

class OfficePaymentAdapter extends PaymentProcessor {
  constructor(desk = new OfficeCashDesk()) { super(); this.desk = desk; }
  get label() { return 'Келген кезде / Кеңседе төлеу'; }
  get isInstant() { return false; }
  pay(amountKzt, booking) {
    const ref = this.desk.reserve(booking.id, Utils.money(amountKzt));
    return { success: true, reference: ref, message: 'Орын резервтелді, төлем кеңседе' };
  }
}

const PaymentMethods = {
  card: CardPaymentAdapter,
  wallet: WalletPaymentAdapter,
  office: OfficePaymentAdapter,
  get(key) { return new (this[key] || CardPaymentAdapter)(); }
};
