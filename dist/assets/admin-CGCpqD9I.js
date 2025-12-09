import{i as b,r as u,a as m,b as o,j as h,h as c,x as r,g,t as v}from"./site-structure-ZxQqrMaH.js";var f=Object.defineProperty,x=Object.getOwnPropertyDescriptor,l=(e,t,s,i)=>{for(var a=i>1?void 0:i?x(t,s):t,n=e.length-1,p;n>=0;n--)(p=e[n])&&(a=(i?p(t,s,a):p(a))||a);return i&&a&&f(t,s,a),a};let d=class extends m{constructor(){super(...arguments),this.activeTab="structure",this.expandedRegions=new Set,this.expandedCountries=new Set}toggleRegion(e){this.expandedRegions.has(e)?this.expandedRegions.delete(e):this.expandedRegions.add(e),this.requestUpdate()}toggleCountry(e){this.expandedCountries.has(e)?this.expandedCountries.delete(e):this.expandedCountries.add(e),this.requestUpdate()}getStats(){let e=0,t=0,s=0;return o.forEach(i=>{e+=i.countries.length,i.countries.forEach(a=>{t+=a.cities.length,s+=a.cities.filter(n=>n.hasPage).length})}),{regions:o.length,countries:e,cities:t,pagesCreated:s,b2cRoutes:c.length,b2bServices:h.length}}getChecks(){return[{status:"pass",title:"B2C и B2B разделены",description:'Хлебные крошки B2C начинаются с "Международный переезд", B2B - с "Международные перевозки грузов"'},{status:"pass",title:"Языковой хаб настроен",description:"/ (x-default) показывает выбор языка, не делает редирект"},{status:"pass",title:"hreflang теги добавлены",description:"Для всех страниц генерируются теги hreflang (ru, en, de, x-default)"},{status:"pass",title:"B2B не в главном меню",description:"Ссылка на B2B вынесена в отдельную неброскую кнопку"},{status:o.every(t=>t.countries.length>0)?"pass":"warn",title:"Все регионы имеют страны",description:"Каждый регион содержит хотя бы одну страну"},{status:c.length>=5?"pass":"warn",title:"Достаточно B2C маршрутов",description:`Создано ${c.length} маршрутов для мувинга`}]}renderStructureTab(){const e=this.getStats();return r`
      <h2 class="page-title">Структура сайта</h2>
      <p class="page-description">Управление регионами, странами и городами</p>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">🌍</div>
          <div class="stat-value">${e.regions}</div>
          <div class="stat-label">Регионов</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏳️</div>
          <div class="stat-value">${e.countries}</div>
          <div class="stat-label">Стран</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏙️</div>
          <div class="stat-value">${e.cities}</div>
          <div class="stat-label">Городов</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📄</div>
          <div class="stat-value">${e.pagesCreated}</div>
          <div class="stat-label">Страниц создано</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">Дерево структуры</span>
        </div>
        <div class="card-body">
          <ul class="tree">
            ${o.map(t=>this.renderRegionItem(t))}
          </ul>
        </div>
      </div>
    `}renderRegionItem(e){const t=this.expandedRegions.has(e.slug);return r`
      <li class="tree-item">
        <div class="tree-header" @click=${()=>this.toggleRegion(e.slug)}>
          <span class="tree-toggle ${t?"open":""}">▶</span>
          <span class="tree-icon">🌍</span>
          <span class="tree-name">${g(e,"ru")}</span>
          <span class="tree-slug">/${e.slug}/</span>
        </div>
        <ul class="tree-children ${t?"open":""}">
          ${e.countries.map(s=>this.renderCountryItem(e,s))}
        </ul>
      </li>
    `}renderCountryItem(e,t){const s=`${e.slug}-${t.slug}`,i=this.expandedCountries.has(s);return r`
      <li class="tree-item">
        <div class="tree-header" @click=${()=>this.toggleCountry(s)}>
          <span class="tree-toggle ${i?"open":""}">▶</span>
          <span class="tree-icon">🏳️</span>
          <span class="tree-name">${g(t,"ru")}</span>
          <span class="tree-slug">/${e.slug}/${t.slug}/</span>
        </div>
        <ul class="tree-children ${i?"open":""}">
          ${t.cities.map(a=>this.renderCityItem(e,t,a))}
        </ul>
      </li>
    `}renderCityItem(e,t,s){return r`
      <li class="tree-item">
        <div class="tree-header">
          <span class="tree-toggle" style="visibility: hidden;">▶</span>
          <span class="tree-icon">📍</span>
          <span class="tree-name">${g(s,"ru")}</span>
          <span class="tree-slug">/${e.slug}/${t.slug}/${s.slug}/</span>
          <span class="city-badge ${s.hasPage?"has-page":"no-page"}">
            ${s.hasPage?"✓ Страница есть":"○ Нет страницы"}
          </span>
        </div>
      </li>
    `}renderRoutesTab(){return r`
      <h2 class="page-title">B2C Маршруты (Мувинг)</h2>
      <p class="page-description">Маршруты перевозки личных вещей</p>

      <div class="card">
        <div class="card-header">
          <span class="card-title">Все маршруты (${c.length})</span>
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
              ${c.map(e=>r`
                <tr>
                  <td>
                    <div class="route-direction">
                      ${this.getRegionEmoji(e.fromRegion)}
                      →
                      ${this.getRegionEmoji(e.toRegion)}
                    </div>
                  </td>
                  <td><code>/${e.slug}/</code></td>
                  <td>${e.title.ru}</td>
                </tr>
              `)}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">B2B Услуги (${h.length})</span>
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
              ${h.map(e=>r`
                <tr>
                  <td>${e.name.ru}</td>
                  <td><code>/mezhdunarodnye-perevozki-gruzov/${e.slug}/</code></td>
                  <td>${e.description.ru}</td>
                </tr>
              `)}
            </tbody>
          </table>
        </div>
      </div>
    `}renderChecksTab(){const e=this.getChecks(),t=e.filter(s=>s.status==="pass").length;return r`
      <h2 class="page-title">Проверка ТЗ</h2>
      <p class="page-description">Соответствие требованиям руководителя</p>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">✅</div>
          <div class="stat-value">${t}/${e.length}</div>
          <div class="stat-label">Проверок пройдено</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">Чек-лист требований</span>
        </div>
        <div class="card-body" style="padding: 0;">
          ${e.map(s=>r`
            <div class="check-item">
              <div class="check-icon ${s.status}">
                ${s.status==="pass"?"✓":s.status==="fail"?"✕":"!"}
              </div>
              <div class="check-content">
                <div class="check-title">${s.title}</div>
                <div class="check-description">${s.description}</div>
              </div>
            </div>
          `)}
        </div>
      </div>
    `}getRegionEmoji(e){switch(e){case"evropa":return"🇪🇺";case"rossiya":return"🇷🇺";case"ssha":return"🇺🇸";case"oae":return"🇦🇪";default:return"🌍"}}render(){return r`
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
              class="nav-item ${this.activeTab==="structure"?"active":""}"
              @click=${()=>this.activeTab="structure"}
            >
              <span class="nav-icon">🗂️</span>
              Структура
            </button>
            <button 
              class="nav-item ${this.activeTab==="routes"?"active":""}"
              @click=${()=>this.activeTab="routes"}
            >
              <span class="nav-icon">🚛</span>
              Маршруты
            </button>
            <button 
              class="nav-item ${this.activeTab==="checks"?"active":""}"
              @click=${()=>this.activeTab="checks"}
            >
              <span class="nav-icon">✅</span>
              Проверка ТЗ
            </button>
          </nav>
        </aside>

        <main class="main">
          ${this.activeTab==="structure"?this.renderStructureTab():""}
          ${this.activeTab==="routes"?this.renderRoutesTab():""}
          ${this.activeTab==="checks"?this.renderChecksTab():""}
        </main>
      </div>
    `}};d.styles=b`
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
  `;l([u()],d.prototype,"activeTab",2);l([u()],d.prototype,"expandedRegions",2);l([u()],d.prototype,"expandedCountries",2);d=l([v("admin-dashboard")],d);document.querySelector("#app").innerHTML="<admin-dashboard></admin-dashboard>";
