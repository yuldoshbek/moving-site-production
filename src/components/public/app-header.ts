import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('app-header')
export class AppHeader extends LitElement {
  static styles = css`
    :host {
      display: block;
      height: var(--header-height, 80px);
      background: #fff;
      border-bottom: 1px solid var(--color-border);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .container {
      max-width: var(--container-width);
      margin: 0 auto;
      padding: 0 2rem;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    
    /* Логотип */
    .logo {
      font-weight: 800;
      font-size: 1.5rem;
      color: var(--color-primary);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* Навигация */
    nav {
      display: flex;
      align-items: center;
    }
    nav a {
      margin-left: 1.5rem;
      color: var(--color-text);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s;
    }
    nav a:hover {
      color: var(--color-primary);
    }
    
    /* Спец. стиль для B2B ссылки */
    .b2b-link {
      color: var(--color-text-secondary);
      font-size: 0.9rem;
      border: 1px solid var(--color-border);
      padding: 6px 12px;
      border-radius: 6px;
    }
    .b2b-link:hover {
      background: var(--color-bg-secondary);
      color: var(--color-text);
    }

    /* Языковой переключатель */
    .lang-switcher {
      margin-left: 2rem;
      padding-left: 2rem;
      border-left: 1px solid var(--color-border);
      display: flex;
      gap: 0.5rem;
    }
    .lang-link {
      font-weight: 600;
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: 0.85rem;
      padding: 4px;
      cursor: pointer;
    }
    .lang-link:hover {
      color: var(--color-primary);
    }
    .lang-link.active {
      color: var(--color-primary);
      text-decoration: underline;
    }

    /* Мобильное меню (скрыто на десктопе, пока упрощенно) */
    @media (max-width: 768px) {
      .b2b-link, .lang-switcher { display: none; } /* Временно скрываем сложное на мобиле */
    }
  `;

  // Простая логика определения языка по URL
  get currentLang() {
    const path = window.location.pathname;
    if (path.startsWith('/en')) return 'EN';
    if (path.startsWith('/de')) return 'DE';
    return 'RU';
  }

  render() {
    return html`
      <header class="container">
        <a href="/ru/" class="logo">
          <span>MovingSite</span> 🚛
        </a>
        
        <nav>
          <a href="/ru/">Главная</a>
          <a href="/ru/evropa/">Европа</a>
          <a href="/ru/dostavka-avto/">Авто</a>
          
          <span style="margin: 0 1rem; color: #eee;">|</span>
          
          <a href="/ru/mezhdunarodnye-perevozki-gruzov/" class="b2b-link">
            Для бизнеса (B2B)
          </a>
        </nav>

        <div class="lang-switcher">
          <a href="/ru/" class="lang-link ${this.currentLang === 'RU' ? 'active' : ''}">RU</a>
          <a href="/en/" class="lang-link ${this.currentLang === 'EN' ? 'active' : ''}">EN</a>
          <a href="/de/" class="lang-link ${this.currentLang === 'DE' ? 'active' : ''}">DE</a>
        </div>
      </header>
    `;
  }
}