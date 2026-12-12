window.addEventListener('DOMContentLoaded', () => {
  const facade = new SmartTravelFacade();
  const invoker = new CommandInvoker();
  const $ = (id) => document.getElementById(id);
  const e = Utils.escapeHtml;

  const draft = facade.loadDraft();

  function renderDraft() {
    if (!draft) {
      $('draftSummary').innerHTML = '<p>Растайтын бронь жоқ. <a href="index.html">Тур таңдау беті</a> арқылы турды таңдаңыз.</p>';
      $('customerForm').hidden = true;
      return;
    }
    const check = facade.validateSelection(draft);
    if (!check.ok) {
      $('draftSummary').innerHTML = `<div class="error-box">${e(check.message)}</div><p><a href="index.html">Таңдауды түзету</a></p>`;
      $('customerForm').hidden = true;
      return;
    }
    const q = facade.quote(draft);
    const tour = facade.findTour(draft.tourId);
    const lines = q.lines.map((l) =>
      `<div class="line"><span>${e(l.name)}</span><span class="${l.amount < 0 ? 'minus' : ''}">${Utils.money(l.amount)}</span></div>`).join('');
    $('draftSummary').innerHTML = `
      <p><b>Таңдалған бағыт:</b> ${e(q.tourName)}</p>
      <p><b>Сапар күні:</b> ${e(draft.date)} · <b>Адам саны:</b> ${q.travelers}</p>
      <p><b>Пакет:</b> ${e(q.packageLabel)} <span class="muted">(${q.packageItems.map(e).join(' · ')})</span></p>
      <p><b>Төлем түрі:</b> ${e(q.paymentLabel)}</p>
      <hr>${lines}
      <div class="total">Жалпы төлем: ${Utils.money(q.total)}</div>`;
  }

  function showFieldError(err) {
    document.querySelectorAll('.field-error').forEach((el) => { el.textContent = ''; });
    document.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
    if (!err) return;
    const ids = { name: 'fullName', phone: 'phone' };
    if (ids[err.field]) {
      $(ids[err.field]).classList.add('invalid');
      document.querySelector(`[data-error-for="${err.field}"]`).textContent = err.message;
    } else {
      $('result').innerHTML = `<div class="error-box">${e(err.message)} <a href="index.html">Таңдауды түзету</a></div>`;
    }
  }

  $('backBtn').addEventListener('click', () => { window.location.href = 'index.html'; });

  $('confirmBtn').addEventListener('click', () => {
    const res = facade.confirmBooking(
      draft,
      { name: $('fullName').value.trim(), phone: $('phone').value.trim() },
      $('channel').value
    );
    if (!res.ok) { showFieldError(res.error); return; }
    showFieldError(null);

    const b = res.booking;
    $('checkout').hidden = true;
    $('result').innerHTML = `
      <div class="success-box">
        <b>Құттықтаймыз, ${e(b.customer.name)}!</b> Броныңыз тіркелді.
        Күйі: <span class="status ${b.status}">${e(b.state.label)}</span><br>
        ${e(res.payment.message)} · анықтама: <code>${e(res.payment.reference)}</code><br>
        Менеджер ${e(b.customer.phone)} нөміріне хабарласады.
        ${facade.receiptHtml(b)}
        <p><a href="index.html">← Жаңа тур таңдау</a></p>
      </div>`;
    renderAll();
  });

  function renderHistory() {
    const list = facade.history().reverse();
    if (!list.length) {
      $('historyList').innerHTML = '<p class="muted">Әзірге брондар жоқ.</p>';
      return;
    }
    $('historyList').innerHTML = list.map((b, i) => {
      const t = b.tour;
      const s = b.state;
      const actions = [
        `<button class="small-btn secondary" data-action="receipt" data-id="${e(b.id)}">Чек</button>`,
        `<button class="small-btn secondary" data-action="txt" data-id="${e(b.id)}">Чек .txt</button>`,
        s.canPay ? `<button class="small-btn success" data-action="pay" data-id="${e(b.id)}">Төлеу</button>` : '',
        s.canCancel ? `<button class="small-btn danger" data-action="cancel" data-id="${e(b.id)}">Болдырмау</button>` : '',
        `<button class="small-btn" data-action="repeat" data-id="${e(b.id)}">Қайталау</button>`,
        `<button class="small-btn secondary" data-action="delete" data-id="${e(b.id)}">Жою</button>`
      ].join('');
      return `
        <div class="history-item">
          <p><b>${list.length - i}. ${e(t.name)}</b> (${e(b.date)}, ${b.travelers} адам)
             <span class="status ${s.name}">${e(s.label)}</span></p>
          <p><b>Аты-жөні:</b> ${e(b.customer.name)} | <b>Тел:</b> ${e(b.customer.phone)} | <b>Арна:</b> ${e(Channels.get(b.channel).name)}</p>
          <p><b>Пакет:</b> ${e(PackageFactory.for(b.packageLevel).createPackage().label)} | <b>Қызметтер:</b> ${e(b.quote.services.join(', ') || 'Жоқ')} | <b>Төлем:</b> ${e(PaymentMethods.get(b.paymentMethod).label)}</p>
          <p><b>Сомасы:</b> <span class="sum">${Utils.money(b.total)}</span>
             <span class="muted">[${e(b.id)} · ${e(b.createdAt)}]</span></p>
          ${actions}
          <div id="receipt-${e(b.id)}" hidden></div>
        </div>`;
    }).join('');
  }

  function renderStats() {
    const rows = facade.statistics();
    const total = rows.reduce((s, r) => s + r.revenue, 0);
    $('stats').innerHTML = `
      <table>
        <tr><th>Санат</th><th>Брондар</th><th>Адам</th><th>Сома</th></tr>
        ${rows.map((r) => `<tr><td>${e(r.label)}</td><td>${r.count}</td><td>${r.people}</td><td>${Utils.money(r.revenue)}</td></tr>`).join('')}
        <tr><th>Барлығы</th><th>${rows.reduce((s, r) => s + r.count, 0)}</th><th>${rows.reduce((s, r) => s + r.people, 0)}</th><th>${Utils.money(total)}</th></tr>
      </table>
      <p class="muted" style="font-size:12px">Болдырылмаған брондар есепке алынбайды.</p>`;
  }

  function renderOutbox() {
    const items = facade.notifications().slice().reverse();
    $('outbox').innerHTML = items.length
      ? items.map((m) => `<li><b>[${e(m.channel)}] → ${e(m.to)}</b> <span class="muted">${e(m.time)}</span><br>${e(m.text)}</li>`).join('')
      : '<li class="muted">Хабарлама жоқ.</li>';
  }

  function renderUndo() {
    $('undoBtn').disabled = !invoker.canUndo;
    $('undoBtn').title = invoker.canUndo ? `Болдырмау: ${invoker.lastLabel}` : '';
  }

  function renderAll() {
    renderHistory();
    renderStats();
    renderOutbox();
    renderUndo();
  }

  function runCommand(command) {
    try {
      invoker.run(command);
    } catch (err) {
      $('result').innerHTML = `<div class="error-box">${e(err.message)}</div>`;
    }
    renderAll();
  }

  $('historyList').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    switch (btn.dataset.action) {
      case 'receipt': {
        const box = $(`receipt-${id}`);
        box.innerHTML = facade.receiptHtml(facade.repository.findById(id));
        box.hidden = !box.hidden;
        break;
      }
      case 'txt':
        Utils.download(`chek-${id}.txt`, facade.receiptText(facade.repository.findById(id)));
        break;
      case 'pay': runCommand(new PayBookingCommand(facade, id)); break;
      case 'cancel': runCommand(new CancelBookingCommand(facade, id)); break;
      case 'delete': runCommand(new DeleteBookingCommand(facade, id)); break;
      case 'repeat':
        facade.repeatBooking(id);
        window.location.href = 'index.html';
        break;
      default: break;
    }
  });

  $('undoBtn').addEventListener('click', () => { invoker.undo(); renderAll(); });
  $('clearBtn').addEventListener('click', () => runCommand(new ClearHistoryCommand(facade)));
  $('csvBtn').addEventListener('click', () => Utils.download('smart-travel-bookings.csv', facade.exportCsv(), 'text/csv'));

  renderDraft();
  renderAll();
});
