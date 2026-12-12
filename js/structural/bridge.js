class MessageChannel {
  get name() { throw new Error('name іске асырылмаған'); }
  send(recipient, text) {
    return { channel: this.name, to: recipient, text: this.format(text), time: new Date().toLocaleString('ru-RU') };
  }
  format(text) { return text; }
}
class SmsChannel extends MessageChannel {
  get name() { return 'SMS'; }
  format(text) { return text.length > 160 ? text.slice(0, 157) + '...' : text; }
}
class WhatsAppChannel extends MessageChannel {
  get name() { return 'WhatsApp'; }
  format(text) { return `✈️ ${text}`; }
}
class TelegramChannel extends MessageChannel {
  get name() { return 'Telegram'; }
  format(text) { return `*Smart Travel*\n${text}`; }
}

const Channels = {
  sms: SmsChannel,
  whatsapp: WhatsAppChannel,
  telegram: TelegramChannel,
  get(key) { return new (this[key] || SmsChannel)(); }
};

class Notification {
  constructor(channel) { this.channel = channel; }
  buildText(booking) { throw new Error('buildText() іске асырылмаған'); }
  notify(booking) {
    return this.channel.send(booking.customer.phone, this.buildText(booking));
  }
}

class BookingConfirmedNotification extends Notification {
  buildText(b) {
    return `${b.customer.name}, броныңыз расталды. ${b.tour.name}, ${b.date}, ${b.travelers} адам. Сомасы: ${Utils.money(b.total)}. Нөмір: ${b.id}`;
  }
}
class PaymentReceivedNotification extends Notification {
  buildText(b) {
    return `${b.customer.name}, ${b.id} броны бойынша ${Utils.money(b.total)} төлем қабылданды. Сапарыңыз сәтті болсын!`;
  }
}
class BookingCancelledNotification extends Notification {
  buildText(b) {
    const refund = b.refundRequested ? ' Төлем қайтарылады.' : '';
    return `${b.customer.name}, ${b.id} броны болдырылмады.${refund}`;
  }
}
