import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('app-footer')
export class AppFooter extends LitElement {
  static styles = css`
    :host {
      display: block;
      background: var(--color-secondary);
      padding: 2rem 0;
      margin-top: auto;
    }
    .container {
      max-width: var(--container-width);
      margin: 0 auto;
      padding: 0 2rem;
      text-align: center;
      color: var(--color-text-secondary);
    }
  `;

  render() {
    return html`
      <footer class="container">
        <p>© 2025 International Moving. All rights reserved.</p>
      </footer>
    `;
  }
}
