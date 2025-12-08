import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

// Импортируем ВСЕ компоненты
import '../../components/public/hero-section';
import '../../components/public/features-section';
import '../../components/public/seo-blocks'; // Тут лежат Calculator, Table, FAQ

@customElement('home-page')
export class HomePage extends LitElement {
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
  `;

  render() {
    return html`
      <hero-section
        title="Перевозка личных вещей из Германии в Россию"
        subtitle="Официальный переезд с полным таможенным оформлением. Доставим ваши вещи «от двери до двери» без нервов и скрытых доплат."
      ></hero-section>

      <features-section></features-section>

      <seo-calculator></seo-calculator>

      <seo-price-table></seo-price-table>

      <div class="warning-banner">
        <strong>⚠️ Важно:</strong> Мы не занимаемся отправкой отдельных посылок, документов и товаров из интернет-магазинов. <br>
        Наша специализация — международные квартирные переезды и перевозка личных вещей (от 100 кг).
      </div>

      <seo-faq></seo-faq>
    `;
  }
}