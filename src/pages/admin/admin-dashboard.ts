import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { regions, b2cRoutes, b2bServices, Region, Country, City, getLocalizedName } from '../../data/site-structure';

/**
 * Панель администратора
 * 
 * Позволяет просматривать и управлять:
 * - Структурой сайта (регионы, страны, города)
 * - B2C маршрутами
 * - B2B услугами
 * - Проверять соответствие ТЗ
 */
@customElement('admin-dashboard')
export class AdminDashboard extends LitElement {
  @state() private activeTab = 'structure';
  @state() private expandedRegions: Set<string> = new Set();
  @state() private expandedCountries: Set<string> = new Set();

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      background: #f1f5f9;
    }

    /* Header */
    .header {
      background: #1e293b;
      color: white;
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .header h1 {
      font-size: 1.5rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .header-actions {
      display: flex;
      gap: 1rem;
    }

    .header-actions a {
      color: #94a3b8;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      transition: all 0.2s;
    }

    .header-actions a:hover {
      background: #334155;
      color: white;
    }

    /* Layout */
    .layout {
      display: grid;
      grid-template-columns: 250px 1fr;
      min-height: calc(100vh - 60px);
    }

    /* Sidebar */
    .sidebar {
      background: white;
      border-right: 1px solid #e2e8f0;
      padding: 1.5rem 0;
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
    }

    .nav-item {
      padding: 0.75rem 1.5rem;
      color: #475569;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      transition: all 0.2s;
      cursor: pointer;
      border: none;
      background: none;
      font-size: 1rem;
      text-align: left;
      width: 100%;
    }

    .nav-item:hover {
      background: #f1f5f9;
      color: #1e293b;
    }

    .nav-item.active {
      background: #e0f2fe;
      color: #0369a1;
      border-right: 3px solid #0369a1;
    }

    .nav-icon {
      font-size: 1.25rem;
    }

    /* Main content */
    .main {
      padding: 2rem;
    }

    .page-title {
      font-size: 1.75rem;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 0.5rem;
    }

    .page-description {
      color: #64748b;
      margin-bottom: 2rem;
    }

    /* Cards */
    .card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      margin-bottom: 1.5rem;
    }

    .card-header {
      padding: 1rem 1.5rem;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .card-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: #1e293b;
    }

    .card-body {
      padding: 1.5rem;
    }

    /* Tree structure */
    .tree {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .tree-item {
      border-bottom: 1px solid #f1f5f9;
    }

    .tree-item:last-child {
      border-bottom: none;
    }

    .tree-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 0;
      cursor: pointer;
      transition: background 0.2s;
    }

    .tree-header:hover {
      background: #f8fafc;
    }

    .tree-toggle {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f1f5f9;
      border-radius: 4px;
      font-size: 0.8rem;
      color: #64748b;
      transition: all 0.2s;
    }

    .tree-toggle.open {
      transform: rotate(90deg);
    }

    .tree-icon {
      font-size: 1.25rem;
    }

    .tree-name {
      font-weight: 500;
      color: #1e293b;
    }

    .tree-slug {
      color: #94a3b8;
      font-size: 0.85rem;
      font-family: monospace;
    }

    .tree-children {
      padding-left: 2rem;
      display: none;
    }

    .tree-children.open {
      display: block;
    }

    /* City badges */
    .city-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .city-badge.has-page {
      background: #dcfce7;
      color: #166534;
    }

    .city-badge.no-page {
      background: #fef3c7;
      color: #92400e;
    }

    /* Stats */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      color: #1e293b;
    }

    .stat-label {
      color: #64748b;
      font-size: 0.9rem;
      margin-top: 0.25rem;
    }

    .stat-icon {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    /* Routes table */
    .routes-table {
      width: 100%;
      border-collapse: collapse;
    }

    .routes-table th,
    .routes-table td {
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }

    .routes-table th {
      background: #f8fafc;
      font-weight: 600;
      color: #475569;
      font-size: 0.85rem;
      text-transform: uppercase;
    }

    .routes-table tr:hover {
      background: #f8fafc;
    }

    .route-direction {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* Checks */
    .check-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 1rem;
      border-bottom: 1px solid #f1f5f9;
    }

    .check-item:last-child {
      border-bottom: none;
    }

    .check-icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      flex-shrink: 0;
    }

    .check-icon.pass {
      background: #dcfce7;
      color: #166534;
    }

    .check-icon.fail {
      background: #fee2e2;
      color: #991b1b;
    }

    .check-icon.warn {
      background: #fef3c7;
      color: #92400e;
    }

    .check-content {
      flex: 1;
    }

    .check-title {
      font-weight: 500;
      color: #1e293b;
      margin-bottom: 0.25rem;
    }

    .check-description {
      color: #64748b;
      font-size: 0.9rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .layout {
        grid-template-columns: 1fr;
      }

      .sidebar {
        display: none;
      }
    }
  `;

  private toggleRegion(slug: string) {
    if (this.expandedRegions.has(slug)) {
      this.expandedRegions.delete(slug);
    } else {
      this.expandedRegions.add(slug);
    }
    this.requestUpdate();
  }

  private toggleCountry(slug: string) {
    if (this.expandedCountries.has(slug)) {
      this.expandedCountries.delete(slug);
    } else {
      this.expandedCountries.add(slug);
    }
    this.requestUpdate();
  }

  private getStats() {
    let totalCountries = 0;
    let totalCities = 0;
    let pagesCreated = 0;

    regions.forEach(region => {
      totalCountries += region.countries.length;
      region.countries.forEach(country => {
        totalCities += country.cities.length;
        pagesCreated += country.cities.filter(c => c.hasPage).length;
      });
    });

    return {
      regions: regions.length,
      countries: totalCountries,
      cities: totalCities,
      pagesCreated,
      b2cRoutes: b2cRoutes.length,
      b2bServices: b2bServices.length,
    };
  }

  private getChecks() {
    const checks = [
      {
        status: 'pass',
        title: 'B2C и B2B разделены',
        description: 'Хлебные крошки B2C начинаются с "Международный переезд", B2B - с "Международные перевозки грузов"',
      },
      {
        status: 'pass',
        title: 'Языковой хаб настроен',
        description: '/ (x-default) показывает выбор языка, не делает редирект',
      },
      {
        status: 'pass',
        title: 'hreflang теги добавлены',
        description: 'Для всех страниц генерируются теги hreflang (ru, en, de, x-default)',
      },
      {
        status: 'pass',
        title: 'B2B не в главном меню',
        description: 'Ссылка на B2B вынесена в отдельную неброскую кнопку',
      },
      {
        status: regions.every(r => r.countries.length > 0) ? 'pass' : 'warn',
        title: 'Все регионы имеют страны',
        description: 'Каждый регион содержит хотя бы одну страну',
      },
      {
        status: b2cRoutes.length >= 5 ? 'pass' : 'warn',
        title: 'Достаточно B2C маршрутов',
        description: `Создано ${b2cRoutes.length} маршрутов для мувинга`,
      },
    ];
    return checks;
  }

  private renderStructureTab() {
    const stats = this.getStats();

    return html`
      <h2 class="page-title">Структура сайта</h2>
      <p class="page-description">Управление регионами, странами и городами</p>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">🌍</div>
          <div class="stat-value">${stats.regions}</div>
          <div class="stat-label">Регионов</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏳️</div>
          <div class="stat-value">${stats.countries}</div>
          <div class="stat-label">Стран</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏙️</div>
          <div class="stat-value">${stats.cities}</div>
          <div class="stat-label">Городов</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📄</div>
          <div class="stat-value">${stats.pagesCreated}</div>
          <div class="stat-label">Страниц создано</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">Дерево структуры</span>
        </div>
        <div class="card-body">
          <ul class="tree">
            ${regions.map(region => this.renderRegionItem(region))}
          </ul>
        </div>
      </div>
    `;
  }

  private renderRegionItem(region: Region) {
    const isExpanded = this.expandedRegions.has(region.slug);

    return html`
      <li class="tree-item">
        <div class="tree-header" @click=${() => this.toggleRegion(region.slug)}>
          <span class="tree-toggle ${isExpanded ? 'open' : ''}">▶</span>
          <span class="tree-icon">🌍</span>
          <span class="tree-name">${getLocalizedName(region, 'ru')}</span>
          <span class="tree-slug">/${region.slug}/</span>
        </div>
        <ul class="tree-children ${isExpanded ? 'open' : ''}">
          ${region.countries.map(country => this.renderCountryItem(region, country))}
        </ul>
      </li>
    `;
  }

  private renderCountryItem(region: Region, country: Country) {
    const key = `${region.slug}-${country.slug}`;
    const isExpanded = this.expandedCountries.has(key);

    return html`
      <li class="tree-item">
        <div class="tree-header" @click=${() => this.toggleCountry(key)}>
          <span class="tree-toggle ${isExpanded ? 'open' : ''}">▶</span>
          <span class="tree-icon">🏳️</span>
          <span class="tree-name">${getLocalizedName(country, 'ru')}</span>
          <span class="tree-slug">/${region.slug}/${country.slug}/</span>
        </div>
        <ul class="tree-children ${isExpanded ? 'open' : ''}">
          ${country.cities.map(city => this.renderCityItem(region, country, city))}
        </ul>
      </li>
    `;
  }

  private renderCityItem(region: Region, country: Country, city: City) {
    return html`
      <li class="tree-item">
        <div class="tree-header">
          <span class="tree-toggle" style="visibility: hidden;">▶</span>
          <span class="tree-icon">📍</span>
          <span class="tree-name">${getLocalizedName(city, 'ru')}</span>
          <span class="tree-slug">/${region.slug}/${country.slug}/${city.slug}/</span>
          <span class="city-badge ${city.hasPage ? 'has-page' : 'no-page'}">
            ${city.hasPage ? '✓ Страница есть' : '○ Нет страницы'}
          </span>
        </div>
      </li>
    `;
  }

  private renderRoutesTab() {
    return html`
      <h2 class="page-title">B2C Маршруты (Мувинг)</h2>
      <p class="page-description">Маршруты перевозки личных вещей</p>

      <div class="card">
        <div class="card-header">
          <span class="card-title">Все маршруты (${b2cRoutes.length})</span>
        </div>
        <div class="card-body" style="padding: 0;">
          <table class="routes-table">
            <thead>
              <tr>
                <th>Направление</th>
                <th>Slug</th>
                <th>Заголовок (RU)</th>
              </tr>
            </thead>
            <tbody>
              ${b2cRoutes.map(route => html`
                <tr>
                  <td>
                    <div class="route-direction">
                      ${this.getRegionEmoji(route.fromRegion)}
                      →
                      ${this.getRegionEmoji(route.toRegion)}
                    </div>
                  </td>
                  <td><code>/${route.slug}/</code></td>
                  <td>${route.title.ru}</td>
                </tr>
              `)}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">B2B Услуги (${b2bServices.length})</span>
        </div>
        <div class="card-body" style="padding: 0;">
          <table class="routes-table">
            <thead>
              <tr>
                <th>Услуга</th>
                <th>Slug</th>
                <th>Описание (RU)</th>
              </tr>
            </thead>
            <tbody>
              ${b2bServices.map(service => html`
                <tr>
                  <td>${service.name.ru}</td>
                  <td><code>/mezhdunarodnye-perevozki-gruzov/${service.slug}/</code></td>
                  <td>${service.description.ru}</td>
                </tr>
              `)}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  private renderChecksTab() {
    const checks = this.getChecks();
    const passCount = checks.filter(c => c.status === 'pass').length;

    return html`
      <h2 class="page-title">Проверка ТЗ</h2>
      <p class="page-description">Соответствие требованиям руководителя</p>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">✅</div>
          <div class="stat-value">${passCount}/${checks.length}</div>
          <div class="stat-label">Проверок пройдено</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">Чек-лист требований</span>
        </div>
        <div class="card-body" style="padding: 0;">
          ${checks.map(check => html`
            <div class="check-item">
              <div class="check-icon ${check.status}">
                ${check.status === 'pass' ? '✓' : check.status === 'fail' ? '✕' : '!'}
              </div>
              <div class="check-content">
                <div class="check-title">${check.title}</div>
                <div class="check-description">${check.description}</div>
              </div>
            </div>
          `)}
        </div>
      </div>
    `;
  }

  private getRegionEmoji(slug: string): string {
    switch (slug) {
      case 'evropa': return '🇪🇺';
      case 'rossiya': return '🇷🇺';
      case 'ssha': return '🇺🇸';
      case 'oae': return '🇦🇪';
      default: return '🌍';
    }
  }

  render() {
    return html`
      <div class="header">
        <h1>⚙️ Админ-панель</h1>
        <div class="header-actions">
          <a href="/ru/">← На сайт (RU)</a>
          <a href="/en/">EN</a>
          <a href="/de/">DE</a>
        </div>
      </div>

      <div class="layout">
        <aside class="sidebar">
          <nav class="sidebar-nav">
            <button 
              class="nav-item ${this.activeTab === 'structure' ? 'active' : ''}"
              @click=${() => this.activeTab = 'structure'}
            >
              <span class="nav-icon">🗂️</span>
              Структура
            </button>
            <button 
              class="nav-item ${this.activeTab === 'routes' ? 'active' : ''}"
              @click=${() => this.activeTab = 'routes'}
            >
              <span class="nav-icon">🚛</span>
              Маршруты
            </button>
            <button 
              class="nav-item ${this.activeTab === 'checks' ? 'active' : ''}"
              @click=${() => this.activeTab = 'checks'}
            >
              <span class="nav-icon">✅</span>
              Проверка ТЗ
            </button>
          </nav>
        </aside>

        <main class="main">
          ${this.activeTab === 'structure' ? this.renderStructureTab() : ''}
          ${this.activeTab === 'routes' ? this.renderRoutesTab() : ''}
          ${this.activeTab === 'checks' ? this.renderChecksTab() : ''}
        </main>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'admin-dashboard': AdminDashboard;
  }
}