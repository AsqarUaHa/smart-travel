const I18n = (() => {
  const KEY = 'smartTravel.lang';
  const LETTER = 'A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі';
  const CYR = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/;

  const RULES = [
    [/Құттықтаймыз, (.+?)!/g, 'Congratulations, $1!'],
    [/Менеджер (.+?) нөміріне хабарласады\./g, 'A manager will contact you at $1.'],
    [/(\S+) броны бойынша (.+?) төлем қабылданды\./g, 'Payment of $2 received for booking $1.'],
    [/(\S+) броны болдырылмады\./g, 'Booking $1 has been cancelled.'],
    [/"([^"]+)" күйінде растау мүмкін емес/g, 'A booking in "$1" status cannot be confirmed'],
    [/"([^"]+)" күйінде төлеу мүмкін емес/g, 'A booking in "$1" status cannot be paid'],
    [/"([^"]+)" күйінде болдырмау мүмкін емес/g, 'A booking in "$1" status cannot be cancelled'],
    [/"([^"]+)" пакеті/g, '"$1" package'],
    [/(ST-[A-Z0-9-]+) төлемі/g, 'payment of $1'],
    [/(ST-[A-Z0-9-]+) болдырмау/g, 'cancellation of $1'],
    [/(ST-[A-Z0-9-]+) жою/g, 'deletion of $1'],
    [/(.+?) алды: /g, '$1 received: '],
    [/(\d+)-күн/g, 'Day $1'],
    [/(\d+)–(\d+) күндер/g, 'Days $1–$2'],
    [/(\d+)-жол/g, 'row $1'],
    [/(^|[^\d])1 адам/g, (m, p) => `${p}1 person`],
    [/(\d+) адам/g, '$1 people'],
    [/\/ ?адам/g, '/ person'],
    [/(\d+) күн(?![А-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІі])/g, '$1 days'],
    [/(\d+) сағ(?![А-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІі])/g, '$1 h'],
    [/(\d+) іс-шара/g, '$1 activities'],
    [/(\d+) топ(?![А-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІі])/g, '$1 groups'],
    [/(\d+) бронь(?![А-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІі])/g, '$1 bookings']
  ];

  const PHRASES = [
    ['Smart Travel — «Бағдарламалық қамтамасыз етуді жобалау паттерндері» курсының оқу жобасы.', 'Smart Travel is a student project for the Software Design Patterns course.'],
    ['Smart Travel — оқу жобасы.', 'Smart Travel is a student project.'],
    ['Төлемдер мен хабарламалар — демо.', 'Payments and notifications are simulated.'],
    ['Smart Travel — Саяхат агенттігі', 'Smart Travel — Travel agency'],
    ['Smart Travel — Брондауды растау және тарихы', 'Smart Travel — Booking and history'],
    ['Smart Travel — Жобадағы 6 паттерн', 'Smart Travel — 6 patterns in the project'],
    ['Әр паттерннің коды көрсетілген файлда. «Демо» батырмасы паттернді тікелей іске қосып, нәтижесін көрсетеді.', 'Each pattern lives in the file shown in the table. The Demo button runs the pattern and prints the result.'],
    ['UML және түсіндірме:', 'UML diagrams and the write-up are in'],
    ['папкасы.', '.'],
    ['Барлық 6 паттерннің демосын іске қосу', 'Run all 6 pattern demos'],
    ['Жобадағы GoF паттерндері (6)', 'GoF patterns in the project (6)'],
    ['Жобадағы рөлі', 'Role in the project'],
    ['Сәтті орындалды:', 'Passed:'],
    ['ҚАТЕ:', 'ERROR:'],

    ['Брондау және тарих', 'Booking and history'],
    ['Паттерндер', 'Patterns'],
    ['Турлар', 'Tours'],
    ['Тур таңдау беті', 'Open the tour selection page'],
    ['Тур таңдау', 'Choose a tour'],
    ['Барлығы', 'All'],
    ['Әдепкі рет', 'Default order'],
    ['Алдымен арзан', 'Cheapest first'],
    ['Алдымен қымбат', 'Most expensive first'],
    ['Саяхаттайтын елді/қаланы таңдаңыз:', 'Destination:'],
    ['Тур пакеті:', 'Package:'],
    ['Басталатын күні:', 'Start date:'],
    ['Саяхатшылар саны (1–10 адам):', 'Travelers (1–10):'],
    ['Жеңілдік:', 'Discount:'],
    ['Қосымша қызметтер:', 'Extra services:'],
    ['Промокод (бар болса енгізіңіз):', 'Promo code (if you have one):'],
    ['Мысалы: SMART2026 (-5000 ₸)', 'e.g. SMART2026 (-5000 ₸)'],
    ['Төлем әдісі:', 'Payment method:'],
    ['Басқа валютада:', 'In another currency:'],
    ['Шартты демо-бағам, нақты бағам емес.', 'Demo exchange rate, not a real one.'],
    ['Форманың алдыңғы күйін қайтару', 'Restore the previous form state'],
    ['↶ Қайтару', '↶ Undo'],
    ['Брондауды рәсімдеуге көшу', 'Continue to booking'],
    ['Бағдарламаны көрсету', 'Show programme'],
    ['Бағдарламаны жасыру', 'Hide programme'],
    ['Бұл санатта тур жоқ.', 'No tours in this category.'],
    ['Жалпы бағасы:', 'Total price:'],
    ['Кеңседе төлеген жағдайда бронь 3 күн сақталады.', 'If you pay at the office, the booking is held for 3 days.'],
    ['Есеп', 'Summary'],

    ['Брондауды рәсімдеу', 'Complete your booking'],
    ['Растайтын бронь жоқ.', 'There is no booking to confirm.'],
    ['арқылы турды таңдаңыз.', 'to choose a tour.'],
    ['Таңдауды түзету', 'Edit selection'],
    ['Таңдалған бағыт:', 'Destination:'],
    ['Сапар күні:', 'Travel date:'],
    ['Адам саны:', 'Travelers:'],
    ['Төлем түрі:', 'Payment method:'],
    ['Жалпы төлем', 'Total due'],
    ['ЖАЛПЫ ТӨЛЕМ', 'TOTAL DUE'],
    ['Аты-жөніңіз:', 'Full name:'],
    ['Мысалы: Арман Серіков', 'e.g. Arman Serikov'],
    ['Телефон нөміріңіз:', 'Phone number:'],
    ['Хабарламаны қайда жіберу керек:', 'Send notifications via:'],
    ['Артқа қайту', 'Back'],
    ['Брондауды растау', 'Confirm booking'],
    ['Броныңыз тіркелді.', 'Your booking has been registered.'],
    ['броныңыз расталды.', 'your booking is confirmed.'],
    ['Сапарыңыз сәтті болсын!', 'Have a great trip!'],
    ['Төлем қайтарылады.', 'The payment will be refunded.'],
    ['анықтама:', 'reference:'],
    ['Жаңа тур таңдау', 'Choose another tour'],
    ['Брондар тарихы', 'Booking history'],
    ['↶ Соңғы әрекетті болдырмау', '↶ Undo last action'],
    ['CSV экспорт', 'Export CSV'],
    ['Тарихты тазалау', 'Clear history'],
    ['Статистика (санаттар бойынша)', 'Statistics by category'],
    ['Хабарламалар журналы', 'Notification log'],
    ['Хабарламалар шын жіберілмейді — бұл демо-журнал.', 'Nothing is actually sent; this is a demo log.'],
    ['Хабарлама жоқ.', 'No notifications.'],
    ['Әзірге брондар жоқ.', 'No bookings yet.'],
    ['Болдырылмаған брондар есепке алынбайды.', 'Cancelled bookings are not counted.'],
    ['Чек .txt', 'Receipt .txt'],
    ['Чек №', 'Receipt No.'],
    ['ЧЕК №', 'RECEIPT No.'],
    ['Чек:', 'Receipt:'],
    ['Чек', 'Receipt'],
    ['Төлеу', 'Pay'],
    ['Болдырмау', 'Cancel'],
    ['Қайталау', 'Repeat'],
    ['Жою', 'Delete'],
    ['Аты-жөні:', 'Name:'],
    ['Тел:', 'Phone:'],
    ['Арна:', 'Channel:'],
    ['Қызметтер:', 'Services:'],
    ['Сомасы:', 'Amount:'],
    ['Нөмір:', 'No.:'],
    ['Санат', 'Category'],
    ['Брондар', 'Bookings'],
    ['Күйі:', 'Status:'],
    ['Күні:', 'Date:'],
    ['Клиент:', 'Customer:'],
    ['Пакет:', 'Package:'],
    ['Төлем:', 'Payment:'],
    ['Тур:', 'Tour:'],
    ['Бұл оқу жобасының демо-чегі.', 'This is a demo receipt from a student project.'],
    ['пакет:', 'package:'],
    ['Жоқ', 'None'],

    ['Турды таңдаңыз.', 'Choose a tour.'],
    ['Сапар күнін таңдаңыз.', 'Choose a travel date.'],
    ['Өткен күнді таңдауға болмайды.', 'The date cannot be in the past.'],
    ['Брондау тек 18 айға дейін алдын ала мүмкін.', 'Bookings can be made at most 18 months ahead.'],
    ['Саяхатшылар саны 1-ден 10-ға дейін бүтін сан болуы керек.', 'Travelers must be a whole number from 1 to 10.'],
    ['Аты-жөніңізді толтырыңыз.', 'Enter your full name.'],
    ['Телефон нөмірі +7 (7XX) XXX-XX-XX форматында болуы керек.', 'Phone number must look like +7 (7XX) XXX-XX-XX.'],
    ['Бронь толық емес:', 'Booking is incomplete:'],
    ['Тур деректері қате:', 'Invalid tour data:'],
    ['Белгісіз тур түрі:', 'Unknown tour type:'],
    ['Белгісіз ел коды:', 'Unknown country code:'],
    ['Бағам жоқ:', 'No rate for:'],
    ['BookingRepository.getInstance() қолданыңыз', 'Use BookingRepository.getInstance()'],
    ['localStorage оқу қатесі', 'localStorage read error'],
    ['іске асырылмаған', 'is not implemented'],

    ['Расталды (төлем күтілуде)', 'Confirmed (awaiting payment)'],
    ['Болдырылмады', 'Cancelled'],
    ['Расталды', 'Confirmed'],
    ['Төленді', 'Paid'],
    ['Жаңа', 'New'],

    ['Жеңілдік жоқ', 'No discount'],
    ['VIP клиент (-10%)', 'VIP customer (-10%)'],
    ['Маусымдық (-5%)', 'Seasonal (-5%)'],
    ['Топтық, 5+ адам (-12%)', 'Group, 5+ people (-12%)'],
    ['Жеңілдік', 'Discount'],
    ['Промокод', 'Promo code'],
    ['VIP трансфер (әуежайдан қарсы алу)', 'VIP transfer (airport pickup)'],
    ['Сақтандыру полисі', 'Travel insurance'],
    ['Экскурсия гиді', 'Tour guide'],
    ['Банк картасы (Kaspi / Halyk)', 'Bank card (Kaspi / Halyk)'],
    ['Келген кезде / Кеңседе төлеу', 'Pay on arrival / at the office'],
    ['Картадан төленді (демо)', 'Paid by card (demo)'],
    ['Әмиян арқылы төленді (демо)', 'Paid with a wallet (demo)'],
    ['Орын резервтелді, төлем кеңседе', 'Seat reserved, pay at the office'],

    ['Эконом-класс рейс + багаж', 'Economy flight + baggage'],
    ['Эконом-класс рейс', 'Economy flight'],
    ['Бизнес-класс рейс', 'Business class flight'],
    ['Барлығы қосылған (All inclusive)', 'All inclusive'],
    ['Таңғы және кешкі ас', 'Breakfast and dinner'],
    ['Таңғы ас', 'Breakfast'],
    ['қонақүй', 'hotel'],
    ['Қонақүй', 'Hotel'],
    ['Көлік', 'Transport'],
    ['Тамақтану', 'Meals'],
    ['Эконом', 'Economy'],
    ['Комфорт', 'Comfort'],
    ['Премиум', 'Premium'],
    ['Пакет', 'Package'],
    ['Төлем', 'Payment'],

    ['Тур бағдарламасы', 'Tour programme'],
    ['Жағажай', 'Beach'],
    ['Қалалық', 'City'],
    ['Экскурсиялық', 'Excursion'],
    ['Көрікті жерлер:', 'Sights:'],
    ['Теңіз:', 'Sea:'],
    ['Гид тілі:', 'Guide language:'],
    ['Ерекшелігі', 'Feature'],
    ['Телефон', 'Phone'],
    ['Клиент', 'Customer'],
    ['Күйі', 'Status'],
    ['Күні', 'Date'],
    ['Түрі', 'Type'],
    ['Адам', 'People'],
    ['Сома', 'Amount'],
    ['Тур', 'Tour'],
    ['Демо', 'Demo'],
    ['Паттерн', 'Pattern'],
    ['Файл', 'File'],

    ['Франция — Париж', 'France — Paris'],
    ['Италия — Рим', 'Italy — Rome'],
    ['Түркия — Анталия', 'Turkey — Antalya'],
    ['Вьетнам — Фукуок', 'Vietnam — Phu Quoc'],
    ['БАӘ — Дубай', 'UAE — Dubai'],
    ['Қазақстан — Бурабай', 'Kazakhstan — Burabay'],
    ['Қазақстан — Түркістан', 'Kazakhstan — Turkistan'],
    ['Эйфель мұнарасы, Лувр мұражайы', 'Eiffel Tower and the Louvre'],
    ['Колизей және Ватикан көрінісі', 'The Colosseum and the Vatican'],
    ['Жерорта теңізі, барлығы қосылған демалыс', 'Mediterranean all-inclusive holiday'],
    ['Тропиктік аралдар мен жағажайлар', 'Tropical islands and beaches'],
    ['Зәулім ғимараттар, шөл сафари, сауда', 'Skyscrapers, desert safari, shopping'],
    ['Көлдер, қарағайлы орман, Оқжетпес', 'Lakes, pine forest, Okzhetpes'],
    ['Қожа Ахмет Ясауи кесенесі, тарихи орындар', 'Khoja Ahmed Yasawi Mausoleum and historic sites'],
    ['Ұшу және қонақүйге орналасу', 'Flight and hotel check-in'],
    ['Ұшу және орналасу', 'Flight and check-in'],
    ['Сена жағалауымен серуен', 'Walk along the Seine'],
    ['Монмартр және Сакре-Кёр', 'Montmartre and Sacré-Cœur'],
    ['Еркін уақыт', 'Free time'],
    ['Колизей және Рим форумы', 'Colosseum and Roman Forum'],
    ['Ватикан мұражайлары', 'Vatican Museums'],
    ['Жағажай демалысы', 'Beach time'],
    ['Ескі қала Калеичи', 'Kaleiçi old town'],
    ['Үйге ұшу', 'Flight home'],
    ['Аралдарға қайықпен саяхат', 'Boat trip to the islands'],
    ['Дубай Молл және фонтандар', 'Dubai Mall and fountains'],
    ['Шөлдегі сафари', 'Desert safari'],
    ['Астанадан трансфер', 'Transfer from Astana'],
    ['Бурабай көлі жағалауы', 'Lake Burabay shore'],
    ['Оқжетпес және Жұмбақтас', 'Okzhetpes and Zhumbaktas'],
    ['Ұлттық парк музейі', 'National park museum'],
    ['Үлкен Шабақты көлі', 'Lake Bolshoye Chebachye'],
    ['Керуен-Сарай кешкі шоу', 'Karavan-Saray evening show'],
    ['Қожа Ахмет Ясауи кесенесі', 'Khoja Ahmed Yasawi Mausoleum'],
    ['Арыстан баб кесенесі', 'Arystan Bab Mausoleum'],
    ['Отырар қалашығы', 'Otrar settlement'],
    ['Эйфель мұнарасы', 'Eiffel Tower'],
    ['Лувр мұражайы', 'Louvre Museum'],
    ['Треви фонтаны', 'Trevi Fountain'],
    ['Жерорта теңізі', 'Mediterranean Sea'],
    ['Тайланд шығанағы', 'Gulf of Thailand'],
    ['Бурдж-Халифа', 'Burj Khalifa'],
    ['Дубай Молл', 'Dubai Mall'],
    ['Ескі Дубай', 'Old Dubai'],
    ['қазақ / орыс / ағылшын', 'Kazakh / Russian / English'],
    ['қазақ / орыс', 'Kazakh / Russian'],
    ['Монмартр', 'Montmartre'],
    ['Колизей', 'Colosseum'],
    ['Ватикан', 'Vatican'],
    ['Пантеон', 'Pantheon'],
    ['Лувр', 'Louvre'],
    ['Қайту', 'Return trip'],
    ['француз тілі', 'French'],
    ['итальян тілі', 'Italian'],
    ['түрік тілі', 'Turkish'],
    ['вьетнам тілі', 'Vietnamese'],
    ['араб тілі', 'Arabic'],
    ['қазақ тілі', 'Kazakh'],
    ['Франция', 'France'],
    ['Италия', 'Italy'],
    ['Түркия', 'Turkey'],
    ['Вьетнам', 'Vietnam'],
    ['БАӘ', 'UAE'],
    ['Қазақстан', 'Kazakhstan'],

    ['Порождающий', 'Creational'],
    ['Структурный', 'Structural'],
    ['Поведенческий', 'Behavioral'],
    ['Фабричный метод', ''],
    ['Абстрактная фабрика', ''],
    ['Строитель', ''],
    ['Прототип', ''],
    ['Одиночка', ''],
    ['Адаптер', ''],
    ['Мост', ''],
    ['Компоновщик', ''],
    ['Декоратор', ''],
    ['Фасад', ''],
    ['Приспособленец', ''],
    ['Заместитель', ''],
    ['Цепочка обязанностей', ''],
    ['Команда', ''],
    ['Итератор', ''],
    ['Посредник', ''],
    ['Снимок', ''],
    ['Наблюдатель', ''],
    ['Состояние', ''],
    ['Стратегия', ''],
    ['Шаблонный метод', ''],
    ['Посетитель', ''],
    ['Тур түрлерін (жағажай, қалалық, экскурсия) жасау', 'Creates tour types (beach, city, excursion)'],
    ['Үйлесімді пакет: қонақүй + көлік + тамақ (Эконом/Комфорт/Премиум)', 'Matching package: hotel + transport + meals (Economy/Comfort/Premium)'],
    ['Броньды қадам-қадаммен жинау (BookingBuilder + BookingDirector)', 'Builds a booking step by step (BookingBuilder + BookingDirector)'],
    ['Өткен броньды көшіру («Қайталау» батырмасы)', 'Copies a past booking (the Repeat button)'],
    ['BookingRepository — localStorage-қа жалғыз қол жеткізу нүктесі', 'BookingRepository is the only access point to localStorage'],
    ['Үйлесімсіз төлем API-ларын бір интерфейске келтіру', 'Brings incompatible payment APIs to one interface'],
    ['Хабарлама түрі × жіберу арнасы (SMS / WhatsApp / Telegram)', 'Notification type × delivery channel (SMS / WhatsApp / Telegram)'],
    ['Тур бағдарламасы: тур → күндер → іс-шаралар', 'Tour programme: tour → days → activities'],
    ['Қосымша қызметтер тур бағасын «орайды»', 'Extra services wrap the tour price'],
    ['SmartTravelFacade — беттер үшін бір қарапайым интерфейс', 'SmartTravelFacade gives pages one simple interface'],
    ['Ел деректері (ту, валюта, тіл) бір рет жасалып, ортақ қолданылады', 'Country data (flag, currency, language) is created once and shared'],
    ['Валюта бағамы сервисіне кэштейтін прокси', 'Caching proxy for the exchange-rate service'],
    ['Тексерістер тізбегі: тур → күн → адам саны → аты → телефон', 'Validation chain: tour → date → travelers → name → phone'],
    ['Тарихтағы әрекеттер (төлеу, болдырмау, жою, тазалау) + Undo', 'History actions (pay, cancel, delete, clear) + Undo'],
    ['Каталогты санат пен баға бойынша аралау', 'Walks the catalogue by category and price'],
    ['Басты беттегі форма элементтерін үйлестіру', 'Coordinates the form fields on the main page'],
    ['Форманың күйін сақтау және «↶ Қайтару»', 'Saves form state for ↶ Undo'],
    ['Баға өзгергенде қорытынды мен валюта панелін жаңарту', 'Updates the summary and currency panels when the price changes'],
    ['Бронь күйлері: Жаңа → Расталды → Төленді / Болдырылмады', 'Booking states: New → Confirmed → Paid / Cancelled'],
    ['Жеңілдік алгоритмдері (VIP, маусымдық, топтық)', 'Discount algorithms (VIP, seasonal, group)'],
    ['Чек: бірдей құрылым, HTML және .txt форматтары', 'Receipt: one structure, HTML and .txt formats'],
    ['Брондар бойынша статистика және CSV экспорт', 'Booking statistics and CSV export'],
    ['Құрылды:', 'Built:'],
    ['Толық емес бронь:', 'Incomplete booking:'],
    ['Терең көшірме: түпнұсқаның қызметтері өзгермеді', 'Deep copy: the original services did not change'],
    ['Түпнұсқа:', 'Original:'],
    ['Көшірме:', 'Copy:'],
    ['қызметтер:', 'services:'],
    ['қызметтер', 'services'],
    ['күйі', 'status'],
    ['қате:', 'error:'],
    ['База:', 'Base:'],
    ['барлығы:', 'total:'],
    ['facade.quote(...) бір шақыруы ішінде: пакет,', 'one facade.quote(...) call uses: package,'],
    ['facade.quote(...) бір шақыруы ішінде:', 'one facade.quote(...) call uses:'],
    ['промокод', 'promo code'],
    ['ЖАЛПЫ:', 'TOTAL:'],
    ['Сұраулар:', 'Requests:'],
    ['нақты Country объектілері:', 'actual Country objects:'],
    ['Бурабай мен Түркістан бір объектіні бөліседі', 'Burabay and Turkistan share one object'],
    ['10 рет конвертациялау: сервиске нақты сұраулар =', '10 conversions: real service requests ='],
    ['кэштен =', 'from cache ='],
    ['Дұрыс деректер', 'Valid data'],
    ['Адам саны -3', 'Travelers = -3'],
    ['Өткен күн', 'Past date'],
    ['Телефон қате', 'Bad phone'],
    ['Жағажай, алдымен арзан:', 'Beach, cheapest first:'],
    ['BookingFormMediator ережелері (басты бетте тексеріңіз):', 'BookingFormMediator rules (try them on the main page):'],
    ['карточканы басу → тур тізімінде таңдалады', 'clicking a card → the tour is selected in the list'],
    ['адам саны 5+ → «Топтық» жеңілдік қолжетімді болады', '5+ travelers → the Group discount becomes available'],
    ['«Кеңседе төлеу» → кеңес шығады', 'Pay at the office → a hint appears'],
    ['кез келген өзгеріс → снимок (Memento) + қайта есептеу (Observer)', 'any change → snapshot (Memento) + recalculation (Observer)'],
    ['Соңғы снимок:', 'Last snapshot:'],
    ['Снимок өзгермейді (инкапсуляция):', 'The snapshot cannot be changed (encapsulation):'],
    ['Қорытынды панелі', 'Summary panel'],
    ['Валюта панелі', 'Currency panel'],
    ['Қайта төлеу:', 'Paying again:'],
    ['→ жеңілдік', '→ discount'],
    ['Тест', 'Test']
  ].sort((a, b) => b[0].length - a[0].length);

  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  const COMPILED = PHRASES.map(([kk, en]) => [new RegExp(`(?<![${LETTER}])${escape(kk)}(?![${LETTER}])`, 'g'), en]);

  let lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'kk' ? 'kk' : 'en'; } catch (e) { lang = 'en'; }

  function applyPhrases(text) {
    let out = text;
    for (const [re, en] of COMPILED) {
      if (!CYR.test(out)) break;
      out = out.replace(re, en);
    }
    return out;
  }

  function translate(text) {
    if (lang !== 'en' || !text || !CYR.test(text)) return text;
    let out = applyPhrases(text);
    for (const [re, en] of RULES) out = out.replace(re, en);
    return applyPhrases(out);
  }

  function translateTree(root) {
    if (lang !== 'en' || !root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      const t = translate(root.nodeValue);
      if (t !== root.nodeValue) root.nodeValue = t;
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      if (n.parentElement && /^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) return;
      if (n.parentElement && n.parentElement.closest('input, textarea')) return;
      const t = translate(n.nodeValue);
      if (t !== n.nodeValue) n.nodeValue = t;
    });
    const els = root.querySelectorAll ? [root, ...root.querySelectorAll('[placeholder],[title],[alt]')] : [];
    els.forEach((el) => ['placeholder', 'title', 'alt'].forEach((a) => {
      if (!el.hasAttribute || !el.hasAttribute(a)) return;
      const v = el.getAttribute(a);
      const t = translate(v);
      if (t !== v) el.setAttribute(a, t);
    }));
  }

  function addSwitch() {
    const nav = document.querySelector('.topbar nav');
    if (!nav) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-switch';
    btn.textContent = lang === 'en' ? 'ҚАЗ' : 'EN';
    btn.title = lang === 'en' ? 'Қазақ тіліне ауысу' : 'Switch to English';
    btn.addEventListener('click', () => {
      try { localStorage.setItem(KEY, lang === 'en' ? 'kk' : 'en'); } catch (e) { return; }
      location.reload();
    });
    nav.appendChild(btn);
  }

  function start() {
    addSwitch();
    if (lang !== 'en') { document.documentElement.lang = 'kk'; return; }
    document.documentElement.lang = 'en';
    document.title = translate(document.title);
    translateTree(document.body);
    new MutationObserver((records) => {
      records.forEach((r) => {
        if (r.type === 'characterData') translateTree(r.target);
        else if (r.type === 'attributes') translateTree(r.target);
        else r.addedNodes.forEach((n) => translateTree(n));
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder', 'alt'] });
  }

  return {
    get lang() { return lang; },
    translate,
    translateText(text) { return lang === 'en' ? String(text).split('\n').map(translate).join('\n') : text; },
    start
  };
})();

I18n.start();
