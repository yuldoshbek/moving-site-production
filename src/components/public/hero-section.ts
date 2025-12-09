import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { Language } from '../../data/site-structure';
import '../shared/ui-button';
import '../shared/breadcrumbs';

/**
 * Hero секция для B2C страниц
 * 
 * По ТЗ:
 * - Разрешение 1280x720 - весь первый экран, кнопка формы захвата должны помещаться
 * - 25% пользователей с этим разрешением
 * - 50-60% мобильные пользователи - адаптация обязательна
 */
@customElement('hero-section')
export class HeroSection extends LitElement {
  @property({ type: String }) lang: Language = 'ru';
  @property({ type: String }) title = '';
  @property({ type: String }) subtitle = '';
  @property({ type: String }) regionSlug = '';
  @property({ type: String }) countrySlug = '';
  @property({ type: String }) citySlug = '';

  static styles = css`
    :host {
      display: block;
      background: linear-gradient(to right, #f0f9ff, #ffffff);
      overflow: hidden;
    }
    
    .container {
      max-width: var(--container-width, 1280px);
      margin: 0 auto;
      padding: 2rem 2rem 3rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
      /* Высота подогнана под 720px экран минус хедер */
      min-height: calc(720px - var(--header-height, 80px) - 4rem);
    }

    /* Хлебные крошки */
    .breadcrumbs-wrapper {
      margin-bottom: 1rem;
    }

    /* Левая часть: Текст */
    .content h1 {
      font-size: 2.75rem;
      line-height: 1.15;
      color: var(--color-text);
      margin-bottom: 1rem;
      font-weight: 700;
    }
    
    .subtitle {
      font-size: 1.15rem;
      color: var(--color-text-secondary);
      margin-bottom: 1.5rem;
      line-height: 1.6;
    }

    .benefits-list {
      list-style: none;
      padding: 0;
      margin: 1.5rem 0;
    }

    .benefits-list li {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
      font-size: 1rem;
      color: var(--color-text);
    }

    .benefits-list li::before {
      content: '✓';
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      background: #dcfce7;
      color: #16a34a;
      border-radius: 50%;
      font-weight: 700;
      font-size: 0.8rem;
    }
    
    .trust-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 2rem;
      font-size: 0.9rem;
      color: var(--color-text-secondary);
    }
    
    .badge {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: white;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    /* Правая часть: Галерея */
    .gallery {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(2, 180px);
      gap: 1rem;
    }
    
    .gallery-item {
      background-color: #cbd5e1;
      border-radius: 12px;
      overflow: hidden;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
    }
    
    .gallery-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    /* Делаем главное фото большим */
    .gallery-item:first-child {
      grid-column: span 2;
      grid-row: span 2;
      background: linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%);
      font-size: 4rem;
    }

    /* Адаптивность для мобильных */
    @media (max-width: 1024px) {
      .container {
        grid-template-columns: 1fr;
        padding: 1.5rem;
        gap: 2rem;
        min-height: auto;
      }
      
      .content h1 {
        font-size: 2rem;
      }
      
      .gallery {
        grid-template-columns: repeat(3, 1fr);
        grid-template-rows: 120px 120px;
      }
      
      .gallery-item:first-child {
        font-size: 3rem;
      }
    }

    @media (max-width: 600px) {
      .content h1 {
        font-size: 1.75rem;
      }
      
      .subtitle {
        font-size: 1rem;
      }
      
      .trust-badges {
        gap: 0.5rem;
      }
      
      .badge {
        padding: 0.4rem 0.75rem;
        font-size: 0.8rem;
      }
      
      .gallery {
        display: none; /* На маленьких экранах скрываем галерею */
      }
    }
  `;

  private getTexts() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';

    return {
      defaultTitle: isRu 
        ? 'Международный переезд под ключ' 
        : isEn 
          ? 'Turnkey International Moving' 
          : 'Schlüsselfertiger Internationaler Umzug',
      defaultSubtitle: isRu
        ? 'Организуем перевозку личных вещей в любую точку мира. Таможенное оформление включено.'
        : isEn
          ? 'We organize transportation of personal belongings anywhere in the world. Customs clearance included.'
          : 'Wir organisieren den Transport persönlicher Gegenstände überall auf der Welt. Zollabfertigung inklusive.',
      pricesFrom: isRu ? 'Цены от 150€/м³' : isEn ? 'Prices from 150€/m³' : 'Preise ab 150€/m³',
      deliveryFrom: isRu ? 'Сроки от 7 дней' : isEn ? 'Delivery from 7 days' : 'Lieferung ab 7 Tagen',
      doorToDoor: isRu ? 'Упаковка «От двери до двери»' : isEn ? 'Door-to-door packing' : 'Tür-zu-Tür-Verpackung',
      calculateBtn: isRu ? 'Рассчитать стоимость' : isEn ? 'Get Quote' : 'Angebot anfordern',
      googleRating: '⭐ 5.0 Google Maps',
      iamMember: isRu ? '🏆 Член IAM' : isEn ? '🏆 IAM Member' : '🏆 IAM-Mitglied',
      movesCount: isRu ? '📦 587 переездов' : isEn ? '📦 587 moves' : '📦 587 Umzüge',
    };
  }

  render() {
    const texts = this.getTexts();
    const langPrefix = `/${this.lang}`;

    return html`
      <section class="container">
        <div class="content">
          <div class="breadcrumbs-wrapper">
            <site-breadcrumbs 
              type="b2c" 
              .lang=${this.lang}
              .regionSlug=${this.regionSlug}
              .countrySlug=${this.countrySlug}
              .citySlug=${this.citySlug}
            ></site-breadcrumbs>
          </div>

          <h1>${this.title || texts.defaultTitle}</h1>
          
          <div class="subtitle">
            ${this.subtitle || texts.defaultSubtitle}
          </div>

          <ul class="benefits-list">
            <li>${texts.pricesFrom}</li>
            <li>${texts.deliveryFrom}</li>
            <li>${texts.doorToDoor}</li>
          </ul>

          <div class="trust-badges">
            <div class="badge">${texts.googleRating}</div>
            <div class="badge">${texts.iamMember}</div>
            <div class="badge">${texts.movesCount}</div>
          </div>

          <ui-button href="${langPrefix}/calculate/" variant="primary">
            ${texts.calculateBtn}
          </ui-button>
        </div>

        <div class="gallery">
          <div class="gallery-item">🚛</div>
          <div class="gallery-item">📦</div>
          <div class="gallery-item">🏠</div>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hero-section': HeroSection;
  }
}
