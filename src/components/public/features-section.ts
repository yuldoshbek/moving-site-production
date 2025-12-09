import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { Language } from '../../data/site-structure';

@customElement('features-section')
export class FeaturesSection extends LitElement {
  @property({ type: String }) lang: Language = 'ru';

  static styles = css`
    :host {
      display: block;
      padding: 4rem 0;
      background-color: #fff;
    }
    .container {
      max-width: var(--container-width);
      margin: 0 auto;
      padding: 0 2rem;
    }
    h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 3rem;
      color: var(--color-text);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }
    .feature {
      text-align: center;
      padding: 1.5rem;
      border-radius: 8px;
      transition: transform 0.2s;
    }
    .feature:hover {
      transform: translateY(-5px);
    }
    .icon {
      font-size: 3rem;
      margin-bottom: 1rem;
      display: block;
    }
    h3 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--color-text);
    }
    p {
      color: var(--color-text-secondary);
      font-size: 0.95rem;
      line-height: 1.5;
    }
  `;

  private getFeatures() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';

    return [
      {
        icon: '🛡️',
        title: isRu ? 'Страхование 100%' : isEn ? '100% Insurance' : '100% Versicherung',
        desc: isRu 
          ? 'Полная страховка груза от всех рисков. Работаем с надежными европейскими страховщиками.'
          : isEn
            ? 'Full cargo insurance against all risks. We work with reliable European insurers.'
            : 'Volle Frachtversicherung gegen alle Risiken. Wir arbeiten mit zuverlässigen europäischen Versicherern.',
      },
      {
        icon: '📑',
        title: isRu ? 'Таможня без проблем' : isEn ? 'Hassle-free Customs' : 'Problemloser Zoll',
        desc: isRu
          ? 'Берем на себя всё оформление. Знаем требования таможни РФ, ЕС и США. Никаких задержек.'
          : isEn
            ? 'We handle all paperwork. We know customs requirements for Russia, EU, and USA. No delays.'
            : 'Wir übernehmen alle Formalitäten. Wir kennen die Zollanforderungen für Russland, EU und USA. Keine Verzögerungen.',
      },
      {
        icon: '📦',
        title: isRu ? 'Упаковка "Музейная"' : isEn ? 'Museum-grade Packing' : 'Museumsqualität Verpackung',
        desc: isRu
          ? 'Используем 5 видов защитных материалов. Ваши вещи доедут целыми, даже хрусталь.'
          : isEn
            ? 'We use 5 types of protective materials. Your belongings will arrive intact, even crystal.'
            : 'Wir verwenden 5 Arten von Schutzmaterialien. Ihre Sachen kommen unversehrt an, sogar Kristall.',
      },
      {
        icon: '🚀',
        title: isRu ? 'Точные сроки' : isEn ? 'Precise Timing' : 'Genaue Termine',
        desc: isRu
          ? 'Фиксируем даты загрузки и выгрузки в договоре. Предусмотрены штрафы за опоздание.'
          : isEn
            ? 'Loading and unloading dates are fixed in the contract. Penalties for delays included.'
            : 'Lade- und Entladetermine sind im Vertrag festgelegt. Vertragsstrafen bei Verzögerung inklusive.',
      },
    ];
  }

  private getTitle() {
    return this.lang === 'ru' 
      ? 'Почему доверяют нам?' 
      : this.lang === 'en' 
        ? 'Why Trust Us?' 
        : 'Warum uns vertrauen?';
  }

  render() {
    const features = this.getFeatures();

    return html`
      <section class="container">
        <h2>${this.getTitle()}</h2>
        <div class="grid">
          ${features.map(f => html`
            <div class="feature">
              <span class="icon">${f.icon}</span>
              <h3>${f.title}</h3>
              <p>${f.desc}</p>
            </div>
          `)}
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'features-section': FeaturesSection;
  }
}