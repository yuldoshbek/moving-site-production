// Структура данных сайта для международного мувинга
// Согласно ТЗ: B2C (мувинг) и B2B (грузы) - разные ветки!

export type Language = 'ru' | 'en' | 'de';

export type PageType = 'b2c' | 'b2b';

export interface Region {
  slug: string;
  name: Record<Language, string>;
  countries: Country[];
}

export interface Country {
  slug: string;
  name: Record<Language, string>;
  cities: City[];
}

export interface City {
  slug: string;
  name: Record<Language, string>;
  hasPage: boolean; // Есть ли созданная страница для города
}

export interface Route {
  slug: string;
  name: Record<Language, string>;
  fromRegion?: string;
  toRegion?: string;
  fromCountry?: string;
  toCountry?: string;
  fromCity?: string;
  toCity?: string;
}

// =========== ЯЗЫКИ ===========
export const languages: { code: Language; name: string; nativeName: string }[] = [
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
];

// =========== РЕГИОНЫ ===========
export const regions: Region[] = [
  {
    slug: 'evropa',
    name: { ru: 'Европа', en: 'Europe', de: 'Europa' },
    countries: [
      {
        slug: 'germaniya',
        name: { ru: 'Германия', en: 'Germany', de: 'Deutschland' },
        cities: [
          { slug: 'berlin', name: { ru: 'Берлин', en: 'Berlin', de: 'Berlin' }, hasPage: true },
          { slug: 'myunhen', name: { ru: 'Мюнхен', en: 'Munich', de: 'München' }, hasPage: true },
          { slug: 'frankfurt', name: { ru: 'Франкфурт', en: 'Frankfurt', de: 'Frankfurt' }, hasPage: true },
          { slug: 'gamburg', name: { ru: 'Гамбург', en: 'Hamburg', de: 'Hamburg' }, hasPage: false },
          { slug: 'dyusseldorf', name: { ru: 'Дюссельдорф', en: 'Düsseldorf', de: 'Düsseldorf' }, hasPage: false },
        ],
      },
      {
        slug: 'italiya',
        name: { ru: 'Италия', en: 'Italy', de: 'Italien' },
        cities: [
          { slug: 'rim', name: { ru: 'Рим', en: 'Rome', de: 'Rom' }, hasPage: true },
          { slug: 'milan', name: { ru: 'Милан', en: 'Milan', de: 'Mailand' }, hasPage: true },
          { slug: 'florenciya', name: { ru: 'Флоренция', en: 'Florence', de: 'Florenz' }, hasPage: false },
        ],
      },
      {
        slug: 'ispaniya',
        name: { ru: 'Испания', en: 'Spain', de: 'Spanien' },
        cities: [
          { slug: 'madrid', name: { ru: 'Мадрид', en: 'Madrid', de: 'Madrid' }, hasPage: true },
          { slug: 'barcelona', name: { ru: 'Барселона', en: 'Barcelona', de: 'Barcelona' }, hasPage: true },
          { slug: 'valensia', name: { ru: 'Валенсия', en: 'Valencia', de: 'Valencia' }, hasPage: false },
        ],
      },
      {
        slug: 'franciya',
        name: { ru: 'Франция', en: 'France', de: 'Frankreich' },
        cities: [
          { slug: 'parizh', name: { ru: 'Париж', en: 'Paris', de: 'Paris' }, hasPage: true },
          { slug: 'lion', name: { ru: 'Лион', en: 'Lyon', de: 'Lyon' }, hasPage: false },
          { slug: 'nicca', name: { ru: 'Ницца', en: 'Nice', de: 'Nizza' }, hasPage: false },
        ],
      },
    ],
  },
  {
    slug: 'rossiya',
    name: { ru: 'Россия', en: 'Russia', de: 'Russland' },
    countries: [
      {
        slug: 'rossiya',
        name: { ru: 'Россия', en: 'Russia', de: 'Russland' },
        cities: [
          { slug: 'moskva', name: { ru: 'Москва', en: 'Moscow', de: 'Moskau' }, hasPage: true },
          { slug: 'sankt-peterburg', name: { ru: 'Санкт-Петербург', en: 'Saint Petersburg', de: 'Sankt Petersburg' }, hasPage: true },
          { slug: 'kazan', name: { ru: 'Казань', en: 'Kazan', de: 'Kasan' }, hasPage: false },
        ],
      },
    ],
  },
  {
    slug: 'ssha',
    name: { ru: 'США', en: 'USA', de: 'USA' },
    countries: [
      {
        slug: 'ssha',
        name: { ru: 'США', en: 'USA', de: 'USA' },
        cities: [
          { slug: 'nyu-york', name: { ru: 'Нью-Йорк', en: 'New York', de: 'New York' }, hasPage: true },
          { slug: 'los-andzheles', name: { ru: 'Лос-Анджелес', en: 'Los Angeles', de: 'Los Angeles' }, hasPage: true },
          { slug: 'hyuston', name: { ru: 'Хьюстон', en: 'Houston', de: 'Houston' }, hasPage: true },
          { slug: 'mayami', name: { ru: 'Майами', en: 'Miami', de: 'Miami' }, hasPage: false },
        ],
      },
    ],
  },
  {
    slug: 'oae',
    name: { ru: 'ОАЭ', en: 'UAE', de: 'VAE' },
    countries: [
      {
        slug: 'oae',
        name: { ru: 'ОАЭ', en: 'UAE', de: 'VAE' },
        cities: [
          { slug: 'dubay', name: { ru: 'Дубай', en: 'Dubai', de: 'Dubai' }, hasPage: true },
          { slug: 'abu-dabi', name: { ru: 'Абу-Даби', en: 'Abu Dhabi', de: 'Abu Dhabi' }, hasPage: false },
        ],
      },
    ],
  },
];

// =========== B2C МАРШРУТЫ (МУВИНГ) ===========
export interface B2CRoute {
  slug: string;
  fromRegion: string;
  toRegion: string;
  title: Record<Language, string>;
  h1: Record<Language, string>;
  description: Record<Language, string>;
}

export const b2cRoutes: B2CRoute[] = [
  // Европа -> Россия
  {
    slug: 'evropa-rossiya',
    fromRegion: 'evropa',
    toRegion: 'rossiya',
    title: {
      ru: 'Перевозка личных вещей из Европы в Россию',
      en: 'Moving from Europe to Russia',
      de: 'Umzug von Europa nach Russland',
    },
    h1: {
      ru: 'Перевозка личных вещей из Европы в Россию',
      en: 'Moving Personal Belongings from Europe to Russia',
      de: 'Umzug persönlicher Gegenstände von Europa nach Russland',
    },
    description: {
      ru: 'Международный переезд из Европы в Россию. Доставка личных вещей от двери до двери с таможенным оформлением.',
      en: 'International moving from Europe to Russia. Door-to-door delivery with customs clearance.',
      de: 'Internationaler Umzug von Europa nach Russland. Lieferung von Tür zu Tür mit Zollabfertigung.',
    },
  },
  // Россия -> Европа
  {
    slug: 'rossiya-evropa',
    fromRegion: 'rossiya',
    toRegion: 'evropa',
    title: {
      ru: 'Перевозка личных вещей из России в Европу',
      en: 'Moving from Russia to Europe',
      de: 'Umzug von Russland nach Europa',
    },
    h1: {
      ru: 'Перевозка личных вещей из России в Европу',
      en: 'Moving Personal Belongings from Russia to Europe',
      de: 'Umzug persönlicher Gegenstände von Russland nach Europa',
    },
    description: {
      ru: 'Международный переезд из России в Европу. Полное таможенное оформление включено.',
      en: 'International moving from Russia to Europe. Full customs clearance included.',
      de: 'Internationaler Umzug von Russland nach Europa. Vollständige Zollabfertigung inklusive.',
    },
  },
  // США -> Европа
  {
    slug: 'ssha-evropa',
    fromRegion: 'ssha',
    toRegion: 'evropa',
    title: {
      ru: 'Перевозка личных вещей из США в Европу',
      en: 'Moving from USA to Europe',
      de: 'Umzug von USA nach Europa',
    },
    h1: {
      ru: 'Перевозка личных вещей из США в Европу',
      en: 'Moving Personal Belongings from USA to Europe',
      de: 'Umzug persönlicher Gegenstände von USA nach Europa',
    },
    description: {
      ru: 'Международный переезд из США в Европу. Морская и авиа доставка.',
      en: 'International moving from USA to Europe. Sea and air delivery.',
      de: 'Internationaler Umzug von USA nach Europa. See- und Luftfracht.',
    },
  },
  // Европа -> США
  {
    slug: 'evropa-ssha',
    fromRegion: 'evropa',
    toRegion: 'ssha',
    title: {
      ru: 'Перевозка личных вещей из Европы в США',
      en: 'Moving from Europe to USA',
      de: 'Umzug von Europa nach USA',
    },
    h1: {
      ru: 'Перевозка личных вещей из Европы в США',
      en: 'Moving Personal Belongings from Europe to USA',
      de: 'Umzug persönlicher Gegenstände von Europa nach USA',
    },
    description: {
      ru: 'Международный переезд из Европы в США. Полный пакет услуг.',
      en: 'International moving from Europe to USA. Full service package.',
      de: 'Internationaler Umzug von Europa nach USA. Komplettservice.',
    },
  },
  // Россия -> ОАЭ
  {
    slug: 'rossiya-oae',
    fromRegion: 'rossiya',
    toRegion: 'oae',
    title: {
      ru: 'Перевозка личных вещей из России в ОАЭ',
      en: 'Moving from Russia to UAE',
      de: 'Umzug von Russland nach VAE',
    },
    h1: {
      ru: 'Перевозка личных вещей из России в ОАЭ',
      en: 'Moving Personal Belongings from Russia to UAE',
      de: 'Umzug persönlicher Gegenstände von Russland nach VAE',
    },
    description: {
      ru: 'Международный переезд из России в ОАЭ (Дубай). Быстрая доставка.',
      en: 'International moving from Russia to UAE (Dubai). Fast delivery.',
      de: 'Internationaler Umzug von Russland nach VAE (Dubai). Schnelle Lieferung.',
    },
  },
];

// =========== B2B УСЛУГИ (ГРУЗЫ) ===========
export interface B2BService {
  slug: string;
  name: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export const b2bServices: B2BService[] = [
  {
    slug: 'kontejnernye-perevozki',
    name: {
      ru: 'Контейнерные перевозки',
      en: 'Container Shipping',
      de: 'Containerversand',
    },
    title: {
      ru: 'Международные контейнерные перевозки грузов',
      en: 'International Container Cargo Shipping',
      de: 'Internationaler Container-Frachtversand',
    },
    description: {
      ru: 'Морские контейнерные перевозки по всему миру. FCL и LCL.',
      en: 'Sea container shipping worldwide. FCL and LCL.',
      de: 'Seecontainertransport weltweit. FCL und LCL.',
    },
  },
  {
    slug: 'aviaperevozki',
    name: {
      ru: 'Авиаперевозки',
      en: 'Air Freight',
      de: 'Luftfracht',
    },
    title: {
      ru: 'Международные авиаперевозки грузов',
      en: 'International Air Cargo',
      de: 'Internationale Luftfracht',
    },
    description: {
      ru: 'Срочная авиадоставка грузов. Отправка по всему миру.',
      en: 'Express air cargo delivery. Worldwide shipping.',
      de: 'Express-Luftfrachtlieferung. Weltweiter Versand.',
    },
  },
  {
    slug: 'negabarit',
    name: {
      ru: 'Негабаритные грузы',
      en: 'Oversized Cargo',
      de: 'Übergroße Fracht',
    },
    title: {
      ru: 'Перевозка негабаритных грузов',
      en: 'Oversized Cargo Transportation',
      de: 'Transport von übergroßer Fracht',
    },
    description: {
      ru: 'Доставка негабаритного оборудования и грузов. Спецтехника.',
      en: 'Oversized equipment and cargo delivery. Special vehicles.',
      de: 'Lieferung von übergroßen Geräten und Fracht. Spezialfahrzeuge.',
    },
  },
  {
    slug: 'oborudovanie',
    name: {
      ru: 'Промышленное оборудование',
      en: 'Industrial Equipment',
      de: 'Industrieausrüstung',
    },
    title: {
      ru: 'Перевозка промышленного оборудования',
      en: 'Industrial Equipment Transportation',
      de: 'Transport von Industrieausrüstung',
    },
    description: {
      ru: 'Доставка станков, производственных линий, тяжелой техники.',
      en: 'Delivery of machines, production lines, heavy equipment.',
      de: 'Lieferung von Maschinen, Produktionslinien, schweren Geräten.',
    },
  },
];

// =========== ДОСТАВКА АВТО ===========
export interface AutoDeliveryRoute {
  slug: string;
  fromRegion: string;
  toRegion: string;
  title: Record<Language, string>;
}

export const autoDeliveryRoutes: AutoDeliveryRoute[] = [
  {
    slug: 'evropa-rossiya',
    fromRegion: 'evropa',
    toRegion: 'rossiya',
    title: {
      ru: 'Доставка авто из Европы в Россию',
      en: 'Car Delivery from Europe to Russia',
      de: 'Autolieferung von Europa nach Russland',
    },
  },
  {
    slug: 'ssha-rossiya',
    fromRegion: 'ssha',
    toRegion: 'rossiya',
    title: {
      ru: 'Доставка авто из США в Россию',
      en: 'Car Delivery from USA to Russia',
      de: 'Autolieferung von USA nach Russland',
    },
  },
  {
    slug: 'oae-rossiya',
    fromRegion: 'oae',
    toRegion: 'rossiya',
    title: {
      ru: 'Доставка авто из ОАЭ в Россию',
      en: 'Car Delivery from UAE to Russia',
      de: 'Autolieferung von VAE nach Russland',
    },
  },
];

// =========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===========

export function getRegionBySlug(slug: string): Region | undefined {
  return regions.find(r => r.slug === slug);
}

export function getCountryBySlug(regionSlug: string, countrySlug: string): Country | undefined {
  const region = getRegionBySlug(regionSlug);
  return region?.countries.find(c => c.slug === countrySlug);
}

export function getCityBySlug(regionSlug: string, countrySlug: string, citySlug: string): City | undefined {
  const country = getCountryBySlug(regionSlug, countrySlug);
  return country?.cities.find(c => c.slug === citySlug);
}

export function findCountryInAnyRegion(countrySlug: string): { region: Region; country: Country } | undefined {
  for (const region of regions) {
    const country = region.countries.find(c => c.slug === countrySlug);
    if (country) {
      return { region, country };
    }
  }
  return undefined;
}

export function findCityInAnyRegion(citySlug: string): { region: Region; country: Country; city: City } | undefined {
  for (const region of regions) {
    for (const country of region.countries) {
      const city = country.cities.find(c => c.slug === citySlug);
      if (city) {
        return { region, country, city };
      }
    }
  }
  return undefined;
}

// Получить название на нужном языке
export function getLocalizedName(obj: { name: Record<Language, string> }, lang: Language): string {
  return obj.name[lang] || obj.name['ru'];
}

// Определить язык по URL
export function getLanguageFromPath(path: string): Language {
  if (path.startsWith('/en')) return 'en';
  if (path.startsWith('/de')) return 'de';
  return 'ru';
}

// Тексты интерфейса
export const uiTexts = {
  breadcrumbs: {
    home: { ru: 'Главная', en: 'Home', de: 'Startseite' },
    internationalMoving: { ru: 'Международный переезд', en: 'International Moving', de: 'Internationaler Umzug' },
    cargoTransportation: { ru: 'Международные перевозки грузов', en: 'International Cargo', de: 'Internationale Fracht' },
    autoDelivery: { ru: 'Доставка авто', en: 'Auto Delivery', de: 'Autolieferung' },
  },
  nav: {
    home: { ru: 'Главная', en: 'Home', de: 'Startseite' },
    europe: { ru: 'Европа', en: 'Europe', de: 'Europa' },
    auto: { ru: 'Авто', en: 'Auto', de: 'Auto' },
    b2b: { ru: 'Для бизнеса (B2B)', en: 'For Business (B2B)', de: 'Für Unternehmen (B2B)' },
  },
  languageSelector: {
    title: { ru: 'Выберите язык', en: 'Select Language', de: 'Sprache wählen' },
    subtitle: { 
      ru: 'Международные переезды по всему миру', 
      en: 'International Moving Worldwide', 
      de: 'Internationale Umzüge weltweit' 
    },
  },
};
