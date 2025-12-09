import { LitElement, html, css, PropertyValues } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { Router } from '@vaadin/router';
import { Language, getLanguageFromPath } from './data/site-structure';

// Импортируем компоненты, чтобы они зарегистрировались
import './components/public/app-header';
import './components/public/app-footer';
import './pages/public/home-page';
import './pages/public/language-hub';
import './pages/public/b2b-page';
import './pages/public/region-page';

/**
 * Главный компонент приложения с роутингом
 * 
 * Структура URL согласно ТЗ:
 * 
 * / - x-default (выбор языка)
 * /ru/ - главная B2C (международный переезд)
 * /en/ - главная B2C на английском
 * /de/ - главная B2C на немецком
 * 
 * B2C (мувинг):
 * /ru/evropa/ - Европа
 * /ru/evropa/germaniya/ - Германия
 * /ru/evropa/germaniya/berlin/ - Берлин
 * 
 * B2B (грузы) - ОТДЕЛЬНЫЙ СТВОЛ:
 * /ru/mezhdunarodnye-perevozki-gruzov/ - главная B2B
 * /ru/mezhdunarodnye-perevozki-gruzov/kontejnernye-perevozki/ - контейнеры
 * 
 * Доставка авто:
 * /ru/dostavka-avto/ - главная авто
 */
@customElement('app-public')
export class AppPublic extends LitElement {
  @state() private currentPath = '/';
  @state() private showHeader = true;
  @state() private currentLang: Language = 'ru';

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
    }
    
    /* Скрываем хедер и футер на языковом хабе */
    :host([hide-chrome]) app-header,
    :host([hide-chrome]) app-footer {
      display: none;
    }
  `;

  firstUpdated() {
    this.initRouter();
  }

  private initRouter() {
    const outlet = this.shadowRoot?.getElementById('outlet');
    if (!outlet) return;

    const router = new Router(outlet);
    
    // Храним ссылку на this для использования в action
    const self = this;

    router.setRoutes([
      // ===== X-DEFAULT (выбор языка) =====
      { 
        path: '/', 
        component: 'language-hub',
        action: () => {
          self.showHeader = false;
          self.handleRouteChange('/');
        }
      },
      
      // ===== РУССКИЙ ЯЗЫК =====
      { 
        path: '/ru', 
        redirect: '/ru/' 
      },
      { 
        path: '/ru/', 
        component: 'home-page',
        action: () => {
          self.setLang('ru');
          self.showHeader = true;
          self.handleRouteChange('/ru/');
        }
      },
      // B2B - ОТДЕЛЬНЫЙ СТВОЛ (важно: должен быть ДО общих маршрутов)
      {
        path: '/ru/mezhdunarodnye-perevozki-gruzov/(.*)?',
        component: 'b2b-page',
        action: (context) => {
          self.setLang('ru');
          self.showHeader = true;
          self.handleRouteChange(context.pathname);
          // Передаём параметры в компонент
          setTimeout(() => {
            const page = self.shadowRoot?.querySelector('b2b-page') as any;
            if (page) {
              page.lang = 'ru';
              const param = context.params[0];
              page.serviceSlug = typeof param === 'string' ? param : '';
            }
          }, 0);
        }
      },
      // Доставка авто
      {
        path: '/ru/dostavka-avto/(.*)?',
        component: 'region-page',
        action: (context) => {
          self.setLang('ru');
          self.handleRouteChange(context.pathname);
          const param = context.params[0];
          self.setRegionPageParams('ru', '', '', '', typeof param === 'string' ? param : '');
        }
      },
      // Регион/Страна/Город
      {
        path: '/ru/:region/',
        component: 'region-page',
        action: (context) => {
          self.setLang('ru');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          self.setRegionPageParams('ru', typeof region === 'string' ? region : '', '', '');
        }
      },
      {
        path: '/ru/:region/:country/',
        component: 'region-page',
        action: (context) => {
          self.setLang('ru');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          const country = context.params.country;
          self.setRegionPageParams('ru', typeof region === 'string' ? region : '', typeof country === 'string' ? country : '', '');
        }
      },
      {
        path: '/ru/:region/:country/:city/',
        component: 'region-page',
        action: (context) => {
          self.setLang('ru');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          const country = context.params.country;
          const city = context.params.city;
          self.setRegionPageParams('ru', typeof region === 'string' ? region : '', typeof country === 'string' ? country : '', typeof city === 'string' ? city : '');
        }
      },

      // ===== АНГЛИЙСКИЙ ЯЗЫК =====
      { 
        path: '/en', 
        redirect: '/en/' 
      },
      { 
        path: '/en/', 
        component: 'home-page',
        action: () => {
          self.setLang('en');
          self.showHeader = true;
          self.handleRouteChange('/en/');
        }
      },
      {
        path: '/en/international-cargo/(.*)?',
        component: 'b2b-page',
        action: (context) => {
          self.setLang('en');
          self.showHeader = true;
          self.handleRouteChange(context.pathname);
        }
      },
      {
        path: '/en/:region/',
        component: 'region-page',
        action: (context) => {
          self.setLang('en');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          self.setRegionPageParams('en', typeof region === 'string' ? region : '', '', '');
        }
      },
      {
        path: '/en/:region/:country/',
        component: 'region-page',
        action: (context) => {
          self.setLang('en');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          const country = context.params.country;
          self.setRegionPageParams('en', typeof region === 'string' ? region : '', typeof country === 'string' ? country : '', '');
        }
      },
      {
        path: '/en/:region/:country/:city/',
        component: 'region-page',
        action: (context) => {
          self.setLang('en');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          const country = context.params.country;
          const city = context.params.city;
          self.setRegionPageParams('en', typeof region === 'string' ? region : '', typeof country === 'string' ? country : '', typeof city === 'string' ? city : '');
        }
      },

      // ===== НЕМЕЦКИЙ ЯЗЫК =====
      { 
        path: '/de', 
        redirect: '/de/' 
      },
      { 
        path: '/de/', 
        component: 'home-page',
        action: () => {
          self.setLang('de');
          self.showHeader = true;
          self.handleRouteChange('/de/');
        }
      },
      {
        path: '/de/internationale-fracht/(.*)?',
        component: 'b2b-page',
        action: (context) => {
          self.setLang('de');
          self.showHeader = true;
          self.handleRouteChange(context.pathname);
        }
      },
      {
        path: '/de/:region/',
        component: 'region-page',
        action: (context) => {
          self.setLang('de');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          self.setRegionPageParams('de', typeof region === 'string' ? region : '', '', '');
        }
      },
      {
        path: '/de/:region/:country/',
        component: 'region-page',
        action: (context) => {
          self.setLang('de');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          const country = context.params.country;
          self.setRegionPageParams('de', typeof region === 'string' ? region : '', typeof country === 'string' ? country : '', '');
        }
      },
      {
        path: '/de/:region/:country/:city/',
        component: 'region-page',
        action: (context) => {
          self.setLang('de');
          self.handleRouteChange(context.pathname);
          const region = context.params.region;
          const country = context.params.country;
          const city = context.params.city;
          self.setRegionPageParams('de', typeof region === 'string' ? region : '', typeof country === 'string' ? country : '', typeof city === 'string' ? city : '');
        }
      },

      // ===== FALLBACK =====
      { 
        path: '(.*)', 
        component: 'home-page',
        action: () => {
          self.showHeader = true;
          self.handleRouteChange(window.location.pathname);
        }
      }
    ]);
  }

  private setLang(lang: Language) {
    this.currentLang = lang;
    document.documentElement.lang = lang;
  }

  private setRegionPageParams(lang: Language, region: string, country: string, city: string, _auto?: string) {
    this.showHeader = true;
    // Параметры будут переданы через контекст в afterEnter компонента
    // Или через глобальный стейт / события
    setTimeout(() => {
      const page = this.shadowRoot?.querySelector('region-page') as any;
      if (page) {
        page.lang = lang;
        page.regionSlug = region;
        page.countrySlug = country;
        page.citySlug = city;
      }
    }, 0);
  }

  private handleRouteChange(pathname: string) {
    this.currentPath = pathname;
    this.currentLang = getLanguageFromPath(this.currentPath);
    
    // Скрываем хедер/футер на языковом хабе
    if (this.currentPath === '/') {
      this.setAttribute('hide-chrome', '');
    } else {
      this.removeAttribute('hide-chrome');
    }

    // Обновляем hreflang теги
    this.updateHreflangTags();
  }

  private updateHreflangTags() {
    // Удаляем старые hreflang
    document.querySelectorAll('link[hreflang]').forEach(el => el.remove());

    // Получаем путь без языкового префикса
    const pathWithoutLang = this.currentPath.replace(/^\/(ru|en|de)/, '');
    
    const head = document.head;
    
    // x-default
    const xDefault = document.createElement('link');
    xDefault.rel = 'alternate';
    xDefault.hreflang = 'x-default';
    xDefault.href = window.location.origin + '/';
    head.appendChild(xDefault);

    // Языковые версии
    ['ru', 'en', 'de'].forEach(lang => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = lang;
      link.href = window.location.origin + '/' + lang + pathWithoutLang;
      head.appendChild(link);
    });
  }

  updated(changedProperties: PropertyValues) {
    super.updated(changedProperties);
    
    // Обновляем атрибут для CSS
    if (changedProperties.has('showHeader')) {
      if (!this.showHeader) {
        this.setAttribute('hide-chrome', '');
      } else {
        this.removeAttribute('hide-chrome');
      }
    }
  }

  render() {
    return html`
      <app-header .lang=${this.currentLang}></app-header>
      <main id="outlet"></main>
      <app-footer></app-footer>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-public': AppPublic;
  }
}
