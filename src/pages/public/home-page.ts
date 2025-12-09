import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { Language, getLanguageFromPath, regions, b2cRoutes, getLocalizedName } from '../../data/site-structure';

// Импортируем ВСЕ компоненты
import '../../components/public/hero-section';
import '../../components/public/features-section';
import '../../components/public/seo-blocks';
import '../../components/shared/breadcrumbs';

/**
 * Главная страница B2C (мувинг)
 * 
 * По ТЗ:
 * - Это страница "Международный переезд"
 * - НЕ смешивать с B2B (грузы)
 * - Хлебные крошки начинаются с "Международный переезд"
 */
@customElement('home-page')
export class HomePage extends LitElement {
  @property({ type: String }) lang: Language = 'ru';

  static styles = css`
    :host {
      display: block;
    }
    
    /* Стиль для желтого блока-предупреждения (требование руководителя) */
    .warning-banner {
      background: #fffbeb; 
      border-top: 1px solid #fcd34d;
      border-bottom: 1px solid #fcd34d;
      color: #92400e; 
      padding: 1.5rem 2rem; 
      text-align: center; 
      margin-top: 0;
    }

    /* Секция направлений */
    .directions-section {
      padding: 4rem 0;
      background: var(--color-bg-secondary, #f9fafb);
    }

    .container {
      max-width: var(--container-width, 1280px);
      margin: 0 auto;
      padding: 0 2rem;
    }

    .directions-section h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 1rem;
      color: var(--color-text);
    }

    .directions-subtitle {
      text-align: center;
      color: var(--color-text-secondary);
      margin-bottom: 3rem;
    }

    .directions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .direction-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      text-decoration: none;
      color: inherit;
      transition: all 0.2s;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .direction-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }

    .direction-icon {
      font-size: 2.5rem;
    }

    .direction-content h3 {
      font-size: 1.1rem;
      color: var(--color-text);
      margin-bottom: 0.25rem;
    }

    .direction-content p {
      font-size: 0.9rem;
      color: var(--color-text-secondary);
    }

    /* Секция регионов */
    .regions-section {
      padding: 4rem 0;
      background: white;
    }

    .regions-section h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 3rem;
    }

    .regions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .region-card {
      background: var(--color-bg-secondary);
      border-radius: 10px;
      padding: 1.5rem;
      text-align: center;
      text-decoration: none;
      color: var(--color-text);
      transition: all 0.2s;
    }

    .region-card:hover {
      background: #e0f2fe;
      transform: translateY(-2px);
    }

    .region-emoji {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .region-name {
      font-weight: 600;
    }
  `;

  connectedCallback() {
    super.connectedCallback();
    // Определяем язык по URL при загрузке
    this.lang = getLanguageFromPath(window.location.pathname);
  }

  private getTexts() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';

    return {
      heroTitle: isRu 
        ? 'Международный переезд под ключ' 
        : isEn 
          ? 'Turnkey International Moving' 
          : 'Schlüsselfertiger Internationaler Umzug',
      heroSubtitle: isRu
        ? 'Организуем перевозку личных вещей в любую точку мира. Таможенное оформление включено. Доставим ваши вещи «от двери до двери» без нервов и скрытых доплат.'
        : isEn
          ? 'We organize transportation of personal belongings anywhere in the world. Customs clearance included. We deliver your belongings door-to-door with no stress or hidden fees.'
          : 'Wir organisieren den Transport von persönlichen Gegenständen überall auf der Welt. Zollabfertigung inklusive. Wir liefern Ihre Sachen von Tür zu Tür ohne Stress oder versteckte Gebühren.',
      directionsTitle: isRu 
        ? 'Популярные направления' 
        : isEn 
          ? 'Popular Destinations' 
          : 'Beliebte Ziele',
      directionsSubtitle: isRu
        ? 'Выберите направление переезда'
        : isEn
          ? 'Choose your moving direction'
          : 'Wählen Sie Ihre Umzugsrichtung',
      regionsTitle: isRu 
        ? 'Регионы' 
        : isEn 
          ? 'Regions' 
          : 'Regionen',
      warning: isRu 
        ? '⚠️ Важно: Мы не занимаемся отправкой отдельных посылок, документов и товаров из интернет-магазинов. Наша специализация — международные квартирные переезды и перевозка личных вещей (от 100 кг).'
        : isEn
          ? '⚠️ Important: We do not handle individual parcels, documents, or online store items. Our specialization is international residential moves and personal belongings transportation (from 100 kg).'
          : '⚠️ Wichtig: Wir bearbeiten keine einzelnen Pakete, Dokumente oder Online-Shop-Artikel. Unsere Spezialisierung sind internationale Wohnungsumzüge und Transport persönlicher Gegenstände (ab 100 kg).',
      fromPrice: isRu ? 'от' : isEn ? 'from' : 'ab',
    };
  }

  private getRegionEmoji(slug: string): string {
    switch (slug) {
      case 'evropa': return '🇪🇺';
      case 'rossiya': return '🇷🇺';
      case 'ssha': return '🇺🇸';
      case 'oae': return '🇦🇪';
      default: return '🌍';
    }
  }

  render() {
    const texts = this.getTexts();
    const langPrefix = `/${this.lang}`;

    return html`
      <hero-section
        .lang=${this.lang}
        title=${texts.heroTitle}
        subtitle=${texts.heroSubtitle}
      ></hero-section>

      <!-- Популярные направления -->
      <section class="directions-section">
        <div class="container">
          <h2>${texts.directionsTitle}</h2>
          <p class="directions-subtitle">${texts.directionsSubtitle}</p>
          
          <div class="directions-grid">
            ${b2cRoutes.slice(0, 6).map(route => html`
              <a href="${langPrefix}/${route.slug}/" class="direction-card">
                <div class="direction-icon">
                  ${this.getRegionEmoji(route.fromRegion)} → ${this.getRegionEmoji(route.toRegion)}
                </div>
                <div class="direction-content">
                  <h3>${route.title[this.lang]}</h3>
                  <p>${texts.fromPrice} 1200 €</p>
                </div>
              </a>
            `)}
          </div>
        </div>
      </section>

      <!-- Регионы -->
      <section class="regions-section">
        <div class="container">
          <h2>${texts.regionsTitle}</h2>
          
          <div class="regions-grid">
            ${regions.map(region => html`
              <a href="${langPrefix}/${region.slug}/" class="region-card">
                <div class="region-emoji">${this.getRegionEmoji(region.slug)}</div>
                <div class="region-name">${getLocalizedName(region, this.lang)}</div>
              </a>
            `)}
          </div>
        </div>
      </section>

      <features-section .lang=${this.lang}></features-section>

      <seo-calculator .lang=${this.lang}></seo-calculator>

      <seo-price-table .lang=${this.lang}></seo-price-table>

      <div class="warning-banner">
        <strong>${texts.warning}</strong>
      </div>

      <seo-faq .lang=${this.lang}></seo-faq>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'home-page': HomePage;
  }
}