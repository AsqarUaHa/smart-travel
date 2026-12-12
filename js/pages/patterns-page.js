const PATTERN_DEMOS = [
  {
    name: 'Factory Method', ru: 'Фабричный метод', type: 'Порождающий',
    role: 'Тур түрлерін (жағажай, қалалық, экскурсия) жасау', file: 'js/creational/factory-method.js',
    demo() {
      return [...TOUR_CATALOG].map((t) => `${t.name} → ${t.constructor.name} (${TourCreator.for(t.category).constructor.name})`).join('\n');
    }
  },
  {
    name: 'Abstract Factory', ru: 'Абстрактная фабрика', type: 'Порождающий',
    role: 'Үйлесімді пакет: қонақүй + көлік + тамақ (Эконом/Комфорт/Премиум)', file: 'js/creational/abstract-factory.js',
    demo() {
      return ['economy', 'comfort', 'premium'].map((l) => {
        const p = PackageFactory.for(l).createPackage();
        return `${p.label}: ${p.items.map((i) => i.name).join(' + ')} (+${Utils.money(p.surchargePerPerson)}/адам)`;
      }).join('\n');
    }
  },
  {
    name: 'Builder', ru: 'Строитель', type: 'Порождающий',
    role: 'Броньды қадам-қадаммен жинау (BookingBuilder + BookingDirector)', file: 'js/creational/builder.js',
    demo() {
      const b = new BookingBuilder().forTour('rome').onDate(Utils.todayLocal()).withTravelers(2)
        .withPackage('comfort').addService('insurance').forCustomer('Тест', '+77000000000').build();
      let err = '';
      try { new BookingBuilder().forTour('rome').build(); } catch (e) { err = e.message; }
      return `Құрылды: ${b.tour.name}, ${b.travelers} адам, ${b.packageLevel}, қызметтер: ${b.services}\nТолық емес бронь: "${err}"`;
    }
  },
  {
    name: 'Prototype', ru: 'Прототип', type: 'Порождающий',
    role: 'Өткен броньды көшіру («Қайталау» батырмасы)', file: 'js/creational/prototype.js',
    demo() {
      const original = new Booking({ tourId: 'paris', date: '2027-01-10', travelers: 3, services: ['guide'], status: 'paid' });
      const copy = original.clone();
      copy.services.push('transfer');
      return `Түпнұсқа: ${original.id}, күйі ${original.status}, қызметтер [${original.services}]\n` +
        `Көшірме:  ${copy.id}, күйі ${copy.status}, қызметтер [${copy.services}]\n` +
        `Терең көшірме: түпнұсқаның қызметтері өзгермеді → ${original.services.length === 1}`;
    }
  },
  {
    name: 'Singleton', ru: 'Одиночка', type: 'Порождающий',
    role: 'BookingRepository — localStorage-қа жалғыз қол жеткізу нүктесі', file: 'js/creational/singleton.js',
    demo() {
      const same = BookingRepository.getInstance() === BookingRepository.getInstance();
      let err = '';
      try { new BookingRepository(); } catch (e) { err = e.message; }
      return `getInstance() === getInstance() → ${same}\nnew BookingRepository() → қате: "${err}"`;
    }
  },

  {
    name: 'Adapter', ru: 'Адаптер', type: 'Структурный',
    role: 'Үйлесімсіз төлем API-ларын бір интерфейске келтіру', file: 'js/structural/adapter.js',
    demo() {
      const fake = { id: 'ST-DEMO-0001' };
      return ['card', 'wallet', 'office'].map((k) => {
        const p = PaymentMethods.get(k);
        const r = p.pay(100000, fake);
        return `${p.constructor.name}: ${r.message}, ref=${r.reference}`;
      }).join('\n');
    }
  },
  {
    name: 'Bridge', ru: 'Мост', type: 'Структурный',
    role: 'Хабарлама түрі × жіберу арнасы (SMS / WhatsApp / Telegram)', file: 'js/structural/bridge.js',
    demo() {
      const b = new Booking({ tourId: 'antalya', date: '2027-06-01', travelers: 2, customer: { name: 'Әлия', phone: '+77001112233' },
        quote: { total: 700000 } });
      return ['sms', 'whatsapp', 'telegram'].map((c) => {
        const m = new BookingConfirmedNotification(Channels.get(c)).notify(b);
        return `[${m.channel}] ${m.text}`;
      }).join('\n');
    }
  },
  {
    name: 'Composite', ru: 'Компоновщик', type: 'Структурный',
    role: 'Тур бағдарламасы: тур → күндер → іс-шаралар', file: 'js/structural/composite.js',
    demo() {
      return [...TOUR_CATALOG].map((t) => `${t.name}: ${t.program.children.length} топ, ${t.program.getActivityCount()} іс-шара, ${t.program.getHours()} сағ`).join('\n');
    }
  },
  {
    name: 'Decorator', ru: 'Декоратор', type: 'Структурный',
    role: 'Қосымша қызметтер тур бағасын «орайды»', file: 'js/structural/decorator.js',
    demo() {
      const base = new BaseTourPrice(TOUR_CATALOG.findById('paris'), PackageFactory.for('economy').createPackage(), 1);
      const wrapped = ServiceCatalog.decorate(base, ['transfer', 'guide']);
      const chain = []; let c = wrapped;
      while (c) { chain.push(c.constructor.name); c = c.wrapped; }
      return `${chain.join(' → ')}\nБаза: ${Utils.money(base.getCost())}, барлығы: ${Utils.money(wrapped.getCost())}`;
    }
  },
  {
    name: 'Facade', ru: 'Фасад', type: 'Структурный',
    role: 'SmartTravelFacade — беттер үшін бір қарапайым интерфейс', file: 'js/structural/facade.js',
    demo() {
      const q = new SmartTravelFacade().quote({ tourId: 'rome', packageLevel: 'premium', travelers: 2, discountKey: 'vip',
        services: ['insurance'], promoCode: 'smart2026', paymentMethod: 'wallet', date: Utils.todayLocal() });
      return `facade.quote(...) бір шақыруы ішінде: пакет, Decorator, Strategy, промокод\n` +
        q.lines.map((l) => `  ${l.name}: ${Utils.money(l.amount)}`).join('\n') + `\n  ЖАЛПЫ: ${Utils.money(q.total)}`;
    }
  },
  {
    name: 'Flyweight', ru: 'Приспособленец', type: 'Структурный',
    role: 'Ел деректері (ту, валюта, тіл) бір рет жасалып, ортақ қолданылады', file: 'js/structural/flyweight.js',
    demo() {
      const a = CountryFactory.get('KZ'); const b = CountryFactory.get('KZ');
      const s = CountryFactory.stats();
      return `Сұраулар: ${s.requests}, нақты Country объектілері: ${s.objects}\nБурабай мен Түркістан бір объектіні бөліседі → ${TOUR_CATALOG.findById('burabay').country === TOUR_CATALOG.findById('turkistan').country}\nget('KZ') === get('KZ') → ${a === b}`;
    }
  },
  {
    name: 'Proxy', ru: 'Заместитель', type: 'Структурный',
    role: 'Валюта бағамы сервисіне кэштейтін прокси', file: 'js/structural/proxy.js',
    demo() {
      const proxy = new CachedRateProxy(new DemoRateService());
      for (let i = 0; i < 5; i++) { proxy.convert(500000, 'USD'); proxy.convert(500000, 'EUR'); }
      const s = proxy.stats();
      return `10 рет конвертациялау: сервиске нақты сұраулар = ${s.serviceCalls}, кэштен = ${s.cacheHits}`;
    }
  },

  {
    name: 'Chain of Responsibility', ru: 'Цепочка обязанностей', type: 'Поведенческий',
    role: 'Тексерістер тізбегі: тур → күн → адам саны → аты → телефон', file: 'js/behavioral/chain.js',
    demo() {
      const ok = { tourId: 'paris', date: Utils.todayLocal(), travelers: 2, name: 'Арман', phone: '+7 700 123 45 67' };
      const cases = [
        ['Дұрыс деректер', ok],
        ['Адам саны -3', { ...ok, travelers: -3 }],
        ['Өткен күн', { ...ok, date: '2020-01-01' }],
        ['Телефон қате', { ...ok, phone: '123' }]
      ];
      return cases.map(([t, r]) => { const res = ValidationChains.booking().handle(r); return `${t}: ${res.ok ? 'OK' : res.message}`; }).join('\n');
    }
  },
  {
    name: 'Command', ru: 'Команда', type: 'Поведенческий',
    role: 'Тарихтағы әрекеттер (төлеу, болдырмау, жою, тазалау) + Undo', file: 'js/behavioral/command.js',
    demo() {
      const log = [];
      const store = new Map();
      const fakeFacade = {
        repository: { findById: (id) => new Booking(store.get(id)), save: (b) => store.set(b.id, b.toJSON()) },
        cancelBooking: (id) => { const b = new Booking(store.get(id)); b.cancel(); store.set(id, b.toJSON()); }
      };
      const b = new Booking({ tourId: 'rome', date: '2027-01-01', travelers: 1, status: 'confirmed' });
      store.set(b.id, b.toJSON());
      const inv = new CommandInvoker();
      inv.run(new CancelBookingCommand(fakeFacade, b.id));
      log.push(`execute → ${store.get(b.id).status}`);
      inv.undo();
      log.push(`undo    → ${store.get(b.id).status}`);
      return log.join('\n');
    }
  },
  {
    name: 'Iterator', ru: 'Итератор', type: 'Поведенческий',
    role: 'Каталогты санат пен баға бойынша аралау', file: 'js/behavioral/iterator.js',
    demo() {
      const it = TOUR_CATALOG.createIterator({ category: 'beach', sort: 'price-asc' });
      const out = [];
      while (it.hasNext()) { const t = it.next(); out.push(`${t.name} — ${Utils.money(t.price)}`); }
      return 'Жағажай, алдымен арзан:\n' + out.join('\n');
    }
  },
  {
    name: 'Mediator', ru: 'Посредник', type: 'Поведенческий',
    role: 'Басты беттегі форма элементтерін үйлестіру', file: 'js/behavioral/mediator.js',
    demo() {
      return 'BookingFormMediator ережелері (басты бетте тексеріңіз):\n' +
        '• карточканы басу → тур тізімінде таңдалады\n' +
        '• адам саны 5+ → «Топтық» жеңілдік қолжетімді болады\n' +
        '• «Кеңседе төлеу» → кеңес шығады\n' +
        '• кез келген өзгеріс → снимок (Memento) + қайта есептеу (Observer)';
    }
  },
  {
    name: 'Memento', ru: 'Снимок', type: 'Поведенческий',
    role: 'Форманың күйін сақтау және «↶ Қайтару»', file: 'js/behavioral/memento.js',
    demo() {
      const history = new FormHistory();
      history.push(new FormMemento({ tourId: 'paris', travelers: 1 }));
      history.push(new FormMemento({ tourId: 'rome', travelers: 4 }));
      const last = history.pop().getState();
      const mutated = history.pop();
      const st = mutated.getState(); st.travelers = 99;
      return `Соңғы снимок: ${JSON.stringify(last)}\nСнимок өзгермейді (инкапсуляция): ${JSON.stringify(mutated.getState())}`;
    }
  },
  {
    name: 'Observer', ru: 'Наблюдатель', type: 'Поведенческий',
    role: 'Баға өзгергенде қорытынды мен валюта панелін жаңарту', file: 'js/behavioral/observer.js',
    demo() {
      const subject = new QuoteSubject();
      const log = [];
      class LogObserver extends QuoteObserver { constructor(n) { super(); this.n = n; } update(d) { log.push(`${this.n} алды: ${d.total}`); } }
      const a = new LogObserver('Қорытынды панелі'); const b = new LogObserver('Валюта панелі');
      subject.attach(a).attach(b);
      subject.setQuote({ total: 450000 });
      subject.detach(b);
      subject.setQuote({ total: 900000 });
      return log.join('\n');
    }
  },
  {
    name: 'State', ru: 'Состояние', type: 'Поведенческий',
    role: 'Бронь күйлері: Жаңа → Расталды → Төленді / Болдырылмады', file: 'js/behavioral/state.js',
    demo() {
      const b = new Booking({ tourId: 'dubai', date: '2027-02-02', travelers: 1 });
      const log = [b.state.label];
      b.confirm(); log.push(b.state.label);
      b.pay(); log.push(b.state.label);
      b.cancel(); log.push(b.state.label);
      let err = '';
      try { b.pay(); } catch (e) { err = e.message; }
      return log.join(' → ') + `\nҚайта төлеу: "${err}"`;
    }
  },
  {
    name: 'Strategy', ru: 'Стратегия', type: 'Поведенческий',
    role: 'Жеңілдік алгоритмдері (VIP, маусымдық, топтық)', file: 'js/behavioral/strategy.js',
    demo() {
      const calc = new PriceCalculator();
      return DiscountStrategies.all().map((s) =>
        `${s.label}: 1 000 000 ₸ → жеңілдік ${Utils.money(calc.setStrategy(s).discountFor(1000000, { travelers: 6 }))} (6 адам)`
      ).join('\n');
    }
  },
  {
    name: 'Template Method', ru: 'Шаблонный метод', type: 'Поведенческий',
    role: 'Чек: бірдей құрылым, HTML және .txt форматтары', file: 'js/behavioral/template-method.js',
    demo() {
      const facade = new SmartTravelFacade();
      const sel = { tourId: 'burabay', packageLevel: 'economy', travelers: 2, discountKey: 'none', services: ['guide'], promoCode: '', paymentMethod: 'office', date: Utils.todayLocal() };
      const b = new Booking({ ...sel, customer: { name: 'Демо', phone: '+77000000000' }, quote: facade.quote(sel) });
      return new TextReceipt().generate(b);
    }
  },
  {
    name: 'Visitor', ru: 'Посетитель', type: 'Поведенческий',
    role: 'Брондар бойынша статистика және CSV экспорт', file: 'js/behavioral/visitor.js',
    demo() {
      const facade = new SmartTravelFacade();
      const mk = (tourId, travelers, status) => {
        const sel = { tourId, packageLevel: 'economy', travelers, discountKey: 'none', services: [], promoCode: '', paymentMethod: 'card', date: Utils.todayLocal() };
        return new Booking({ ...sel, status, customer: { name: 'Демо', phone: '+77000000000' }, quote: facade.quote(sel) });
      };
      const bookings = [mk('antalya', 2, 'paid'), mk('paris', 1, 'confirmed'), mk('burabay', 4, 'paid'), mk('rome', 3, 'cancelled')];
      const v = new StatisticsVisitor();
      bookings.forEach((b) => b.tour.accept(v, b));
      const csv = new CsvExportVisitor();
      bookings.forEach((b) => b.tour.accept(csv, b));
      return v.result().map((r) => `${r.label}: ${r.count} бронь, ${Utils.money(r.revenue)}`).join('\n') +
        '\n\nCSV (1-жол): ' + csv.result().split('\r\n')[1];
    }
  }
];

const FEATURED_PATTERNS = ['Singleton', 'Builder', 'Facade', 'Decorator', 'Strategy', 'Observer'];
const SHOWN_DEMOS = PATTERN_DEMOS.filter((p) => FEATURED_PATTERNS.includes(p.name));

window.addEventListener('DOMContentLoaded', () => {
  const tbody = document.querySelector('#patternTable tbody');
  const e = Utils.escapeHtml;
  tbody.innerHTML = SHOWN_DEMOS.map((p, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><b>${e(p.name)}</b><br><span class="muted">${e(p.ru)}</span></td>
      <td>${e(p.type)}</td>
      <td>${e(p.role)}</td>
      <td><code>${e(p.file)}</code></td>
      <td><button type="button" class="small-btn" data-demo="${i}">Демо</button>
          <div class="demo-out" id="demo-${i}" hidden></div></td>
    </tr>`).join('');

  function run(i) {
    const out = document.getElementById(`demo-${i}`);
    out.hidden = false;
    try {
      out.textContent = SHOWN_DEMOS[i].demo();
      out.style.borderColor = '#9fbfa3';
      return true;
    } catch (err) {
      out.textContent = 'ҚАТЕ: ' + err.message;
      out.style.borderColor = '#a63a2e';
      return false;
    }
  }

  tbody.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-demo]');
    if (btn) run(Number(btn.dataset.demo));
  });

  document.getElementById('runAll').addEventListener('click', () => {
    const ok = SHOWN_DEMOS.map((_, i) => run(i)).filter(Boolean).length;
    document.getElementById('summaryLine').textContent = `Сәтті орындалды: ${ok} / ${SHOWN_DEMOS.length}`;
  });
});
