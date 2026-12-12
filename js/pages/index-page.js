class CategoryFilter extends Colleague {
  constructor(chipsEl, sortEl) {
    super();
    this.chipsEl = chipsEl;
    this.sortEl = sortEl;
    this.category = 'all';
    chipsEl.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-category]');
      if (!chip) return;
      this.category = chip.dataset.category;
      chipsEl.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
      this.emit('filter');
    });
    sortEl.addEventListener('change', () => this.emit('filter'));
  }
  getValue() { return this.category; }
  getSort() { return this.sortEl.value; }
}

class TourCards extends Colleague {
  constructor(el) {
    super();
    this.el = el;
    el.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-program]');
      if (toggle) {
        e.stopPropagation();
        const box = this.el.querySelector(`#program-${toggle.dataset.program}`);
        box.hidden = !box.hidden;
        toggle.textContent = box.hidden ? 'Бағдарламаны көрсету ▾' : 'Бағдарламаны жасыру ▴';
        return;
      }
      const card = e.target.closest('.card');
      if (card) this.emit('card-select', card.dataset.id);
    });
  }

  render(iterator) {
    const html = [];
    while (iterator.hasNext()) {
      const t = iterator.next();
      const e = Utils.escapeHtml;
      const image = t.img
        ? `<img src="${e(t.img)}" alt="${e(t.name)}" data-category="${t.category}" data-country="${e(t.country.name)}">`
        : `<div class="img-placeholder ${t.category}"><span>${e(t.country.name)}</span></div>`;
      html.push(`
        <div class="card" data-id="${e(t.id)}">
          ${image}
          <div class="card-body">
            <span class="badge ${t.category}">${e(t.categoryLabel)} · ${t.days} күн</span>
            <h3>${e(t.name)}</h3>
            <p>${e(t.desc)}</p>
            <p class="muted">${e(t.feature)}</p>
            <button type="button" class="link-btn" data-program="${e(t.id)}">Бағдарламаны көрсету ▾</button>
            <div class="program" id="program-${e(t.id)}" hidden>
              <ul style="padding-left:0;list-style:none;margin:0">${t.program.render()}</ul>
              <div class="muted">Барлығы: ${t.program.getActivityCount()} іс-шара, ${t.program.getHours()} сағ</div>
            </div>
            <div class="price">${Utils.money(t.price)} / адам</div>
          </div>
        </div>`);
    }
    this.el.innerHTML = html.join('') || '<p class="muted">Бұл санатта тур жоқ.</p>';
    this.el.querySelectorAll('img[data-country]').forEach((img) => {
      const fallback = () => {
        const ph = document.createElement('div');
        ph.className = 'img-placeholder ' + img.dataset.category;
        const label = document.createElement('span');
        label.textContent = img.dataset.country;
        ph.appendChild(label);
        img.replaceWith(ph);
      };
      if (img.complete && img.naturalWidth === 0) fallback();
      else img.addEventListener('error', fallback);
    });
  }

  highlight(tourId) {
    this.el.querySelectorAll('.card').forEach((c) => c.classList.toggle('selected', c.dataset.id === tourId));
  }
}

class SelectField extends Colleague {
  constructor(el) {
    super();
    this.el = el;
    el.addEventListener('change', () => this.emit('change'));
  }
  getValue() { return this.el.value; }
  setValue(v) { this.el.value = v; }
  fill(options) {
    this.el.innerHTML = options.map((o) => `<option value="${Utils.escapeHtml(o.value)}">${Utils.escapeHtml(o.label)}</option>`).join('');
  }
  setOptionEnabled(value, enabled) {
    const opt = [...this.el.options].find((o) => o.value === value);
    if (!opt) return;
    opt.disabled = !enabled;
    if (!enabled && this.el.value === value) this.el.value = this.el.options[0].value;
  }
}

class TourSelect extends SelectField {
  setOptions(iterator) {
    const options = [];
    while (iterator.hasNext()) {
      const t = iterator.next();
      options.push({ value: t.id, label: `${t.name} (${Utils.money(t.price)})` });
    }
    this.fill(options);
  }
}

class PackageSelect extends SelectField {
  constructor(el, infoEl) {
    super(el);
    this.infoEl = infoEl;
    this.fill(['economy', 'comfort', 'premium'].map((level) => {
      const p = PackageFactory.for(level).createPackage();
      const extra = p.surchargePerPerson ? ` (+${Utils.money(p.surchargePerPerson)} / адам)` : '';
      return { value: level, label: p.label + extra };
    }));
    el.addEventListener('change', () => this.showInfo());
    this.showInfo();
  }
  setValue(v) { super.setValue(v); this.showInfo(); }
  showInfo() {
    const p = PackageFactory.for(this.getValue()).createPackage();
    this.infoEl.textContent = p.items.map((i) => `${i.kind}: ${i.name}`).join(' · ');
  }
}

class InputField extends Colleague {
  constructor(el) {
    super();
    this.el = el;
    el.addEventListener('input', () => this.emit('input'));
    el.addEventListener('change', () => this.emit('change'));
  }
  getValue() { return this.el.value; }
  setValue(v) { this.el.value = v; }
}

class CheckboxGroup extends Colleague {
  constructor(el) {
    super();
    this.el = el;
    el.innerHTML = ServiceCatalog.keys().map((key) => {
      const s = ServiceCatalog.info(key);
      return `<label><input type="checkbox" value="${key}"> ${Utils.escapeHtml(s.title)} — ${Utils.money(s.price)}</label>`;
    }).join('');
    el.addEventListener('change', () => this.emit('change'));
  }
  getValue() { return [...this.el.querySelectorAll('input:checked')].map((i) => i.value); }
  setValue(keys) { this.el.querySelectorAll('input').forEach((i) => { i.checked = keys.includes(i.value); }); }
}

class PaymentGroup extends Colleague {
  constructor(el, hintEl) {
    super();
    this.el = el;
    this.hintEl = hintEl;
    el.innerHTML = ['card', 'wallet', 'office'].map((key, i) =>
      `<label><input type="radio" name="paymentMethod" value="${key}" ${i === 0 ? 'checked' : ''}> ${Utils.escapeHtml(PaymentMethods.get(key).label)}</label>`
    ).join('');
    el.addEventListener('change', () => this.emit('change'));
  }
  getValue() { return this.el.querySelector('input:checked').value; }
  setValue(v) { const r = this.el.querySelector(`input[value="${v}"]`); if (r) r.checked = true; }
  showHint(text) { this.hintEl.textContent = text; }
}

class BookingForm {
  constructor(fields, undoButton) {
    this.fields = fields;
    this.undoButton = undoButton;
  }

  getSelection() {
    const f = this.fields;
    return {
      tourId: f.tour.getValue(),
      packageLevel: f.packageLevel.getValue(),
      date: f.date.getValue(),
      travelers: f.travelers.getValue() === '' ? NaN : Number(f.travelers.getValue()),
      discountKey: f.discount.getValue(),
      services: f.services.getValue(),
      promoCode: f.promo.getValue().trim(),
      paymentMethod: f.payment.getValue()
    };
  }

  getState() {
    const s = this.getSelection();
    return { ...s, travelers: this.fields.travelers.getValue() };
  }

  setState(s) {
    const f = this.fields;
    if (s.tourId && TOUR_CATALOG.findById(s.tourId)) f.tour.setValue(s.tourId);
    f.packageLevel.setValue(s.packageLevel || 'economy');
    f.date.setValue(s.date || '');
    f.travelers.setValue(s.travelers ?? 1);
    f.discount.setValue(s.discountKey || 'none');
    f.services.setValue(s.services || []);
    f.promo.setValue(s.promoCode || '');
    f.payment.setValue(s.paymentMethod || 'card');
  }

  createMemento() { return new FormMemento(this.getState()); }
  restore(memento) { this.setState(memento.getState()); }
}

class SummaryPanel extends QuoteObserver {
  constructor(bodyEl, bookBtn) {
    super();
    this.bodyEl = bodyEl;
    this.bookBtn = bookBtn;
  }
  update({ quote, error }) {
    document.querySelectorAll('.field-error').forEach((el) => { el.textContent = ''; });
    document.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));

    if (error) {
      const fieldIds = { date: 'startDate', travelers: 'travelers', tour: 'destination' };
      const input = document.getElementById(fieldIds[error.field]);
      if (input) input.classList.add('invalid');
      const slot = document.querySelector(`[data-error-for="${error.field}"]`);
      if (slot) slot.textContent = error.message;
      this.bodyEl.innerHTML = `<div class="error-box">${Utils.escapeHtml(error.message)}</div>`;
      this.bookBtn.disabled = true;
      return;
    }

    const e = Utils.escapeHtml;
    const lines = quote.lines.map((l) =>
      `<div class="line"><span>${e(l.name)}</span><span class="${l.amount < 0 ? 'minus' : ''}">${Utils.money(l.amount)}</span></div>`
    ).join('');
    this.bodyEl.innerHTML = `
      <div class="line"><span>Пакет</span><span>${e(quote.packageLabel)}</span></div>
      <div class="line"><span>Төлем</span><span>${e(quote.paymentLabel)}</span></div>
      <hr>${lines}
      <div class="total">Жалпы бағасы: ${Utils.money(quote.total)}</div>`;
    this.bookBtn.disabled = false;
  }
}

class CurrencyPanel extends QuoteObserver {
  constructor(facade, selectEl, valueEl) {
    super();
    this.facade = facade;
    this.selectEl = selectEl;
    this.valueEl = valueEl;
    this.lastTotal = null;
    selectEl.addEventListener('change', () => this.render());
  }
  update({ quote }) {
    this.lastTotal = quote ? quote.total : null;
    this.render();
  }
  render() {
    if (this.lastTotal === null) { this.valueEl.textContent = '—'; return; }
    const cur = this.selectEl.value;
    const value = this.facade.convert(this.lastTotal, cur);
    this.valueEl.textContent = `≈ ${Math.round(value).toLocaleString('ru-RU')} ${cur}`;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const facade = new SmartTravelFacade();
  const $ = (id) => document.getElementById(id);

  const discount = new SelectField($('discountType'));
  discount.fill(DiscountStrategies.all().map((s) => ({ value: s.key, label: s.label })));

  const date = new InputField($('startDate'));
  const today = Utils.todayLocal();
  $('startDate').min = today;
  $('startDate').max = Utils.addMonths(today, 18);
  date.setValue(today);

  const fields = {
    filter: new CategoryFilter($('categoryChips'), $('sortSelect')),
    cards: new TourCards($('cards')),
    tour: new TourSelect($('destination')),
    packageLevel: new PackageSelect($('packageLevel'), $('packageInfo')),
    date,
    travelers: new InputField($('travelers')),
    discount,
    services: new CheckboxGroup($('services')),
    promo: new InputField($('promoCode')),
    payment: new PaymentGroup($('payment'), $('paymentHint'))
  };

  const form = new BookingForm(fields, $('undoBtn'));
  const subject = new QuoteSubject();
  subject.attach(new SummaryPanel($('summaryBody'), $('bookBtn')));
  subject.attach(new CurrencyPanel(facade, $('currency'), $('currencyValue')));

  const mediator = new BookingFormMediator(facade, form, subject);

  mediator.start();
  const draft = facade.loadDraft();
  if (draft) {
    form.setState({ ...draft, date: draft.date < today ? today : draft.date });
    mediator.lastCommitted = form.getState();
    mediator.applyRules();
    mediator.recalculate();
  }

  $('undoBtn').addEventListener('click', () => mediator.notify(null, 'undo'));
  $('bookBtn').addEventListener('click', () => mediator.notify(null, 'submit'));
});
