import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

// 1. Блок Калькулятора (Заглушка для структуры)
@customElement('seo-calculator')
export class SeoCalculator extends LitElement {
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
  render() {
    return html`
      <div class="container">
        <h3>🧮 Рассчитать стоимость переезда</h3>
        <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">Получите предварительный расчет стоимости и сроков за 1 минуту</p>
        <div class="mock-inputs">
          <div class="input-box">Откуда: Германия</div>
          <div class="input-box">Куда: Россия</div>
          <div class="input-box">Вес: 100 кг</div>
        </div>
        <button>Рассчитать стоимость</button>
      </div>
    `;
  }
}

// 2. Блок Таблицы цен (Для SEO и доверия)
@customElement('seo-price-table')
export class SeoPriceTable extends LitElement {
  static styles = css`
    :host { display: block; padding: 4rem 0; background: #fff; }
    .container { max-width: var(--container-width); margin: 0 auto; padding: 0 2rem; }
    h2 { text-align: center; margin-bottom: 2rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    th, td { border: 1px solid #e2e8f0; padding: 16px; text-align: left; }
    th { background: #f8fafc; font-weight: 600; color: var(--color-text); }
    tr:nth-child(even) { background-color: #f8fafc; }
    
    @media (max-width: 768px) {
      .container { overflow-x: auto; } /* Прокрутка для таблицы на мобильных */
      table { min-width: 600px; }
    }
  `;
  render() {
    return html`
      <div class="container">
        <h2>💰 Примерные цены на перевозку</h2>
        <table>
          <thead>
            <tr>
              <th>Объем груза</th>
              <th>Маршрут</th>
              <th>Срок доставки</th>
              <th>Цена (ориентировочно)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>5 м³ (Личные вещи)</td><td>Берлин → Москва</td><td>10-14 дней</td><td>от 1200 €</td></tr>
            <tr><td>10 м³ (1-комн. кв)</td><td>Берлин → Москва</td><td>10-14 дней</td><td>от 2100 €</td></tr>
            <tr><td>30 м³ (3-комн. кв)</td><td>Берлин → Москва</td><td>14-21 день</td><td>от 4500 €</td></tr>
            <tr><td>Автомобиль (Седан)</td><td>Германия → Россия</td><td>14-21 день</td><td>от 2500 €</td></tr>
          </tbody>
        </table>
        <p style="font-size:0.85rem; color:#666; margin-top:1rem; text-align: center;">
          * Цены ориентировочные и зависят от выбранного пакета услуг, сезона и точного маршрута.
        </p>
      </div>
    `;
  }
}

// 3. Блок FAQ (Ответы на вопросы для SEO)
@customElement('seo-faq')
export class SeoFaq extends LitElement {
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
      list-style: none; /* Убираем стандартный треугольник */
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
  render() {
    return html`
      <div class="container">
        <h2>Частые вопросы</h2>
        <details>
          <summary>Какие документы нужны для таможни?</summary>
          <div class="answer">Для оформления личных вещей потребуется копия загранпаспорта, подробная опись вещей (на двух языках) и документы, подтверждающие смену места жительства (ВНЖ, рабочий контракт или прописка).</div>
        </details>
        <details>
          <summary>Как упаковать хрупкие вещи?</summary>
          <div class="answer">Мы рекомендуем доверить упаковку хрупких вещей (посуда, техника, зеркала) нашим специалистам. Мы используем специальную пузырчатую пленку, уголки и деревянные обрешетки для максимальной защиты.</div>
        </details>
        <details>
          <summary>Входят ли таможенные пошлины в стоимость?</summary>
          <div class="answer">Обычно таможенные пошлины оплачиваются отдельно, так как они зависят от оценочной стоимости груза и статуса владельца. Однако при переезде на ПМЖ часто можно получить освобождение от уплаты пошлин. Мы проконсультируем вас по этому вопросу.</div>
        </details>
      </div>
    `;
  }
}