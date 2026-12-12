class Mediator {
  notify(sender, event, payload) { throw new Error('notify() іске асырылмаған'); }
}

class Colleague {
  setMediator(mediator) { this.mediator = mediator; return this; }
  emit(event, payload) { if (this.mediator) this.mediator.notify(this, event, payload); }
}

class BookingFormMediator extends Mediator {
  constructor(facade, form, subject) {
    super();
    this.facade = facade;
    this.form = form;
    this.subject = subject;
    this.history = new FormHistory();
    Object.values(form.fields).forEach((c) => c.setMediator(this));
    this.lastCommitted = null;
  }

  start() {
    this.renderCards();
    this.form.fields.tour.setOptions(this.facade.tours({}));
    this.applyRules();
    this.lastCommitted = this.form.getState();
    this.recalculate();
  }

  notify(sender, event, payload) {
    const f = this.form.fields;
    switch (event) {
      case 'filter':
        this.renderCards();
        break;
      case 'card-select':
        f.tour.setValue(payload);
        this.commit();
        this.applyRules();
        this.recalculate();
        break;
      case 'input':
        this.applyRules();
        this.recalculate();
        break;
      case 'change':
        this.commit();
        this.applyRules();
        this.recalculate();
        break;
      case 'undo':
        this.undo();
        break;
      case 'submit':
        this.submit();
        break;
      default:
        break;
    }
  }

  applyRules() {
    const f = this.form.fields;
    const travelers = Number(f.travelers.getValue());
    f.discount.setOptionEnabled('group', travelers >= 5);
    f.cards.highlight(f.tour.getValue());
    f.payment.showHint(f.payment.getValue() === 'office'
      ? 'Кеңседе төлеген жағдайда бронь 3 күн сақталады.' : '');
    this.form.undoButton.disabled = this.history.size === 0;
  }

  renderCards() {
    const f = this.form.fields;
    const iterator = this.facade.tours({ category: f.filter.getValue(), sort: f.filter.getSort() });
    f.cards.render(iterator);
    f.cards.highlight(f.tour.getValue());
  }

  recalculate() {
    const selection = this.form.getSelection();
    const check = this.facade.validateSelection(selection);
    const quote = check.ok ? this.facade.quote(selection) : null;
    this.subject.setQuote({ selection, quote, error: check.ok ? null : check });
  }

  commit() {
    const current = this.form.getState();
    if (JSON.stringify(current) !== JSON.stringify(this.lastCommitted)) {
      this.history.push(new FormMemento(this.lastCommitted));
      this.lastCommitted = current;
    }
    this.form.undoButton.disabled = this.history.size === 0;
  }

  undo() {
    const memento = this.history.pop();
    if (!memento) return;
    this.form.restore(memento);
    this.lastCommitted = this.form.getState();
    this.applyRules();
    this.recalculate();
  }

  submit() {
    const selection = this.form.getSelection();
    const check = this.facade.validateSelection(selection);
    if (!check.ok) {
      this.subject.setQuote({ selection, quote: null, error: check });
      return;
    }
    this.facade.saveDraft(selection);
    window.location.href = 'booking.html';
  }
}
