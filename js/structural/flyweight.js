class Country {
  constructor(code, name, flag, currency, language) {
    this.code = code;
    this.name = name;
    this.flag = flag;
    this.currency = currency;
    this.language = language;
    Object.freeze(this);
  }
}

const COUNTRY_DATA = {
  FR: ['Франция', '🇫🇷', 'EUR', 'француз тілі'],
  IT: ['Италия', '🇮🇹', 'EUR', 'итальян тілі'],
  TR: ['Түркия', '🇹🇷', 'TRY', 'түрік тілі'],
  VN: ['Вьетнам', '🇻🇳', 'VND', 'вьетнам тілі'],
  AE: ['БАӘ', '🇦🇪', 'AED', 'араб тілі'],
  KZ: ['Қазақстан', '🇰🇿', 'KZT', 'қазақ тілі']
};

class CountryFactory {
  static #pool = new Map();
  static #requests = 0;

  static get(code) {
    CountryFactory.#requests++;
    if (!CountryFactory.#pool.has(code)) {
      const data = COUNTRY_DATA[code];
      if (!data) throw new Error(`Белгісіз ел коды: ${code}`);
      CountryFactory.#pool.set(code, new Country(code, ...data));
    }
    return CountryFactory.#pool.get(code);
  }

  static stats() {
    return { requests: CountryFactory.#requests, objects: CountryFactory.#pool.size };
  }
}
