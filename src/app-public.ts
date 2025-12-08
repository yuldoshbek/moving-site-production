import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { Router } from '@vaadin/router';

// Импортируем компоненты, чтобы они зарегистрировались
import './components/public/app-header';
import './components/public/app-footer';
import './pages/public/home-page';

@customElement('app-public')
export class AppPublic extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
    }
  `;

  firstUpdated() {
    // Инициализация роутера
    const outlet = this.shadowRoot?.getElementById('outlet');
    const router = new Router(outlet);

    router.setRoutes([
      { path: '/', component: 'home-page' },
      { path: '/ru', component: 'home-page' },
      // Сюда будем добавлять новые страницы
      { path: '(.*)', component: 'home-page' } // Пока любой путь ведет на главную
    ]);
  }

  render() {
    return html`
      <app-header></app-header>
      <main id="outlet"></main>
      <app-footer></app-footer>
    `;
  }
}
