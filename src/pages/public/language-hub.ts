import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { languages } from '../../data/site-structure';

/**
 * Языковой хаб (x-default)
 * 
 * По ТЗ: site.com/ должен быть страницей выбора языка
 * НЕ делать жёсткий 301 редирект на /en/
 */
@customElement('language-hub')
export class LanguageHub extends LitElement {
  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 4rem 2rem;
      text-align: center;
    }

    .logo {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    h1 {
      color: white;
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
      font-weight: 700;
    }

    .subtitle {
      color: rgba(255, 255, 255, 0.85);
      font-size: 1.25rem;
      margin-bottom: 3rem;
    }

    .language-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .language-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      text-decoration: none;
      color: inherit;
      transition: all 0.3s ease;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .language-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
    }

    .flag {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .lang-name {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 0.25rem;
    }

    .native-name {
      color: #6b7280;
      font-size: 1rem;
    }

    .footer-text {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.9rem;
    }

    .company-name {
      color: white;
      font-weight: 600;
    }

    @media (max-width: 600px) {
      h1 {
        font-size: 1.75rem;
      }
      
      .subtitle {
        font-size: 1rem;
      }
      
      .language-grid {
        grid-template-columns: 1fr;
      }
    }
  `;

  private getFlag(code: string): string {
    switch (code) {
      case 'ru': return '🇷🇺';
      case 'en': return '🇬🇧';
      case 'de': return '🇩🇪';
      default: return '🌐';
    }
  }

  render() {
    return html`
      <div class="container">
        <div class="logo">🚛</div>
        
        <h1>International Moving</h1>
        <p class="subtitle">
          Международные переезды и доставка личных вещей по всему миру
        </p>

        <div class="language-grid">
          ${languages.map(lang => html`
            <a href="/${lang.code}/" class="language-card">
              <div class="flag">${this.getFlag(lang.code)}</div>
              <div class="lang-name">${lang.nativeName}</div>
              <div class="native-name">${lang.name}</div>
            </a>
          `)}
        </div>

        <p class="footer-text">
          <span class="company-name">MovingSite</span> — 
          Professional international relocation services since 2010
        </p>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'language-hub': LanguageHub;
  }
}
