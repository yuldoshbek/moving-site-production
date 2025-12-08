import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ui-button')
export class UiButton extends LitElement {
  @property({ type: String }) href = ''; // Если ссылка
  @property({ type: String }) variant = 'primary'; // primary (оранжевая) или secondary

  static styles = css`
    :host {
      display: inline-block;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
      border: none;
      font-family: inherit;
    }

    /* Оранжевая кнопка (CTA) */
    .btn-primary {
      background-color: var(--color-accent, #f97316);
      color: white;
      box-shadow: 0 4px 6px -1px rgba(249, 115, 22, 0.3);
    }
    .btn-primary:hover {
      background-color: #ea580c; /* Чуть темнее */
      transform: translateY(-1px);
    }

    /* Второстепенная кнопка */
    .btn-secondary {
      background-color: var(--color-secondary);
      color: var(--color-text);
    }
  `;

  render() {
    // Если передана ссылка, рендерим <a>, иначе <button>
    if (this.href) {
      return html`
        <a href="${this.href}" class="btn btn-${this.variant}">
          <slot></slot>
        </a>
      `;
    }
    return html`
      <button class="btn btn-${this.variant}">
        <slot></slot>
      </button>
    `;
  }
}
