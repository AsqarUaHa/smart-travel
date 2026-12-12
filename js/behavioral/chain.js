class Validator {
  setNext(next) { this.next = next; return next; }
  handle(request) {
    const error = this.check(request);
    if (error) return { ok: false, field: this.field, message: error };
    return this.next ? this.next.handle(request) : { ok: true };
  }
  get field() { return ''; }
  check(request) { throw new Error('check() іске асырылмаған'); }
}

class TourSelectedValidator extends Validator {
  get field() { return 'tour'; }
  check(r) { return TOUR_CATALOG.findById(r.tourId) ? null : 'Турды таңдаңыз.'; }
}

class DateValidator extends Validator {
  get field() { return 'date'; }
  check(r) {
    if (!r.date) return 'Сапар күнін таңдаңыз.';
    const today = Utils.todayLocal();
    if (r.date < today) return 'Өткен күнді таңдауға болмайды.';
    if (r.date > Utils.addMonths(today, 18)) return 'Брондау тек 18 айға дейін алдын ала мүмкін.';
    return null;
  }
}

class TravelersValidator extends Validator {
  get field() { return 'travelers'; }
  check(r) {
    const n = Number(r.travelers);
    if (!Number.isInteger(n) || n < 1 || n > 10) return 'Саяхатшылар саны 1-ден 10-ға дейін бүтін сан болуы керек.';
    return null;
  }
}

class NameValidator extends Validator {
  get field() { return 'name'; }
  check(r) {
    const name = String(r.name || '').trim();
    if (name.length < 2) return 'Аты-жөніңізді толтырыңыз.';
    if (!/^[\p{L}\s'.-]+$/u.test(name)) return 'Аты-жөнінде тек әріптер болуы керек.';
    return null;
  }
}

class PhoneValidator extends Validator {
  get field() { return 'phone'; }
  check(r) {
    const digits = String(r.phone || '').replace(/\D/g, '');
    if (!/^[78]\d{10}$/.test(digits)) return 'Телефон нөмірі +7 (7XX) XXX-XX-XX форматында болуы керек.';
    return null;
  }
}

const ValidationChains = {
  selection() {
    const head = new TourSelectedValidator();
    head.setNext(new DateValidator()).setNext(new TravelersValidator());
    return head;
  },
  booking() {
    const head = this.selection();
    let tail = head;
    while (tail.next) tail = tail.next;
    tail.setNext(new NameValidator()).setNext(new PhoneValidator());
    return head;
  }
};
