import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('features-section')
export class FeaturesSection extends LitElement {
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

  render() {
    return html`
      <section class="container">
        <h2>Почему доверяют нам?</h2>
        <div class="grid">
          <div class="feature">
            <span class="icon">🛡️</span>
            <h3>Страхование 100%</h3>
            <p>Полная страховка груза от всех рисков. Работаем с надежными европейскими страховщиками.</p>
          </div>
          <div class="feature">
            <span class="icon">📑</span>
            <h3>Таможня без проблем</h3>
            <p>Берем на себя всё оформление. Знаем требования таможни РФ, ЕС и США. Никаких задержек.</p>
          </div>
          <div class="feature">
            <span class="icon">📦</span>
            <h3>Упаковка "Музейная"</h3>
            <p>Используем 5 видов защитных материалов. Ваши вещи доедут целыми, даже хрусталь.</p>
          </div>
          <div class="feature">
            <span class="icon">🚀</span>
            <h3>Точные сроки</h3>
            <p>Фиксируем даты загрузки и выгрузки в договоре. Предусмотрены штрафы за опоздание.</p>
          </div>
        </div>
      </section>
    `;
  }
}