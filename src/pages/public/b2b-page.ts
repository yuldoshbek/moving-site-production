import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { Language, b2bServices, getLocalizedName } from '../../data/site-structure';
import '../../components/shared/breadcrumbs';
import '../../components/shared/ui-button';

/**
 * Страница B2B - Международные перевозки грузов
 * 
 * ВАЖНО по ТЗ:
 * - Это ОТДЕЛЬНЫЙ ствол от B2C (мувинга)!
 * - Хлебные крошки НЕ включают "Международный переезд"
 * - URL: /ru/mezhdunarodnye-perevozki-gruzov/
 * - Слово "грузы" ОБЯЗАТЕЛЬНО
 */
@customElement('b2b-page')
export class B2BPage extends LitElement {
  @property({ type: String }) lang: Language = 'ru';
  @property({ type: String }) serviceSlug = '';

  static styles = css`
    :host {
      display: block;
    }

    /* Hero секция для B2B - отличается от B2C дизайном */
    .hero {
      background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
      color: white;
      padding: 3rem 0;
    }

    .container {
      max-width: var(--container-width, 1280px);
      margin: 0 auto;
      padding: 0 2rem;
    }

    /* Переопределяем стили хлебных крошек для темного фона */
    .hero site-breadcrumbs {
      --color-text-secondary: rgba(255, 255, 255, 0.7);
      --color-primary: #60a5fa;
      --color-text: white;
      --color-border: rgba(255, 255, 255, 0.3);
    }

    .hero h1 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      font-weight: 700;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.85);
      margin-bottom: 2rem;
      max-width: 600px;
    }

    .b2b-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(59, 130, 246, 0.2);
      color: #60a5fa;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 500;
      margin-bottom: 1.5rem;
    }

    /* Сетка услуг */
    .services-section {
      padding: 4rem 0;
      background: var(--color-bg-secondary, #f9fafb);
    }

    .services-section h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 3rem;
      color: var(--color-text);
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .service-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      text-decoration: none;
      color: inherit;
      display: block;
    }

    .service-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }

    .service-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .service-card h3 {
      font-size: 1.25rem;
      color: var(--color-text);
      margin-bottom: 0.5rem;
    }

    .service-card p {
      color: var(--color-text-secondary);
      font-size: 0.95rem;
      line-height: 1.5;
    }

    /* Секция преимуществ B2B */
    .advantages {
      padding: 4rem 0;
      background: white;
    }

    .advantages h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 3rem;
    }

    .advantages-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .advantage {
      text-align: center;
    }

    .advantage-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .advantage h3 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
      color: var(--color-text);
    }

    .advantage p {
      color: var(--color-text-secondary);
      font-size: 0.9rem;
    }

    /* CTA секция */
    .cta-section {
      padding: 4rem 0;
      background: #1e293b;
      color: white;
      text-align: center;
    }

    .cta-section h2 {
      font-size: 2rem;
      margin-bottom: 1rem;
    }

    .cta-section p {
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 2rem;
    }

    @media (max-width: 768px) {
      .hero h1 {
        font-size: 1.75rem;
      }

      .hero-subtitle {
        font-size: 1rem;
      }
    }
  `;

  private getServiceIcon(slug: string): string {
    switch (slug) {
      case 'kontejnernye-perevozki': return '🚢';
      case 'aviaperevozki': return '✈️';
      case 'negabarit': return '🏗️';
      case 'oborudovanie': return '⚙️';
      default: return '📦';
    }
  }

  private getTexts() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';
    
    return {
      badge: isRu ? 'Для корпоративных клиентов' : isEn ? 'For Business Clients' : 'Für Geschäftskunden',
      title: isRu ? 'Международные перевозки грузов' : isEn ? 'International Cargo Transportation' : 'Internationale Frachtbeförderung',
      subtitle: isRu 
        ? 'Комплексные логистические решения для бизнеса. Контейнерные, авиа и автомобильные перевозки.' 
        : isEn 
          ? 'Comprehensive logistics solutions for business. Container, air and road freight.' 
          : 'Umfassende Logistiklösungen für Unternehmen. Container-, Luft- und Straßenfracht.',
      servicesTitle: isRu ? 'Наши услуги' : isEn ? 'Our Services' : 'Unsere Dienstleistungen',
      advantagesTitle: isRu ? 'Преимущества для бизнеса' : isEn ? 'Business Advantages' : 'Geschäftsvorteile',
      ctaTitle: isRu ? 'Нужна консультация?' : isEn ? 'Need a Consultation?' : 'Beratung benötigt?',
      ctaSubtitle: isRu 
        ? 'Наши специалисты подберут оптимальное решение для вашего груза' 
        : isEn 
          ? 'Our specialists will find the optimal solution for your cargo'
          : 'Unsere Spezialisten finden die optimale Lösung für Ihre Fracht',
      ctaButton: isRu ? 'Получить предложение' : isEn ? 'Get Quote' : 'Angebot anfordern',
    };
  }

  private getAdvantages() {
    const isRu = this.lang === 'ru';
    const isEn = this.lang === 'en';

    return [
      {
        icon: '📊',
        title: isRu ? 'Прозрачные тарифы' : isEn ? 'Transparent Rates' : 'Transparente Tarife',
        desc: isRu ? 'Все расходы озвучиваем заранее' : isEn ? 'All costs disclosed upfront' : 'Alle Kosten im Voraus offengelegt',
      },
      {
        icon: '🔒',
        title: isRu ? 'Страхование груза' : isEn ? 'Cargo Insurance' : 'Frachtversicherung',
        desc: isRu ? 'Полная страховка от всех рисков' : isEn ? 'Full coverage against all risks' : 'Vollständige Risikoabdeckung',
      },
      {
        icon: '📞',
        title: isRu ? 'Персональный менеджер' : isEn ? 'Personal Manager' : 'Persönlicher Manager',
        desc: isRu ? 'Один контакт на весь проект' : isEn ? 'One contact for the whole project' : 'Ein Ansprechpartner für das gesamte Projekt',
      },
      {
        icon: '📈',
        title: isRu ? 'Отслеживание онлайн' : isEn ? 'Online Tracking' : 'Online-Verfolgung',
        desc: isRu ? 'Статус груза в реальном времени' : isEn ? 'Real-time cargo status' : 'Echtzeit-Frachtstatus',
      },
    ];
  }

  render() {
    const texts = this.getTexts();
    const advantages = this.getAdvantages();
    const langPrefix = `/${this.lang}`;

    return html`
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <site-breadcrumbs 
            type="b2b" 
            .lang=${this.lang}
          ></site-breadcrumbs>

          <div class="b2b-badge">🏢 ${texts.badge}</div>
          
          <h1>${texts.title}</h1>
          <p class="hero-subtitle">${texts.subtitle}</p>

          <ui-button variant="primary" href="${langPrefix}/mezhdunarodnye-perevozki-gruzov/kontakt/">
            ${texts.ctaButton}
          </ui-button>
        </div>
      </section>

      <!-- Services Section -->
      <section class="services-section">
        <div class="container">
          <h2>${texts.servicesTitle}</h2>
          
          <div class="services-grid">
            ${b2bServices.map(service => html`
              <a 
                href="${langPrefix}/mezhdunarodnye-perevozki-gruzov/${service.slug}/" 
                class="service-card"
              >
                <div class="service-icon">${this.getServiceIcon(service.slug)}</div>
                <h3>${getLocalizedName(service, this.lang)}</h3>
                <p>${service.description[this.lang]}</p>
              </a>
            `)}
          </div>
        </div>
      </section>

      <!-- Advantages Section -->
      <section class="advantages">
        <div class="container">
          <h2>${texts.advantagesTitle}</h2>
          
          <div class="advantages-grid">
            ${advantages.map(adv => html`
              <div class="advantage">
                <div class="advantage-icon">${adv.icon}</div>
                <h3>${adv.title}</h3>
                <p>${adv.desc}</p>
              </div>
            `)}
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="container">
          <h2>${texts.ctaTitle}</h2>
          <p>${texts.ctaSubtitle}</p>
          <ui-button variant="primary" href="${langPrefix}/mezhdunarodnye-perevozki-gruzov/kontakt/">
            ${texts.ctaButton}
          </ui-button>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'b2b-page': B2BPage;
  }
}
