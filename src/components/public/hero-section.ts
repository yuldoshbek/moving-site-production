import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '../shared/ui-button'; // Импортируем нашу кнопку

@customElement('hero-section')
export class HeroSection extends LitElement {
  // Данные можно будет передавать снаружи
  @property({ type: String }) title = '';
  @property({ type: String }) subtitle = '';

  static styles = css`
    :host {
      display: block;
      background: linear-gradient(to right, #f0f9ff, #ffffff);
      overflow: hidden; /* Чтобы ничего не вылезало */
    }
    .container {
      max-width: var(--container-width);
      margin: 0 auto;
      padding: 3rem 2rem;
      display: grid;
      grid-template-columns: 1fr 1fr; /* Две колонки */
      gap: 4rem;
      align-items: center;
      min-height: 600px; /* Высота для десктопа */
    }

    /* Левая часть: Текст */
    .content h1 {
      font-size: 3rem;
      line-height: 1.1;
      color: var(--color-text);
      margin-bottom: 1rem;
    }
    .subtitle {
      font-size: 1.25rem;
      color: var(--color-text-secondary);
      margin-bottom: 2rem;
      line-height: 1.5;
    }
    
    .trust-badges {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 2.5rem;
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

    /* Правая часть: Галерея (Сетка) */
    .gallery {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(2, 200px);
      gap: 1rem;
    }
    
    .gallery-item {
      background-color: #cbd5e1; /* Серый цвет вместо фото пока */
      border-radius: 12px;
      overflow: hidden;
      position: relative;
    }
    .gallery-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    /* Делаем одно фото большим */
    .gallery-item:first-child {
      grid-column: span 2;
      grid-row: span 2;
      background-color: #93c5fd; /* Голубой акцент */
    }

    /* Адаптивность для мобильных */
    @media (max-width: 900px) {
      .container {
        grid-template-columns: 1fr; /* Одна колонка */
        padding: 2rem 1.5rem;
        gap: 2rem;
      }
      .content h1 {
        font-size: 2.2rem;
      }
      .gallery {
        display: none; /* На мобильном можно скрыть галерею или упростить */
      }
    }
  `;

  render() {
    return html`
      <section class="container">
        <div class="content">
          <div style="font-size: 0.9rem; color: var(--color-text-secondary); margin-bottom: 1rem;">
            Международный переезд / Европа / Германия
          </div>

          <h1>${this.title || 'Международный переезд под ключ'}</h1>
          
          <div class="subtitle">
            ${this.subtitle || 'Организуем перевозку личных вещей в любую точку мира. Таможенное оформление включено.'}
            <ul style="margin-top: 1rem; padding-left: 1.2rem;">
              <li>Цены от 150€/м³</li>
              <li>Сроки от 7 дней</li>
              <li>Упаковка "От двери до двери"</li>
            </ul>
          </div>

          <div class="trust-badges">
            <div class="badge">⭐ 5.0 Google Maps</div>
            <div class="badge">🏆 Член IAM</div>
            <div class="badge">📦 587 переездов</div>
          </div>

          <ui-button href="/calculate" variant="primary">
            Рассчитать стоимость
          </ui-button>
        </div>

        <div class="gallery">
          <div class="gallery-item"></div> <div class="gallery-item"></div>
          <div class="gallery-item"></div>
        </div>
      </section>
    `;
  }
}
