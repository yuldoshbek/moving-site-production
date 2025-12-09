import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { Language } from '../../data/site-structure';

// 1. Блок Калькулятора (Заглушка для структуры)
@customElement('seo-calculator')
export class SeoCalculator extends LitElement {
  @property({ type: String }) lang: Language = 'ru';

  static styles = css`
    :host { display: block; padding: 4rem 0; background: var(--color-bg-secondary); }
    .container { 
      max-width: 800px; 
      margin: 0 auto; 
      padding: 2rem; 
      background: white; 
      border-radius: 12px; 
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); 
      text-align: center; 
    }
    .mock-inputs { display: flex; gap: 1rem; margin: 1.5rem 0; justify-content: center; flex-wrap: wrap; }
    .input-box { 
      background: #f1f5f9; 
      height: 48px; 
      flex: 1; 
      min-width: 200px;
      border-radius: 6px; 
      border: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      padding-left: 1rem;
      color: #94a3b8;
      font-size: 0.9rem;
    }
    button {
      background-color: var(--color-primary);
      color: white;
      padding: 12px 32px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 1rem;
      transition: background 0.2s;
    }
    button:hover { background-color: var(--color-primary-dark); }
  `;

  private getTexts() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';
    return {
      title: isRu ? '🧮 Рассчитать стоимость переезда' : isEn ? '🧮 Calculate Moving Cost' : '🧮 Umzugskosten berechnen',
      subtitle: isRu 
        ? 'Получите предварительный расчет стоимости и сроков за 1 минуту'
        : isEn 
          ? 'Get a preliminary cost and time estimate in 1 minute'
          : 'Erhalten Sie eine vorläufige Kosten- und Zeitschätzung in 1 Minute',
      from: isRu ? 'Откуда: Германия' : isEn ? 'From: Germany' : 'Von: Deutschland',
      to: isRu ? 'Куда: Россия' : isEn ? 'To: Russia' : 'Nach: Russland',
      weight: isRu ? 'Вес: 100 кг' : isEn ? 'Weight: 100 kg' : 'Gewicht: 100 kg',
      button: isRu ? 'Рассчитать стоимость' : isEn ? 'Calculate Cost' : 'Kosten berechnen',
    };
  }

  render() {
    const texts = this.getTexts();
    return html`
      <div class="container">
        <h3>${texts.title}</h3>
        <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">${texts.subtitle}</p>
        <div class="mock-inputs">
          <div class="input-box">${texts.from}</div>
          <div class="input-box">${texts.to}</div>
          <div class="input-box">${texts.weight}</div>
        </div>
        <button>${texts.button}</button>
      </div>
    `;
  }
}

// 2. Блок Таблицы цен (Для SEO и доверия)
@customElement('seo-price-table')
export class SeoPriceTable extends LitElement {
  @property({ type: String }) lang: Language = 'ru';

  static styles = css`
    :host { display: block; padding: 4rem 0; background: #fff; }
    .container { max-width: var(--container-width); margin: 0 auto; padding: 0 2rem; }
    h2 { text-align: center; margin-bottom: 2rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    th, td { border: 1px solid #e2e8f0; padding: 16px; text-align: left; }
    th { background: #f8fafc; font-weight: 600; color: var(--color-text); }
    tr:nth-child(even) { background-color: #f8fafc; }
    
    @media (max-width: 768px) {
      .container { overflow-x: auto; }
      table { min-width: 600px; }
    }
  `;

  private getTexts() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';
    return {
      title: isRu ? '💰 Примерные цены на перевозку' : isEn ? '💰 Estimated Moving Prices' : '💰 Geschätzte Umzugspreise',
      volume: isRu ? 'Объем груза' : isEn ? 'Cargo Volume' : 'Frachtvolumen',
      route: isRu ? 'Маршрут' : isEn ? 'Route' : 'Route',
      delivery: isRu ? 'Срок доставки' : isEn ? 'Delivery Time' : 'Lieferzeit',
      price: isRu ? 'Цена (ориентировочно)' : isEn ? 'Price (estimated)' : 'Preis (geschätzt)',
      personal: isRu ? 'Личные вещи' : isEn ? 'Personal items' : 'Persönliche Gegenstände',
      oneRoom: isRu ? '1-комн. кв' : isEn ? '1-room apt' : '1-Zimmer-Whg',
      threeRoom: isRu ? '3-комн. кв' : isEn ? '3-room apt' : '3-Zimmer-Whg',
      sedan: isRu ? 'Автомобиль (Седан)' : isEn ? 'Car (Sedan)' : 'Auto (Limousine)',
      days: isRu ? 'дней' : isEn ? 'days' : 'Tage',
      day: isRu ? 'день' : isEn ? 'day' : 'Tag',
      from: isRu ? 'от' : isEn ? 'from' : 'ab',
      disclaimer: isRu 
        ? '* Цены ориентировочные и зависят от выбранного пакета услуг, сезона и точного маршрута.'
        : isEn
          ? '* Prices are estimates and depend on the service package, season, and exact route.'
          : '* Preise sind Schätzungen und hängen vom Servicepaket, der Saison und der genauen Route ab.',
    };
  }

  render() {
    const t = this.getTexts();
    return html`
      <div class="container">
        <h2>${t.title}</h2>
        <table>
          <thead>
            <tr>
              <th>${t.volume}</th>
              <th>${t.route}</th>
              <th>${t.delivery}</th>
              <th>${t.price}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>5 м³ (${t.personal})</td><td>Berlin → Moscow</td><td>10-14 ${t.days}</td><td>${t.from} 1200 €</td></tr>
            <tr><td>10 м³ (${t.oneRoom})</td><td>Berlin → Moscow</td><td>10-14 ${t.days}</td><td>${t.from} 2100 €</td></tr>
            <tr><td>30 м³ (${t.threeRoom})</td><td>Berlin → Moscow</td><td>14-21 ${t.days}</td><td>${t.from} 4500 €</td></tr>
            <tr><td>${t.sedan}</td><td>Germany → Russia</td><td>14-21 ${t.days}</td><td>${t.from} 2500 €</td></tr>
          </tbody>
        </table>
        <p style="font-size:0.85rem; color:#666; margin-top:1rem; text-align: center;">
          ${t.disclaimer}
        </p>
      </div>
    `;
  }
}

// 3. Блок FAQ (Ответы на вопросы для SEO)
@customElement('seo-faq')
export class SeoFaq extends LitElement {
  @property({ type: String }) lang: Language = 'ru';

  static styles = css`
    :host { display: block; padding: 4rem 0; background: #fff; }
    .container { max-width: 800px; margin: 0 auto; padding: 0 2rem; }
    h2 { text-align: center; margin-bottom: 2.5rem; }
    
    details { 
      margin-bottom: 1rem; 
      border: 1px solid #e2e8f0; 
      border-radius: 8px;
      overflow: hidden;
    }
    summary { 
      cursor: pointer; 
      font-weight: 600; 
      padding: 1.2rem; 
      background: #f8fafc;
      list-style: none;
      position: relative;
    }
    summary::-webkit-details-marker { display: none; }
    summary::after {
      content: '+'; 
      position: absolute; 
      right: 1.2rem; 
      font-size: 1.5rem; 
      font-weight: 300;
    }
    details[open] summary::after { content: '−'; }
    
    .answer { padding: 1.5rem; line-height: 1.6; color: var(--color-text-secondary); border-top: 1px solid #e2e8f0; }
  `;

  private getFAQs() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';

    return [
      {
        q: isRu ? 'Какие документы нужны для таможни?' : isEn ? 'What documents are needed for customs?' : 'Welche Dokumente werden für den Zoll benötigt?',
        a: isRu 
          ? 'Для оформления личных вещей потребуется копия загранпаспорта, подробная опись вещей (на двух языках) и документы, подтверждающие смену места жительства (ВНЖ, рабочий контракт или прописка).'
          : isEn
            ? 'For personal belongings, you will need a passport copy, detailed inventory (in two languages), and documents confirming change of residence (residence permit, work contract, or registration).'
            : 'Für persönliche Gegenstände benötigen Sie eine Passkopie, ein detailliertes Inventar (in zwei Sprachen) und Dokumente, die den Wohnsitzwechsel bestätigen (Aufenthaltsgenehmigung, Arbeitsvertrag oder Anmeldung).',
      },
      {
        q: isRu ? 'Как упаковать хрупкие вещи?' : isEn ? 'How to pack fragile items?' : 'Wie verpackt man zerbrechliche Gegenstände?',
        a: isRu
          ? 'Мы рекомендуем доверить упаковку хрупких вещей (посуда, техника, зеркала) нашим специалистам. Мы используем специальную пузырчатую пленку, уголки и деревянные обрешетки для максимальной защиты.'
          : isEn
            ? 'We recommend entrusting the packing of fragile items (dishes, electronics, mirrors) to our specialists. We use special bubble wrap, corner protectors, and wooden crates for maximum protection.'
            : 'Wir empfehlen, das Verpacken zerbrechlicher Gegenstände (Geschirr, Elektronik, Spiegel) unseren Spezialisten anzuvertrauen. Wir verwenden spezielle Luftpolsterfolie, Eckenschutz und Holzkisten für maximalen Schutz.',
      },
      {
        q: isRu ? 'Входят ли таможенные пошлины в стоимость?' : isEn ? 'Are customs duties included in the price?' : 'Sind Zollgebühren im Preis inbegriffen?',
        a: isRu
          ? 'Обычно таможенные пошлины оплачиваются отдельно, так как они зависят от оценочной стоимости груза и статуса владельца. Однако при переезде на ПМЖ часто можно получить освобождение от уплаты пошлин. Мы проконсультируем вас по этому вопросу.'
          : isEn
            ? 'Usually customs duties are paid separately as they depend on the assessed value of the cargo and owner\'s status. However, when moving permanently, you can often get duty exemptions. We will advise you on this matter.'
            : 'Normalerweise werden Zollgebühren separat bezahlt, da sie vom geschätzten Wert der Fracht und dem Status des Eigentümers abhängen. Bei einem dauerhaften Umzug können Sie jedoch oft Zollbefreiungen erhalten. Wir beraten Sie in dieser Angelegenheit.',
      },
    ];
  }

  private getTitle() {
    return this.lang === 'ru' ? 'Частые вопросы' : this.lang === 'en' ? 'Frequently Asked Questions' : 'Häufig gestellte Fragen';
  }

  render() {
    const faqs = this.getFAQs();

    return html`
      <div class="container">
        <h2>${this.getTitle()}</h2>
        ${faqs.map(faq => html`
          <details>
            <summary>${faq.q}</summary>
            <div class="answer">${faq.a}</div>
          </details>
        `)}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'seo-calculator': SeoCalculator;
    'seo-price-table': SeoPriceTable;
    'seo-faq': SeoFaq;
  }
}