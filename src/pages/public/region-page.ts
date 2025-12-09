import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { 
  Language, 
  Region, 
  Country, 
  City, 
  getRegionBySlug, 
  getLocalizedName,
  findCountryInAnyRegion,
  findCityInAnyRegion,
  b2cRoutes
} from '../../data/site-structure';
import '../../components/shared/breadcrumbs';
import '../../components/shared/ui-button';
import '../../components/public/hero-section';
import '../../components/public/features-section';
import '../../components/public/seo-blocks';

/**
 * Универсальная страница для географии B2C
 * 
 * Может отображать:
 * - Регион (Европа)
 * - Страну (Германия)
 * - Город (Берлин)
 * 
 * По ТЗ:
 * - Хлебные крошки: Международный переезд / Европа / Германия
 * - 20 популярных городов, ссылки только на созданные страницы
 */
@customElement('region-page')
export class RegionPage extends LitElement {
  @property({ type: String }) lang: Language = 'ru';
  @property({ type: String }) regionSlug = '';
  @property({ type: String }) countrySlug = '';
  @property({ type: String }) citySlug = '';

  static styles = css`
    :host {
      display: block;
    }

    .hero {
      background: linear-gradient(to right, #f0f9ff, #ffffff);
      padding: 3rem 0;
    }

    .container {
      max-width: var(--container-width, 1280px);
      margin: 0 auto;
      padding: 0 2rem;
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    h1 {
      font-size: 2.5rem;
      line-height: 1.2;
      color: var(--color-text);
      margin-bottom: 1rem;
    }

    .subtitle {
      font-size: 1.2rem;
      color: var(--color-text-secondary);
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .stats {
      display: flex;
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .stat {
      text-align: center;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      color: var(--color-primary);
    }

    .stat-label {
      font-size: 0.85rem;
      color: var(--color-text-secondary);
    }

    .hero-image {
      background: linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%);
      border-radius: 20px;
      height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 6rem;
    }

    /* Секция со странами/городами */
    .geo-section {
      padding: 4rem 0;
      background: var(--color-bg-secondary);
    }

    .geo-section h2 {
      font-size: 1.75rem;
      margin-bottom: 2rem;
      color: var(--color-text);
    }

    .geo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1rem;
    }

    .geo-card {
      background: white;
      padding: 1.25rem;
      border-radius: 10px;
      text-decoration: none;
      color: var(--color-text);
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    }

    .geo-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .geo-card.has-page {
      border-left: 3px solid var(--color-primary);
    }

    .geo-card.no-page {
      color: var(--color-text-secondary);
      cursor: default;
    }

    .geo-icon {
      font-size: 1.5rem;
    }

    .geo-name {
      font-weight: 500;
    }

    /* Секция маршрутов */
    .routes-section {
      padding: 4rem 0;
      background: white;
    }

    .routes-section h2 {
      font-size: 1.75rem;
      margin-bottom: 2rem;
    }

    .routes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .route-card {
      background: var(--color-bg-secondary);
      padding: 1.5rem;
      border-radius: 12px;
      text-decoration: none;
      color: var(--color-text);
      transition: all 0.2s;
    }

    .route-card:hover {
      background: #e0f2fe;
    }

    .route-title {
      font-weight: 600;
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }

    .route-meta {
      font-size: 0.9rem;
      color: var(--color-text-secondary);
    }

    /* Важное предупреждение */
    .warning-banner {
      background: #fffbeb;
      border: 1px solid #fcd34d;
      color: #92400e;
      padding: 1.5rem 2rem;
      text-align: center;
      margin: 0;
    }

    @media (max-width: 900px) {
      .hero-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      h1 {
        font-size: 1.75rem;
      }

      .hero-image {
        height: 250px;
        font-size: 4rem;
      }

      .stats {
        flex-wrap: wrap;
        gap: 1rem;
      }
    }
  `;

  private get currentRegion(): Region | undefined {
    return getRegionBySlug(this.regionSlug);
  }

  private get currentCountry(): Country | undefined {
    if (!this.countrySlug) return undefined;
    const found = findCountryInAnyRegion(this.countrySlug);
    return found?.country;
  }

  private get currentCity(): City | undefined {
    if (!this.citySlug) return undefined;
    const found = findCityInAnyRegion(this.citySlug);
    return found?.city;
  }

  private getPageTitle(): string {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';

    if (this.currentCity) {
      // Страница города
      const cityName = getLocalizedName(this.currentCity, this.lang);
      return isRu 
        ? `Перевозка личных вещей из ${cityName}` 
        : isEn 
          ? `Moving from ${cityName}`
          : `Umzug von ${cityName}`;
    }

    if (this.currentCountry) {
      // Страница страны
      const countryName = getLocalizedName(this.currentCountry, this.lang);
      return isRu 
        ? `Перевозка личных вещей из ${countryName} в Россию` 
        : isEn 
          ? `Moving from ${countryName} to Russia`
          : `Umzug von ${countryName} nach Russland`;
    }

    if (this.currentRegion) {
      // Страница региона
      const regionName = getLocalizedName(this.currentRegion, this.lang);
      return isRu 
        ? `Международный переезд из ${regionName}` 
        : isEn 
          ? `International Moving from ${regionName}`
          : `Internationaler Umzug aus ${regionName}`;
    }

    return isRu ? 'Международный переезд' : isEn ? 'International Moving' : 'Internationaler Umzug';
  }

  private getPageSubtitle(): string {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';

    return isRu 
      ? 'Официальный переезд с полным таможенным оформлением. Доставим ваши вещи «от двери до двери» без нервов и скрытых доплат.'
      : isEn
        ? 'Official relocation with full customs clearance. We deliver your belongings door-to-door with no stress or hidden fees.'
        : 'Offizieller Umzug mit vollständiger Zollabfertigung. Wir liefern Ihre Sachen von Tür zu Tür ohne Stress oder versteckte Gebühren.';
  }

  private getRegionEmoji(): string {
    switch (this.regionSlug) {
      case 'evropa': return '🇪🇺';
      case 'rossiya': return '🇷🇺';
      case 'ssha': return '🇺🇸';
      case 'oae': return '🇦🇪';
      default: return '🌍';
    }
  }

  private getTexts() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';

    return {
      countries: isRu ? 'Страны' : isEn ? 'Countries' : 'Länder',
      cities: isRu ? 'Города' : isEn ? 'Cities' : 'Städte',
      popularCities: isRu ? 'Популярные города' : isEn ? 'Popular Cities' : 'Beliebte Städte',
      routes: isRu ? 'Популярные маршруты' : isEn ? 'Popular Routes' : 'Beliebte Routen',
      calculate: isRu ? 'Рассчитать стоимость' : isEn ? 'Get Quote' : 'Angebot anfordern',
      warning: isRu 
        ? '⚠️ Важно: Мы не занимаемся отправкой отдельных посылок, документов и товаров из интернет-магазинов. Наша специализация — международные квартирные переезды и перевозка личных вещей (от 100 кг).'
        : isEn
          ? '⚠️ Important: We do not handle individual parcels, documents, or online store items. Our specialization is international residential moves and personal belongings transportation (from 100 kg).'
          : '⚠️ Wichtig: Wir bearbeiten keine einzelnen Pakete, Dokumente oder Online-Shop-Artikel. Unsere Spezialisierung sind internationale Wohnungsumzüge und der Transport persönlicher Gegenstände (ab 100 kg).',
      deliveries: isRu ? 'переездов' : isEn ? 'moves' : 'Umzüge',
      years: isRu ? 'лет опыта' : isEn ? 'years experience' : 'Jahre Erfahrung',
      satisfaction: isRu ? 'довольных' : isEn ? 'satisfied' : 'zufrieden',
    };
  }

  private renderCountriesOrCities() {
    const texts = this.getTexts();
    const langPrefix = `/${this.lang}`;

    // Если на странице региона - показываем страны
    if (this.currentRegion && !this.countrySlug) {
      return html`
        <section class="geo-section">
          <div class="container">
            <h2>${texts.countries}</h2>
            <div class="geo-grid">
              ${this.currentRegion.countries.map(country => html`
                <a 
                  href="${langPrefix}/${this.regionSlug}/${country.slug}/" 
                  class="geo-card has-page"
                >
                  <span class="geo-icon">🏳️</span>
                  <span class="geo-name">${getLocalizedName(country, this.lang)}</span>
                </a>
              `)}
            </div>
          </div>
        </section>
      `;
    }

    // Если на странице страны - показываем города
    if (this.currentCountry) {
      // Находим регион для этой страны
      const found = findCountryInAnyRegion(this.countrySlug);
      if (!found) return html``;

      const popularCities = this.currentCountry.cities.slice(0, 20); // Максимум 20 городов

      return html`
        <section class="geo-section">
          <div class="container">
            <h2>${texts.popularCities}</h2>
            <div class="geo-grid">
              ${popularCities.map(city => {
                const href = city.hasPage 
                  ? `${langPrefix}/${found.region.slug}/${this.countrySlug}/${city.slug}/`
                  : '#';
                
                return html`
                  <a 
                    href="${href}" 
                    class="geo-card ${city.hasPage ? 'has-page' : 'no-page'}"
                    @click=${(e: Event) => !city.hasPage && e.preventDefault()}
                  >
                    <span class="geo-icon">📍</span>
                    <span class="geo-name">${getLocalizedName(city, this.lang)}</span>
                  </a>
                `;
              })}
            </div>
          </div>
        </section>
      `;
    }

    return html``;
  }

  private renderRoutes() {
    const texts = this.getTexts();
    const langPrefix = `/${this.lang}`;

    // Фильтруем релевантные маршруты
    const relevantRoutes = b2cRoutes.filter(route => {
      if (this.regionSlug) {
        return route.fromRegion === this.regionSlug || route.toRegion === this.regionSlug;
      }
      return true;
    }).slice(0, 6);

    if (relevantRoutes.length === 0) return html``;

    return html`
      <section class="routes-section">
        <div class="container">
          <h2>${texts.routes}</h2>
          <div class="routes-grid">
            ${relevantRoutes.map(route => html`
              <a href="${langPrefix}/${route.slug}/" class="route-card">
                <div class="route-title">${route.title[this.lang]}</div>
                <div class="route-meta">
                  ${this.lang === 'ru' ? 'от 1200 € • 10-14 дней' : this.lang === 'en' ? 'from 1200 € • 10-14 days' : 'ab 1200 € • 10-14 Tage'}
                </div>
              </a>
            `)}
          </div>
        </div>
      </section>
    `;
  }

  render() {
    const texts = this.getTexts();
    const langPrefix = `/${this.lang}`;

    return html`
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <site-breadcrumbs 
            type="b2c" 
            .lang=${this.lang}
            .regionSlug=${this.regionSlug}
            .countrySlug=${this.countrySlug}
            .citySlug=${this.citySlug}
          ></site-breadcrumbs>

          <div class="hero-content">
            <div>
              <h1>${this.getPageTitle()}</h1>
              <p class="subtitle">${this.getPageSubtitle()}</p>

              <div class="stats">
                <div class="stat">
                  <div class="stat-value">587+</div>
                  <div class="stat-label">${texts.deliveries}</div>
                </div>
                <div class="stat">
                  <div class="stat-value">15</div>
                  <div class="stat-label">${texts.years}</div>
                </div>
                <div class="stat">
                  <div class="stat-value">99%</div>
                  <div class="stat-label">${texts.satisfaction}</div>
                </div>
              </div>

              <ui-button variant="primary" href="${langPrefix}/calculate/">
                ${texts.calculate}
              </ui-button>
            </div>

            <div class="hero-image">
              ${this.getRegionEmoji()}
            </div>
          </div>
        </div>
      </section>

      <!-- География (страны или города) -->
      ${this.renderCountriesOrCities()}

      <!-- Маршруты -->
      ${this.renderRoutes()}

      <!-- Features -->
      <features-section></features-section>

      <!-- Калькулятор -->
      <seo-calculator></seo-calculator>

      <!-- Предупреждение о посылках -->
      <div class="warning-banner">
        ${texts.warning}
      </div>

      <!-- FAQ -->
      <seo-faq></seo-faq>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'region-page': RegionPage;
  }
}
