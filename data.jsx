// data.jsx — mock content for the Кадр video platform prototype
// Exported to window at the bottom.

// Deterministic duotone thumbnail palettes (cool, cinematic, accent-adjacent)
const THUMB_PALETTES = [
  ['#1b2a4a', '#3f6bd6'],
  ['#241b3d', '#7c5cff'],
  ['#0e2f33', '#1fb6c9'],
  ['#2a1622', '#d65a8e'],
  ['#102a1e', '#2fb079'],
  ['#2d2410', '#e0a13a'],
  ['#1a2430', '#5b8fd6'],
  ['#2a1414', '#e0654a'],
  ['#141d2e', '#4f7cff'],
  ['#22182e', '#9a6bff'],
  ['#13262b', '#36c0b4'],
  ['#2b2030', '#c77bd6'],
];

function thumb(seed) {
  return THUMB_PALETTES[seed % THUMB_PALETTES.length];
}

const DEFAULT_CHANNEL = {
  name: 'Орбита Медиа',
  handle: 'orbita',
  verified: true,
  subscribers: 1284000,
  videosCount: 412,
  joined: '2019',
  avatar: null, // dataURL when user uploads; else generated
  avatarSeed: 5,
  banner: null,
  bannerStyle: 'aurora', // aurora | dusk | mono | sunset
  accent: '#2f6bff',
  background: 'cinematic', // cinematic | solid | mesh | grid
  sections: { shorts: true, recommended: true, friends: true },
  tagline: 'Кино, технологии и путешествия — новое видео каждую среду',
  description:
    'Привет! Мы — небольшая студия из трёх человек. Снимаем честные обзоры техники, готовим в дороге и показываем места, куда не возят туристов. Подпишись, чтобы не пропустить.',
  links: [
    { label: 'Сайт', url: 'orbita.media' },
    { label: 'Telegram', url: 't.me/orbita' },
    { label: 'Почта', url: 'hi@orbita.media' },
  ],
};

const VIDEOS = [
  { id: 'v1', title: 'Снял на этот «бюджетник» целый фильм — вот что вышло', cat: 'Техника', dur: '14:22', views: 842000, age: '2 дня назад', seed: 0 },
  { id: 'v2', title: 'Один день на острове без связи: эксперимент', cat: 'Путешествия', dur: '21:08', views: 1200000, age: '5 дней назад', seed: 2 },
  { id: 'v3', title: 'Готовлю ужин на костре за 600 рублей', cat: 'Еда', dur: '11:47', views: 503000, age: '1 неделю назад', seed: 4 },
  { id: 'v4', title: 'Почему все перешли на эту клавиатуру', cat: 'Техника', dur: '08:33', views: 318000, age: '1 неделю назад', seed: 6 },
  { id: 'v5', title: 'Ночной поезд через всю страну — стоит ли?', cat: 'Путешествия', dur: '17:55', views: 421000, age: '2 недели назад', seed: 1 },
  { id: 'v6', title: 'Тест 5 беспроводных наушников вслепую', cat: 'Техника', dur: '12:19', views: 276000, age: '2 недели назад', seed: 7 },
  { id: 'v7', title: 'Как я снимаю при свете одной лампы', cat: 'Уроки', dur: '09:41', views: 189000, age: '3 недели назад', seed: 9 },
  { id: 'v8', title: 'Завтрак, который изменил моё утро', cat: 'Еда', dur: '06:28', views: 654000, age: '3 недели назад', seed: 3 },
  { id: 'v9', title: 'Купил самый дешёвый билет — куда занесло', cat: 'Путешествия', dur: '19:02', views: 388000, age: '1 месяц назад', seed: 8 },
  { id: 'v10', title: 'Монтаж за 10 минут: мой реальный процесс', cat: 'Уроки', dur: '13:37', views: 142000, age: '1 месяц назад', seed: 10 },
  { id: 'v11', title: 'Прожил неделю в фургоне зимой', cat: 'Путешествия', dur: '22:44', views: 905000, age: '1 месяц назад', seed: 11 },
  { id: 'v12', title: 'Этот гаджет за 1000 рублей удивил', cat: 'Техника', dur: '07:51', views: 233000, age: '2 месяца назад', seed: 5 },
];

const SHORTS = [
  { id: 's1', title: 'Лайфхак для съёмки в дороге', views: 1900000, seed: 2 },
  { id: 's2', title: '60 секунд тишины в горах', views: 845000, seed: 4 },
  { id: 's3', title: 'Распаковка за 30 секунд', views: 1200000, seed: 6 },
  { id: 's4', title: 'Готовим эспрессо в палатке', views: 633000, seed: 8 },
  { id: 's5', title: 'Один кадр — одна история', views: 412000, seed: 10 },
  { id: 's6', title: 'Закат, который не отпускал', views: 2100000, seed: 11 },
  { id: 's7', title: 'Как держать камеру ровно', views: 388000, seed: 1 },
  { id: 's8', title: 'Самый странный завтрак в поезде', views: 510000, seed: 3 },
];

const FRIENDS = [
  { name: 'Дальний Свет', handle: 'farlight', subs: 540000, seed: 1 },
  { name: 'Кухня на Колёсах', handle: 'roadkitchen', subs: 320000, seed: 4 },
  { name: 'Тех-Полка', handle: 'techshelf', subs: 870000, seed: 6 },
  { name: 'Тихие Маршруты', handle: 'quietroutes', subs: 210000, seed: 8 },
  { name: 'Плёнка', handle: 'plenka', subs: 156000, seed: 11 },
  { name: 'Студия Шум', handle: 'noise', subs: 98000, seed: 9 },
];

const COMMENTS = [
  {
    id: 'c1', author: 'Михаил Дронов', handle: 'mdronov', seed: 1, time: '3 часа назад', likes: 342, pinned: true,
    text: 'Тот случай, когда обзор интереснее самого устройства. Спасибо за честность про автофокус — никто об этом не говорит.',
    replies: [
      { id: 'c1r1', author: 'Орбита Медиа', handle: 'orbita', seed: 5, time: '2 часа назад', likes: 88, text: 'Спасибо! Как раз об этом и хотели — без рекламной воды.', owner: true },
    ],
  },
  {
    id: 'c2', author: 'Алина К.', handle: 'alinak', seed: 4, time: '5 часов назад', likes: 121,
    text: 'Пересматриваю второй раз ради монтажа на 9:40. Как вы это делаете 😍', replies: [],
  },
  {
    id: 'c3', author: 'Сергей П.', handle: 'spavlov', seed: 6, time: '8 часов назад', likes: 64,
    text: 'А можно подробнее про свет в следующем ролике? Очень не хватает разбора по бюджетным лампам.', replies: [],
  },
  {
    id: 'c4', author: 'Vera', handle: 'vera_t', seed: 8, time: '11 часов назад', likes: 29,
    text: 'Подписалась на уведомления в Telegram — удобно, что не надо проверять вкладку каждый день.', replies: [],
  },
  {
    id: 'c5', author: 'Ник', handle: 'nikvideo', seed: 10, time: '1 день назад', likes: 17,
    text: 'Качество звука прям заметно подросло за последние ролики. Что поменяли?', replies: [],
  },
];

// Notification channel definitions for the Subscribe modal
const NOTIFY_CHANNELS = [
  { id: 'email', name: 'Email', color: '#8a93a6', glyph: 'mail', hint: 'Письмо при выходе видео' },
  { id: 'telegram', name: 'Telegram', color: '#229ED9', glyph: 'send', hint: 'Бот @kadr_notify_bot' },
  { id: 'whatsapp', name: 'WhatsApp', color: '#25D366', glyph: 'message-circle', hint: 'Сообщение от бота' },
  { id: 'line', name: 'LINE', color: '#06C755', glyph: 'message-square', hint: 'Official Account' },
  { id: 'discord', name: 'Discord', color: '#5865F2', glyph: 'discord', hint: 'DM от бота сервера' },
];

function formatCount(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1).replace('.', ',') + ' млн';
  if (n >= 1000) return Math.round(n / 1000) + ' тыс.';
  return String(n);
}

function videoById(id) {
  return VIDEOS.find((v) => v.id === id) || VIDEOS[0];
}

Object.assign(window, {
  THUMB_PALETTES, thumb, DEFAULT_CHANNEL, VIDEOS, SHORTS, FRIENDS, COMMENTS,
  NOTIFY_CHANNELS, formatCount, videoById,
});
