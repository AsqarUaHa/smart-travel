class BookingRepository {
  static #instance = null;
  static #creating = false;

  static KEYS = {
    bookings: 'smartTravel.v2.bookings',
    draft: 'smartTravel.v2.draft',
    outbox: 'smartTravel.v2.outbox'
  };

  constructor() {
    if (!BookingRepository.#creating) {
      throw new Error('BookingRepository.getInstance() қолданыңыз');
    }
  }

  static getInstance() {
    if (!BookingRepository.#instance) {
      BookingRepository.#creating = true;
      BookingRepository.#instance = new BookingRepository();
      BookingRepository.#creating = false;
    }
    return BookingRepository.#instance;
  }

  #read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('localStorage оқу қатесі', e);
      return fallback;
    }
  }
  #write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  getAll() {
    return this.#read(BookingRepository.KEYS.bookings, [])
      .filter((p) => TOUR_CATALOG.findById(p.tourId))
      .map((p) => new Booking(p));
  }
  findById(id) {
    return this.getAll().find((b) => b.id === id) || null;
  }
  save(booking) {
    const list = this.#read(BookingRepository.KEYS.bookings, []);
    const idx = list.findIndex((b) => b.id === booking.id);
    if (idx >= 0) list[idx] = booking.toJSON(); else list.push(booking.toJSON());
    this.#write(BookingRepository.KEYS.bookings, list);
  }
  remove(id) {
    const list = this.#read(BookingRepository.KEYS.bookings, []).filter((b) => b.id !== id);
    this.#write(BookingRepository.KEYS.bookings, list);
  }
  replaceAll(bookings) {
    this.#write(BookingRepository.KEYS.bookings, bookings.map((b) => b.toJSON()));
  }

  saveDraft(selection) { this.#write(BookingRepository.KEYS.draft, selection); }
  loadDraft() { return this.#read(BookingRepository.KEYS.draft, null); }
  clearDraft() { localStorage.removeItem(BookingRepository.KEYS.draft); }

  addNotification(entry) {
    const list = this.#read(BookingRepository.KEYS.outbox, []);
    list.push(entry);
    this.#write(BookingRepository.KEYS.outbox, list.slice(-30));
  }
  getNotifications() { return this.#read(BookingRepository.KEYS.outbox, []); }
}
