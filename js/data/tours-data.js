const TOURS_DATA = [
  {
    id: 'paris', category: 'city', country: 'FR', name: 'Франция — Париж',
    desc: 'Эйфель мұнарасы, Лувр мұражайы', price: 450000, days: 6,
    img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
    landmarks: ['Эйфель мұнарасы', 'Лувр', 'Монмартр'],
    program: [
      { day: '1-күн', items: [['Ұшу және қонақүйге орналасу', 8], ['Сена жағалауымен серуен', 2]] },
      { day: '2-күн', items: [['Эйфель мұнарасы', 3], ['Лувр мұражайы', 4]] },
      { day: '3-күн', items: [['Монмартр және Сакре-Кёр', 4], ['Еркін уақыт', 4]] }
    ]
  },
  {
    id: 'rome', category: 'city', country: 'IT', name: 'Италия — Рим',
    desc: 'Колизей және Ватикан көрінісі', price: 420000, days: 6,
    img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400',
    landmarks: ['Колизей', 'Ватикан', 'Треви фонтаны'],
    program: [
      { day: '1-күн', items: [['Ұшу және орналасу', 8], ['Треви фонтаны', 1]] },
      { day: '2-күн', items: [['Колизей және Рим форумы', 4], ['Пантеон', 2]] },
      { day: '3-күн', items: [['Ватикан мұражайлары', 5]] }
    ]
  },
  {
    id: 'antalya', category: 'beach', country: 'TR', name: 'Түркия — Анталия',
    desc: 'Жерорта теңізі, барлығы қосылған демалыс', price: 350000, days: 7,
    img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400',
    sea: 'Жерорта теңізі',
    program: [
      { day: '1-күн', items: [['Ұшу және орналасу', 7]] },
      { day: '2–6 күндер', items: [['Жағажай демалысы', 30], ['Ескі қала Калеичи', 3]] },
      { day: '7-күн', items: [['Үйге ұшу', 7]] }
    ]
  },
  {
    id: 'phuquoc', category: 'beach', country: 'VN', name: 'Вьетнам — Фукуок',
    desc: 'Тропиктік аралдар мен жағажайлар', price: 380000, days: 9,
    img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
    sea: 'Тайланд шығанағы',
    program: [
      { day: '1-күн', items: [['Ұшу және орналасу', 12]] },
      { day: '2–8 күндер', items: [['Жағажай демалысы', 40], ['Аралдарға қайықпен саяхат', 6]] },
      { day: '9-күн', items: [['Үйге ұшу', 12]] }
    ]
  },
  {
    id: 'dubai', category: 'city', country: 'AE', name: 'БАӘ — Дубай',
    desc: 'Зәулім ғимараттар, шөл сафари, сауда', price: 520000, days: 6,
    landmarks: ['Бурдж-Халифа', 'Дубай Молл', 'Ескі Дубай'],
    program: [
      { day: '1-күн', items: [['Ұшу және орналасу', 5]] },
      { day: '2-күн', items: [['Бурдж-Халифа', 2], ['Дубай Молл және фонтандар', 4]] },
      { day: '3-күн', items: [['Шөлдегі сафари', 6]] }
    ]
  },
  {
    id: 'burabay', category: 'excursion', country: 'KZ', name: 'Қазақстан — Бурабай',
    desc: 'Көлдер, қарағайлы орман, Оқжетпес', price: 120000, days: 3,
    guideLanguage: 'қазақ / орыс',
    program: [
      { day: '1-күн', items: [['Астанадан трансфер', 3], ['Бурабай көлі жағалауы', 3]] },
      { day: '2-күн', items: [['Оқжетпес және Жұмбақтас', 4], ['Ұлттық парк музейі', 2]] },
      { day: '3-күн', items: [['Үлкен Шабақты көлі', 3], ['Қайту', 3]] }
    ]
  },
  {
    id: 'turkistan', category: 'excursion', country: 'KZ', name: 'Қазақстан — Түркістан',
    desc: 'Қожа Ахмет Ясауи кесенесі, тарихи орындар', price: 150000, days: 4,
    guideLanguage: 'қазақ / орыс / ағылшын',
    program: [
      { day: '1-күн', items: [['Ұшу және орналасу', 4], ['Керуен-Сарай кешкі шоу', 2]] },
      { day: '2-күн', items: [['Қожа Ахмет Ясауи кесенесі', 3], ['Арыстан баб кесенесі', 3]] },
      { day: '3-күн', items: [['Отырар қалашығы', 5]] }
    ]
  }
];

const TOUR_CATALOG = new TourCollection();
TOURS_DATA.forEach((data) => TOUR_CATALOG.add(TourCreator.for(data.category).register(data)));
