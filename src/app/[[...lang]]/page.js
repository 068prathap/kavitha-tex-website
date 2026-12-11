import Image from 'next/image';
import EnquiryForm from '@/components/EnquiryForm/EnquiryForm';
import LanguageMenu from '@/components/LanguageMenu/LanguageMenu';
import en from '@/dictionaries/en';
import {
  ADDRESS_LINES,
  EMAIL,
  GSTIN,
  MAPS_URL,
  PHONE,
  PHONE_LABEL,
  WHATSAPP_ICON_PATH,
  WHATSAPP_URL,
  whatsappLink,
} from '@/lib/constants';
import { getDictionary, getLocale } from '@/lib/i18n';
import btn from '@/styles/button.module.css';
import styles from './page.module.css';

const NAV_IDS = ['products', 'process', 'supply', 'why'];

const PRODUCT_PHOTOS = ['/images/standard-border.webp', '/images/thalapathy-border.webp'];

const AUDIENCE_IDS = ['dealers', 'shops'];

const REASON_ICONS = [
  { icon: <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 21.5 7.1 18.2l.9-5.5-4-3.9L9.5 8z" /> },
  {
    icon: (
      <>
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  { icon: <path d="M4 7h16M4 12h16M4 17h16" /> },
  { icon: <path d="M20 7L9 18l-5-5" /> },
  {
    icon: (
      <>
        <path d="M9 12l2 2 4-4" />
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      </>
    ),
  },
  {
    icon: (
      <>
        <path d="M12 8v8M8 12h8" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
  },
];

const CHANNELS = [
  {
    key: 'call',
    value: PHONE_LABEL,
    href: `tel:${PHONE}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
  {
    key: 'whatsapp',
    value: PHONE_LABEL,
    href: WHATSAPP_URL,
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={WHATSAPP_ICON_PATH} />
      </svg>
    ),
  },
  {
    key: 'email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

const FORM_VALUES = { buyer: en.form.buyerTypes, product: en.form.productTypes };

const logo = (
  <svg className={styles.mark} viewBox="0 0 100 100" aria-hidden="true">
    <rect x="4" y="4" width="92" height="92" rx="22" fill="#1f3a5f" />
    <rect x="29" y="20" width="9" height="60" rx="4.5" fill="#f7f5ee" />
    <rect x="45.5" y="20" width="9" height="60" rx="4.5" fill="#f7f5ee" />
    <rect x="62" y="20" width="9" height="60" rx="4.5" fill="#f7f5ee" />
    <rect x="20" y="29" width="60" height="9" rx="4.5" fill="#c9a24a" />
    <rect x="20" y="45.5" width="60" height="9" rx="4.5" fill="#c9a24a" />
    <rect x="20" y="62" width="60" height="9" rx="4.5" fill="#c9a24a" />
    <rect x="29" y="29" width="9" height="9" rx="2" fill="#f7f5ee" />
    <rect x="62" y="29" width="9" height="9" rx="2" fill="#f7f5ee" />
    <rect x="45.5" y="45.5" width="9" height="9" rx="2" fill="#f7f5ee" />
    <rect x="29" y="62" width="9" height="9" rx="2" fill="#f7f5ee" />
    <rect x="62" y="62" width="9" height="9" rx="2" fill="#f7f5ee" />
  </svg>
);

const whatsappIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={WHATSAPP_ICON_PATH} />
  </svg>
);

const checkIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <path d="M4 12l5 5L20 6" />
  </svg>
);

const pinIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

function buildSchema(description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Manufacturer',
    name: 'S. Kavitha Tex',
    description,
    telephone: '+91-90950-57113',
    email: EMAIL,
    taxID: GSTIN,
    openingHours: 'Mo-Su 00:00-23:59',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'St. No.7, 265/7, Suriyampalayam (P.O)',
      addressLocality: 'Tiruchengode',
      addressRegion: 'Tamil Nadu',
      postalCode: '637209',
      addressCountry: 'IN',
    },
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Standard border pure cotton gamcha towel' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Thalapathy border pure cotton gamcha towel' } },
    ],
  };
}

async function Home({ params }) {
  const { lang } = await params;
  const locale = getLocale(lang);
  const t = getDictionary(locale);
  const navLinks = NAV_IDS.map((id) => ({ href: `#${id}`, label: t.header.nav[id] }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema(t.meta.description)) }}
      />

      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.nav}`}>
          <a className={styles.brand} href="#top" aria-label={t.header.home}>
            {logo}
            <span>
              <span className={styles.brandName}>S. KAVITHA TEX</span>
              <br />
              <span className={styles.brandSub}>{t.header.brandSub}</span>
            </span>
          </a>
          <nav className={styles.links}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#contact">{t.header.nav.contact}</a>
          </nav>
          <LanguageMenu locale={locale} label={t.header.language} />
          <a className={`${btn.btn} ${btn.whatsapp} ${styles.headerCta}`} href={WHATSAPP_URL} target="_blank" rel="noopener">
            {whatsappIcon}
            <span className={styles.headerCtaLabel}>WhatsApp</span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div>
              <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
              <h1 className={styles.heroTitle}>
                {t.hero.titleStart}
                <span>{t.hero.titleHighlight}</span>
                {t.hero.titleEnd}
              </h1>
              <p className={styles.heroLede}>{t.hero.lede}</p>
              <div className={styles.heroActions}>
                <a
                  className={`${btn.btn} ${btn.whatsapp}`}
                  href={whatsappLink(en.hero.whatsappMessage)}
                  target="_blank"
                  rel="noopener"
                >
                  {whatsappIcon}
                  {t.hero.cta}
                </a>
                <a className={`${btn.btn} ${btn.ghost}`} href="#products">
                  {t.hero.secondary}
                </a>
              </div>
              <div className={styles.heroMeta}>
                {t.hero.highlights.map((item) => (
                  <span key={item}>
                    <span className={styles.dot} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.heroArt}>
              <Image
                src="/images/hero.webp"
                alt={t.hero.alt}
                fill
                preload
                sizes="(min-width: 880px) 420px, 100vw"
                className={styles.heroPhoto}
              />
              <span className={styles.heroArtLabel}>{t.hero.label}</span>
            </div>
          </div>
        </section>

        <div className={styles.trust}>
          <div className={styles.trustRow}>
            {t.trust.map((point) => (
              <div key={point.title} className={styles.trustCell}>
                <div className={styles.trustTitle}>{point.title}</div>
                <div className={styles.trustText}>{point.text}</div>
              </div>
            ))}
          </div>
        </div>

        <section className={styles.section} id="products">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{t.products.eyebrow}</p>
              <h2 className={styles.sectionTitle}>{t.products.title}</h2>
              <p className={styles.sectionText}>{t.products.text}</p>
            </div>
            <div className={styles.cards}>
              {t.products.items.map((product, index) => (
                <article key={product.name} className={styles.card}>
                  <div className={styles.cardArt}>
                    <Image
                      src={PRODUCT_PHOTOS[index]}
                      alt={product.alt}
                      fill
                      sizes="(min-width: 768px) 560px, 100vw"
                      className={styles.cardPhoto}
                    />
                    <span className={styles.tag}>{product.tag}</span>
                  </div>
                  <div className={styles.cardBody}>
                    <h3>{product.name}</h3>
                    <p>{product.text}</p>
                    <div className={styles.specs}>
                      {product.specs.map((spec) => (
                        <span key={spec} className={styles.chip}>
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.alt}`} id="process">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{t.process.eyebrow}</p>
              <h2 className={styles.sectionTitle}>{t.process.title}</h2>
              <p className={styles.sectionText}>{t.process.text}</p>
            </div>
            <ol className={styles.steps}>
              {t.process.steps.map((step, index) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section} id="supply">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{t.supply.eyebrow}</p>
              <h2 className={styles.sectionTitle}>{t.supply.title}</h2>
            </div>
            <div className={styles.split}>
              {AUDIENCE_IDS.map((id) => (
                <div key={id} className={`${styles.audience} ${styles[id]}`}>
                  <span className={styles.badge}>{t.supply[id].badge}</span>
                  <h3>{t.supply[id].title}</h3>
                  <ul>
                    {t.supply[id].points.map((point) => (
                      <li key={point}>
                        {checkIcon}
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.alt}`} id="why">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>{t.why.eyebrow}</p>
              <h2 className={styles.sectionTitle}>{t.why.title}</h2>
            </div>
            <div className={styles.whyGrid}>
              {t.why.reasons.map((reason, index) => (
                <div key={reason.title} className={styles.whyItem}>
                  <svg
                    className={styles.whyIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    {REASON_ICONS[index].icon}
                  </svg>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.contact}`} id="contact">
          <div className={`${styles.wrap} ${styles.contactGrid}`}>
            <div>
              <p className={`${styles.eyebrow} ${styles.contactEyebrow}`}>{t.contact.eyebrow}</p>
              <h2 className={styles.contactTitle}>{t.contact.title}</h2>
              <p className={styles.contactLede}>{t.contact.lede}</p>
              <div className={styles.channels}>
                {CHANNELS.map((channel) => (
                  <div key={channel.key} className={styles.channel}>
                    <span className={styles.channelIcon}>{channel.icon}</span>
                    <span>
                      <span className={styles.channelKey}>{t.contact[channel.key]}</span>
                      <br />
                      <a
                        className={styles.channelValue}
                        href={channel.href}
                        {...(channel.external && { target: '_blank', rel: 'noopener' })}
                      >
                        {channel.value}
                      </a>
                    </span>
                  </div>
                ))}
                <div className={styles.channel}>
                  <span className={styles.channelIcon}>{pinIcon}</span>
                  <span>
                    <span className={styles.channelKey}>{t.contact.visit}</span>
                    <br />
                    <span className={`${styles.channelValue} ${styles.address}`}>
                      {ADDRESS_LINES[0]}
                      <br />
                      {ADDRESS_LINES[1]}
                    </span>
                  </span>
                </div>
              </div>
              <a
                className={`${btn.btn} ${btn.onDark} ${styles.directions}`}
                href={MAPS_URL}
                target="_blank"
                rel="noopener"
              >
                {t.contact.directions}
              </a>
            </div>
            <EnquiryForm text={t.form} values={FORM_VALUES} />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerGrid}`}>
          <div>
            <div className={styles.footerBrand}>
              {logo}
              <span>
                <span className={styles.brandName}>S. KAVITHA TEX</span>
                <br />
                <span className={`${styles.brandSub} ${styles.tamil}`} lang="ta">
                  திருச்செங்கோடு, தமிழ்நாடு
                </span>
              </span>
            </div>
            <p className={styles.about}>{t.footer.about}</p>
            <p className={styles.gst}>GSTIN&nbsp;·&nbsp;{GSTIN}</p>
          </div>
          <div>
            <h4>{t.footer.explore}</h4>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div>
            <h4>{t.footer.contact}</h4>
            <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener">
              {t.footer.whatsapp}
            </a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <address>
              {ADDRESS_LINES[0]}
              <br />
              {ADDRESS_LINES[1]}
            </address>
          </div>
        </div>
        <div className={`${styles.wrap} ${styles.footerBottom}`}>
          <span>
            © {new Date().getFullYear()} S. Kavitha Tex. {t.footer.rights}
          </span>
          <span>{t.footer.hours}</span>
        </div>
      </footer>
    </>
  );
}

export default Home;
