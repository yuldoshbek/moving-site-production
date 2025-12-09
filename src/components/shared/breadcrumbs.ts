import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { Language, uiTexts, getLocalizedName, getRegionBySlug, findCountryInAnyRegion, findCityInAnyRegion } from '../../data/site-structure';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export type BreadcrumbType = 'b2c' | 'b2b' | 'auto';

/**
 * Компонент хлебных крошек
 * 
 * ВАЖНО по ТЗ:
 * - B2C (мувинг): Международный переезд / Европа / Германия
 * - B2B (грузы): Международные перевозки грузов / Негабарит / ...
 * - Авто: Доставка авто / Европа / ...
 * 
 * B2C и B2B НЕ должны пересекаться в хлебных крошках!
 */
@customElement('site-breadcrumbs')
export class SiteBreadcrumbs extends LitElement {
  @property({ type: String }) lang: Language = 'ru';
  @property({ type: String }) type: BreadcrumbType = 'b2c';
  @property({ type: Array }) items: BreadcrumbItem[] = [];
  
  // Альтернативный способ - передать параметры маршрута
  @property({ type: String }) regionSlug = '';
  @property({ type: String }) countrySlug = '';
  @property({ type: String }) citySlug = '';
  @property({ type: String }) b2bService = '';

  static styles = css`
    :host {
      display: block;
      font-size: 0.9rem;
      color: var(--color-text-secondary, #6b7280);
      margin-bottom: 1rem;
    }
    
    nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }
    
    a {
      color: var(--color-text-secondary, #6b7280);
      text-decoration: none;
      transition: color 0.2s;
    }
    
    a:hover {
      color: var(--color-primary, #2563eb);
      text-decoration: underline;
    }
    
    .separator {
      color: var(--color-border, #e5e7eb);
      margin: 0 0.25rem;
    }
    
    .current {
      color: var(--color-text, #1f2937);
      font-weight: 500;
    }

    /* Schema.org разметка для SEO */
    [itemprop="name"] {
      display: inline;
    }
  `;

  private getBreadcrumbItems(): BreadcrumbItem[] {
    // Если items переданы напрямую - используем их
    if (this.items.length > 0) {
      return this.items;
    }

    const langPrefix = `/${this.lang}`;
    const breadcrumbs: BreadcrumbItem[] = [];

    // Первый элемент зависит от типа
    switch (this.type) {
      case 'b2c':
        // B2C: Международный переезд
        breadcrumbs.push({
          label: uiTexts.breadcrumbs.internationalMoving[this.lang],
          href: `${langPrefix}/`,
        });
        break;
      
      case 'b2b':
        // B2B: Международные перевозки грузов (НЕ "Международный переезд"!)
        breadcrumbs.push({
          label: uiTexts.breadcrumbs.cargoTransportation[this.lang],
          href: `${langPrefix}/mezhdunarodnye-perevozki-gruzov/`,
        });
        
        // Добавляем B2B сервис если есть
        if (this.b2bService) {
          // Тут можно добавить логику по названию сервиса
          breadcrumbs.push({
            label: this.b2bService,
          });
        }
        break;
      
      case 'auto':
        // Доставка авто
        breadcrumbs.push({
          label: uiTexts.breadcrumbs.autoDelivery[this.lang],
          href: `${langPrefix}/dostavka-avto/`,
        });
        break;
    }

    // Добавляем географию для B2C и auto
    if (this.type === 'b2c' || this.type === 'auto') {
      // Регион
      if (this.regionSlug) {
        const region = getRegionBySlug(this.regionSlug);
        if (region) {
          breadcrumbs.push({
            label: getLocalizedName(region, this.lang),
            href: this.countrySlug || this.citySlug 
              ? `${langPrefix}/${this.regionSlug}/`
              : undefined,
          });
        }
      }

      // Страна
      if (this.countrySlug) {
        const found = findCountryInAnyRegion(this.countrySlug);
        if (found) {
          breadcrumbs.push({
            label: getLocalizedName(found.country, this.lang),
            href: this.citySlug
              ? `${langPrefix}/${found.region.slug}/${this.countrySlug}/`
              : undefined,
          });
        }
      }

      // Город
      if (this.citySlug) {
        const found = findCityInAnyRegion(this.citySlug);
        if (found) {
          breadcrumbs.push({
            label: getLocalizedName(found.city, this.lang),
            // Город - последний уровень, без ссылки
          });
        }
      }
    }

    return breadcrumbs;
  }

  render() {
    const items = this.getBreadcrumbItems();
    
    if (items.length === 0) {
      return html``;
    }

    return html`
      <nav aria-label="Breadcrumb" itemscope itemtype="https://schema.org/BreadcrumbList">
        ${items.map((item, index) => html`
          <span itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            ${item.href && index < items.length - 1
              ? html`
                  <a href="${item.href}" itemprop="item">
                    <span itemprop="name">${item.label}</span>
                  </a>
                `
              : html`
                  <span class="current" itemprop="name">${item.label}</span>
                `
            }
            <meta itemprop="position" content="${index + 1}" />
          </span>
          ${index < items.length - 1
            ? html`<span class="separator" aria-hidden="true">/</span>`
            : ''
          }
        `)}
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'site-breadcrumbs': SiteBreadcrumbs;
  }
}
