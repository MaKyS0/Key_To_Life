// Medals and awards of the Kostanay lyceum, each from a newspaper or the Ministry of Education (checked December 2026).
// Kostanay has one lyceum of the network, the one for boys (bil.edu.kz), so "the Bilim-innovation lyceum of
// Kostanay region" in these articles is this one. The list is not complete: only what was published with names.

export type Result = 'gold' | 'silver' | 'bronze' | 'mention';

export type Source = { name: string; date: string; href: string };

export type Medal = {
  year: number;
  event: string;
  place?: string;
  result: Result;
  grade?: number;
  detail?: string;
  source: Source;
};

export type Student = { name: string; subject?: string; medals: Medal[] };

export type NationalPlace = { name: string; grade?: number; subject: string; result: Result };

export type NationalRound = { year: number; title: string; note?: string; places: NationalPlace[]; source: Source };

export type Teacher = { name: string; subject: string; award: string; detail: string; source: Source };

export type Quote = { text: string; who: string; role: string; source: Source };

const S = {
  kazpravdaImo2024: {
    name: '«Казахстанская правда»',
    date: '2024-07-30',
    href: 'https://kazpravda.kz/n/dvazhdy-prizerom-prestizhnoy-mirovoy-olimpiady-po-matematike-stal-shkolnik-iz-kostanaya/',
  },
  kazpravdaGraduate: {
    name: '«Казахстанская правда»',
    date: '2024-05-25',
    href: 'https://kazpravda.kz/n/vypusknik-shkoly-iz-kostanayskoy-oblasti-prizer-desyatkov-matematicheskih-olimpiad',
  },
  agroBmo2024: {
    name: '«Костанай-Агро»',
    date: '2024-05-02',
    href: 'https://qagro.kz/2024/05/02/zhan-dautov-iz-kostanajskogo-litseya-internata-bilim-innovatsiya-poluchil-zolotuyu-medal-na-balkanskoj-matematicheskoj-olimpiade/',
  },
  forbesImo2023: { name: 'Forbes.kz', date: '2023-07-13', href: 'https://forbes.kz/news/newsid_305051' },
  kstnewsApmo2022: { name: '«Костанайские новости»', date: '2022-03-18', href: 'https://kstnews.kz/72984-2/' },
  ministryEupho2026: {
    name: 'Министерство просвещения',
    date: '2026-06-17',
    href: 'https://www.gov.kz/memleket/entities/edu/press/news/details/1242336?lang=ru',
  },
  nashKostanay2026: {
    name: '«Наш Костанай»',
    date: '2026-08-18',
    href: 'https://top-news.kz/uchashhiesya-kostanajskoj-oblasti-zavoevali-dvadczat-tri-medali-na-mezhdunarodnyh-i-nauchnyh-olimpiadah/',
  },
  agroBpo2021: { name: '«Костанай-Агро»', date: '2021-10-06', href: 'https://qagro.kz/2021/10/06/novaya-pobeda/' },
  kstnewsRepublic2026: {
    name: '«Костанайские новости»',
    date: '2026-03-26',
    href: 'https://kstnews.kz/blestyashhe-vystupili-v-astane-na-respublikanskoj-olimpiade-po-fizike-i-biologii-kostanajskie-shkolniki/',
  },
  nashKostanay2022: {
    name: '«Наш Костанай»',
    date: '2022-04-25',
    href: 'https://old.top-news.kz/pjat-pervyh-mest-zavoevali-ucheniki-kostanajskoj-oblasti-na-respublikanskoj-olimpiade/',
  },
  informburoTeacher2026: {
    name: 'Informburo.kz',
    date: '2026-12-08',
    href: 'https://informburo.kz/novosti/kto-vosel-v-cislo-lucsix-pedagogov-strany-i-polucit-43-mln-tenge-polnyi-spisok-pobeditelei',
  },
  nurTriumf2022: {
    name: 'NUR.KZ',
    date: '2022-12-12',
    href: 'https://www.nur.kz/society/2001214-v-kostanae-sostoyalas-tseremoniya-vrucheniya-premii-triumf-dlya-luchshih-uchaschihsya-i-pedagogov/',
  },
} satisfies Record<string, Source>;

const IMO = 'Международная математическая олимпиада (IMO)';
const BMO = 'Балканская математическая олимпиада';
const APMO = 'Азиатско-Тихоокеанская математическая олимпиада';
const IZHO = 'Международная Жаутыковская олимпиада';

/** Newest medals first, inside each student too. */
export const INTERNATIONAL: Student[] = [
  {
    name: 'Таир Абдикадыр',
    subject: 'физика',
    medals: [
      {
        year: 2026,
        event: 'Европейская физическая олимпиада (EuPhO)',
        place: 'Гётеборг, Швеция',
        result: 'silver',
        grade: 11,
        detail: 'Более 200 участников из 41 страны',
        source: S.ministryEupho2026,
      },
      { year: 2026, event: 'Азиатская физическая олимпиада', result: 'bronze', source: S.nashKostanay2026 },
      { year: 2026, event: IZHO, result: 'gold', source: S.nashKostanay2026 },
    ],
  },
  {
    name: 'Абзал Өжентай',
    medals: [{ year: 2026, event: IZHO, result: 'gold', source: S.nashKostanay2026 }],
  },
  {
    name: 'Жан Даутов',
    subject: 'математика',
    medals: [
      { year: 2024, event: IMO, result: 'bronze', grade: 11, detail: 'Второй год подряд', source: S.kazpravdaImo2024 },
      {
        year: 2024,
        event: BMO,
        place: 'Варна, Болгария',
        result: 'gold',
        grade: 11,
        detail: '39 баллов из 40, третья награда на Балканской олимпиаде',
        source: S.agroBmo2024,
      },
      {
        year: 2023,
        event: IMO,
        place: 'Чиба, Япония',
        result: 'bronze',
        grade: 10,
        detail: 'Первая такая медаль Костанайской области за 15 лет',
        source: S.forbesImo2023,
      },
      { year: 2023, event: APMO, result: 'gold', grade: 10, source: S.forbesImo2023 },
      { year: 2023, event: IZHO, result: 'silver', grade: 10, source: S.forbesImo2023 },
      {
        year: 2023,
        event: 'Международная олимпиада «Шёлковый путь»',
        result: 'silver',
        grade: 10,
        source: S.forbesImo2023,
      },
      { year: 2023, event: BMO, result: 'bronze', grade: 10, source: S.forbesImo2023 },
      { year: 2022, event: APMO, result: 'gold', grade: 9, source: S.kstnewsApmo2022 },
    ],
  },
  {
    name: 'Арсений Самойленко',
    subject: 'физика',
    medals: [
      {
        year: 2021,
        event: 'Балканская юниорская физическая олимпиада (BPO)',
        place: 'онлайн',
        result: 'silver',
        source: S.agroBpo2021,
      },
    ],
  },
];

/** Final round of the national school olympiad. Newest first. */
export const NATIONAL: NationalRound[] = [
  {
    year: 2026,
    title: 'Физика, заключительный этап в Астане',
    places: [
      { name: 'Таир Абдикадыр', subject: 'физика', result: 'silver' },
      { name: 'Расул Уразалин', subject: 'физика', result: 'silver' },
      { name: 'Абзал Өжентай', subject: 'физика', result: 'bronze' },
      { name: 'Ислам Закимров', subject: 'физика', result: 'mention' },
    ],
    source: S.kstnewsRepublic2026,
  },
  {
    year: 2026,
    title: 'Математика, заключительный этап в Костанае',
    places: [{ name: 'Алихан Саматов', grade: 11, subject: 'математика', result: 'bronze' }],
    source: S.kstnewsRepublic2026,
  },
  {
    year: 2022,
    title: 'Общеобразовательные предметы, заключительный этап',
    note: 'Восемь призовых мест — больше всех школ Костанайской области',
    places: [
      { name: 'Жан Даутов', grade: 9, subject: 'математика', result: 'gold' },
      { name: 'Нурлан Базылтай', grade: 10, subject: 'биология', result: 'gold' },
      { name: 'Арсений Самойленко', grade: 10, subject: 'физика', result: 'silver' },
      { name: 'Андрей Паршиков', grade: 10, subject: 'химия', result: 'silver' },
      { name: 'Асанәлі Қали', grade: 10, subject: 'химия', result: 'silver' },
      { name: 'Әділет Айдарбек', grade: 9, subject: 'биология', result: 'silver' },
      { name: 'Диас Мысыр', grade: 10, subject: 'физика', result: 'bronze' },
      { name: 'Богдан Шакарян', grade: 10, subject: 'информатика', result: 'bronze' },
    ],
    source: S.nashKostanay2022,
  },
];

export const TEACHERS: Teacher[] = [
  {
    name: 'Куаныш Берикболатович Бектурганов',
    subject: 'учитель истории',
    award: '«Лучший педагог — 2026»',
    detail:
      'Один из 64 победителей республиканского конкурса Министерства просвещения. Премия — 1000 МРП, удостоверение и нагрудный знак «Лучший педагог организации образования».',
    source: S.informburoTeacher2026,
  },
  {
    name: 'Дарын Жұмабекұлы Сейдуалы',
    subject: 'учитель математики',
    award: 'Педагог Жана Даутова',
    detail: 'Готовил Жана Даутова к олимпиадам. Золото АТМО-2022 газета назвала успехом и ученика, и его педагога.',
    source: S.kstnewsApmo2022,
  },
];

export const QUOTES: Quote[] = [
  {
    text: 'Мне очень нравится учиться в лицее. Во-первых, здесь атмосфера благоприятная. Общежитие расположено рядом с учебным заведением. Здесь развита олимпиадная сфера. Мы много занимаемся. Программа хоть и тяжелая, но интересная.',
    who: 'Жан Даутов',
    role: 'выпускник 2024 года',
    source: S.kazpravdaGraduate,
  },
  {
    text: 'Мир быстро развивается, но математика — царица всех наук. Ребенок, знающий математику, может быстро овладеть любыми техническими знаниями.',
    who: 'Дарын Сейдуалы',
    role: 'учитель математики',
    source: S.nurTriumf2022,
  },
];

/** What the region's head of education said about the school year 2025–2026. */
export const REGION_NOTE = {
  text: 'По итогам 2025–2026 учебного года лицей назван среди лидеров области: шесть её школ вошли в число лучших олимпиадных школ Казахстана.',
  source: S.nashKostanay2026,
};

const LABELS: Record<Result, string> = { gold: 'золото', silver: 'серебро', bronze: 'бронза', mention: 'грамота' };

export function resultLabel(result: Result): string {
  return LABELS[result];
}

/** Every source the page cites, once each. */
export function sources(): Source[] {
  return Object.values(S);
}

const PICKS: { name: string; event: string; year: number }[] = [
  { name: 'Жан Даутов', event: IMO, year: 2024 },
  { name: 'Таир Абдикадыр', event: 'Европейская физическая олимпиада (EuPhO)', year: 2026 },
  { name: 'Абзал Өжентай', event: IZHO, year: 2026 },
];

/** Three medals for the front page, taken from the full list so the two never disagree. */
export function highlights(): { student: Student; medal: Medal }[] {
  return PICKS.map((pick) => {
    const student = INTERNATIONAL.find((s) => s.name === pick.name);
    const medal = student?.medals.find((m) => m.event === pick.event && m.year === pick.year);
    if (!student || !medal) throw new Error(`No medal for ${pick.name}, ${pick.event} ${pick.year}`);
    return { student, medal };
  });
}
