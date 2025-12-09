import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { Language, uiTexts, regions, getLocalizedName } from '../../data/site-structure';

/**
 * Хедер сайта
 * 
 * По ТЗ:
 * - Верхнее меню: Международный переезд, Доставка авто
 * - B2B НЕ в главном меню, только отдельная неброская ссылка
 * - Переключатель языков
 */
@customElement('app-header')
export class AppHeader extends LitElement {
  @property({ type: String }) lang: Language = 'ru';
  @state() private mobileMenuOpen = false;
  @state() private regionsDropdownOpen = false;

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
      gap: 0.5rem;
    }
    
    nav a {
      color: var(--color-text);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s;
      padding: 0.5rem 1rem;
      border-radius: 6px;
    }
    
    nav a:hover {
      color: var(--color-primary);
      background: var(--color-bg-secondary);
    }

    /* Dropdown для регионов */
    .dropdown {
      position: relative;
    }
    
    .dropdown-trigger {
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }
    
    .dropdown-trigger::after {
      content: '▼';
      font-size: 0.6rem;
      transition: transform 0.2s;
    }
    
    .dropdown.open .dropdown-trigger::after {
      transform: rotate(180deg);
    }
    
    .dropdown-menu {
      position: absolute;
      top: 100%;
      left: 0;
      background: white;
      border-radius: 8px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      padding: 0.5rem;
      min-width: 200px;
      display: none;
      z-index: 100;
    }
    
    .dropdown.open .dropdown-menu {
      display: block;
    }
    
    .dropdown-menu a {
      display: block;
      padding: 0.75rem 1rem;
      color: var(--color-text);
      text-decoration: none;
      border-radius: 4px;
      font-weight: 400;
    }
    
    .dropdown-menu a:hover {
      background: var(--color-bg-secondary);
      color: var(--color-primary);
    }
    
    /* Разделитель */
    .separator {
      width: 1px;
      height: 24px;
      background: var(--color-border);
      margin: 0 0.5rem;
    }
    
    /* Спец. стиль для B2B ссылки */
    .b2b-link {
      color: var(--color-text-secondary) !important;
      font-size: 0.9rem;
      border: 1px solid var(--color-border);
      padding: 6px 12px !important;
      border-radius: 6px;
    }
    
    .b2b-link:hover {
      background: var(--color-bg-secondary);
      color: var(--color-text) !important;
    }

    /* Языковой переключатель */
    .lang-switcher {
      margin-left: 1rem;
      padding-left: 1rem;
      border-left: 1px solid var(--color-border);
      display: flex;
      gap: 0.25rem;
    }
    
    .lang-link {
      font-weight: 600;
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: 0.85rem;
      padding: 6px 8px;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .lang-link:hover {
      color: var(--color-primary);
      background: var(--color-bg-secondary);
    }
    
    .lang-link.active {
      color: var(--color-primary);
      background: rgba(37, 99, 235, 0.1);
    }

    /* Мобильное меню */
    .mobile-toggle {
      display: none;
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0.5rem;
    }

    @media (max-width: 900px) {
      .mobile-toggle {
        display: block;
      }
      
      nav {
        display: none;
        position: absolute;
        top: var(--header-height, 80px);
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        padding: 1rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }
      
      nav.open {
        display: flex;
      }
      
      nav a {
        width: 100%;
        text-align: left;
      }
      
      .separator {
        width: 100%;
        height: 1px;
        margin: 0.5rem 0;
      }
      
      .b2b-link {
        width: auto;
        align-self: flex-start;
      }
      
      .lang-switcher {
        margin: 1rem 0 0;
        padding: 1rem 0 0;
        border-left: none;
        border-top: 1px solid var(--color-border);
        width: 100%;
        justify-content: flex-start;
      }
    }
  `;

  // Определяем язык по URL или свойству
  get currentLang(): Language {
    if (this.lang) return this.lang;
    const path = window.location.pathname;
    if (path.startsWith('/en')) return 'en';
    if (path.startsWith('/de')) return 'de';
    return 'ru';
  }

  private getTexts() {
    const lang = this.currentLang;
    return {
      home: uiTexts.nav.home[lang],
      europe: uiTexts.nav.europe[lang],
      auto: uiTexts.nav.auto[lang],
      b2b: uiTexts.nav.b2b[lang],
    };
  }

  private getB2BPath(): string {
    switch (this.currentLang) {
      case 'en': return '/en/international-cargo/';
      case 'de': return '/de/internationale-fracht/';
      default: return '/ru/mezhdunarodnye-perevozki-gruzov/';
    }
  }

  private getAutoPath(): string {
    switch (this.currentLang) {
      case 'en': return '/en/auto-delivery/';
      case 'de': return '/de/autolieferung/';
      default: return '/ru/dostavka-avto/';
    }
  }

  private toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  private toggleRegionsDropdown(e: Event) {
    e.preventDefault();
    this.regionsDropdownOpen = !this.regionsDropdownOpen;
  }

  private closeDropdowns() {
    this.regionsDropdownOpen = false;
  }

  connectedCallback() {
    super.connectedCallback();
    // Закрываем dropdown при клике вне
    document.addEventListener('click', this.handleOutsideClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('click', this.handleOutsideClick);
  }

  private handleOutsideClick = (e: Event) => {
    const path = e.composedPath();
    if (!path.includes(this)) {
      this.closeDropdowns();
    }
  };

  render() {
    const texts = this.getTexts();
    const langPrefix = `/${this.currentLang}`;

    return html`
      <header class="container">
        <a href="${langPrefix}/" class="logo">
          <span>MovingSite</span> 🚛
        </a>
        
        <button class="mobile-toggle" @click=${this.toggleMobileMenu}>
          ${this.mobileMenuOpen ? '✕' : '☰'}
        </button>
        
        <nav class=${this.mobileMenuOpen ? 'open' : ''}>
          <a href="${langPrefix}/">${texts.home}</a>
          
          <!-- Dropdown с регионами -->
          <div class="dropdown ${this.regionsDropdownOpen ? 'open' : ''}">
            <a href="#" class="dropdown-trigger" @click=${this.toggleRegionsDropdown}>
              ${texts.europe}
            </a>
            <div class="dropdown-menu">
              ${regions.map(region => html`
                <a href="${langPrefix}/${region.slug}/">
                  ${getLocalizedName(region, this.currentLang)}
                </a>
              `)}
            </div>
          </div>
          
          <a href="${this.getAutoPath()}">${texts.auto}</a>
          
          <div class="separator"></div>
          
          <a href="${this.getB2BPath()}" class="b2b-link">
            ${texts.b2b}
          </a>
        </nav>

        <div class="lang-switcher">
          <a href="/ru/" class="lang-link ${this.currentLang === 'ru' ? 'active' : ''}">RU</a>
          <a href="/en/" class="lang-link ${this.currentLang === 'en' ? 'active' : ''}">EN</a>
          <a href="/de/" class="lang-link ${this.currentLang === 'de' ? 'active' : ''}">DE</a>
        </div>
      </header>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-header': AppHeader;
  }
}