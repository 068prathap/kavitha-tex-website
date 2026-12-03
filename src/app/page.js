import Image from 'next/image';
import EnquiryForm from '@/components/EnquiryForm/EnquiryForm';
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
import btn from '@/styles/button.module.css';
import styles from './page.module.css';

const NAV_LINKS = [
  { href: '#products', label: 'Products' },
  { href: '#process', label: 'How we work' },
  { href: '#supply', label: 'Who we supply' },
  { href: '#why', label: 'Why us' },
];

const HIGHLIGHTS = ['100% pure cotton', 'Bulk & retail supply', 'White & dyed options', 'GST registered'];

const TRUST_POINTS = [
  { title: 'Mill direct', text: 'No middlemen — factory pricing' },
  { title: 'Bulk + Retail', text: 'Dealers & shops both supplied' },
  { title: 'White or Dyed', text: 'Both borders, your choice of colour' },
  { title: 'Open 24 hours', text: 'Production & enquiries welcome' },
];

const PRODUCTS = [
  {
    tag: 'Standard border',
    name: 'Standard border gamcha',
    text: 'Pure cotton gamcha with a clean, simple border — versatile and understated, an everyday favourite. Available in multiple border colours, with a white or dyed body.',
    specs: ['100% cotton', 'Multiple border colours', 'White or dyed body'],
    photo: '/images/standard-border.webp',
    alt: 'Red, white and yellow pure cotton gamcha towels with dark green, maroon and dark blue standard stripe borders, hanging on a wooden rod',
  },
  {
    tag: 'Thalapathy border',
    name: 'Thalapathy border gamcha',
    text: 'Pure cotton gamcha with a rich, patterned multi-colour border — bold, festive and made to stand out. Available in multiple border colours, with a white or dyed body.',
    specs: ['100% cotton', 'Patterned border', 'White or dyed body'],
    photo: '/images/thalapathy-border.webp',
    alt: 'White, yellow and orange pure cotton gamcha towels with maroon and dark green Thalapathy jacquard borders and gold diamond weave, hanging on a wooden rod',
  },
];

const STEPS = [
  { title: 'Yarn', text: 'We source pure cotton yarn and check it for strength and count before it reaches the loom.' },
  {
    title: 'Weaving',
    text: 'Yarn is woven into gamcha with a plain standard border or the patterned Thalapathy border, in a range of border colours.',
  },
  {
    title: 'Dyeing',
    text: 'Colour-fast dyeing when you want a dyed body — done in-house for reliable, repeatable shades.',
  },
  { title: 'Cutting', text: 'Each towel is cut cleanly at its woven border, so the border stays whole end to end.' },
  {
    title: 'Packing',
    text: 'Towels are counted, packed and — if you like — branded, ready for your shop or warehouse.',
  },
];

const AUDIENCES = [
  {
    id: 'dealers',
    badge: 'Dealers & wholesalers',
    title: 'Buy in bulk, mill-direct',
    points: [
      'Standard & Thalapathy borders in volume',
      'Mill-direct wholesale pricing',
      'Steady, consistent quality for repeat orders',
      'White or dyed — packed your way',
    ],
  },
  {
    id: 'shops',
    badge: 'Shops & retailers',
    title: 'Buy ready to sell',
    points: [
      'Dyed, cut and packed gamcha towels',
      'Straight from the maker — better margins',
      'Choose Standard or Thalapathy, white or dyed',
      'Friendly to smaller, growing orders',
    ],
  },
];

const REASONS = [
  {
    title: '100% pure cotton',
    text: 'Soft, absorbent and durable — no blends, no shortcuts on the yarn.',
    icon: <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 21.5 7.1 18.2l.9-5.5-4-3.9L9.5 8z" />,
  },
  {
    title: 'Straight from the mill',
    text: 'You buy from the maker, so pricing stays keen and quality stays in our hands.',
    icon: (
      <>
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  {
    title: 'Dye & pack in-house',
    text: 'Finishing under one roof means fewer hands, faster turnarounds and consistent results.',
    icon: <path d="M4 7h16M4 12h16M4 17h16" />,
  },
  {
    title: 'Reliable bulk output',
    text: 'Set up for volume — dependable lead times on large and repeat orders.',
    icon: <path d="M20 7L9 18l-5-5" />,
  },
  {
    title: 'GST registered',
    text: 'Proper tax invoicing for clean, professional business paperwork.',
    icon: (
      <>
        <path d="M9 12l2 2 4-4" />
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      </>
    ),
  },
  {
    title: 'Custom & private label',
    text: 'White or dyed, with the colours and branding you need for repeat orders.',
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
    label: 'Call',
    value: PHONE_LABEL,
    href: `tel:${PHONE}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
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
    label: 'Email',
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

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Manufacturer',
  name: 'S. Kavitha Tex',
  description:
    'Pure cotton gamcha towel manufacturer in Tiruchengode, Tamil Nadu. Weaving, dyeing and packing of Standard border and Thalapathy border cotton gamcha towels for dealers, shops and retailers.',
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

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.nav}`}>
          <a className={styles.brand} href="#top" aria-label="S. Kavitha Tex home">
            {logo}
            <span>
              <span className={styles.brandName}>S. KAVITHA TEX</span>
              <br />
              <span className={styles.brandSub}>Cotton Gamcha Mill</span>
            </span>
          </a>
          <nav className={styles.links}>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#contact">Contact</a>
          </nav>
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
              <p className={styles.eyebrow}>Manufacturer · Tiruchengode, Tamil Nadu</p>
              <h1 className={styles.heroTitle}>
                Pure cotton <span>gamcha towels</span>, woven at the mill.
              </h1>
              <p className={styles.heroLede}>
                Standard-border and Thalapathy-border gamcha towels — woven, dyed and packed in-house, supplied to
                dealers and retailers.
              </p>
              <div className={styles.heroActions}>
                <a
                  className={`${btn.btn} ${btn.whatsapp}`}
                  href={whatsappLink("Hi S. Kavitha Tex, I'd like an enquiry about cotton gamcha towels.")}
                  target="_blank"
                  rel="noopener"
                >
                  {whatsappIcon}
                  Enquire on WhatsApp
                </a>
                <a className={`${btn.btn} ${btn.ghost}`} href="#products">
                  View products
                </a>
              </div>
              <div className={styles.heroMeta}>
                {HIGHLIGHTS.map((item) => (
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
                alt="White Thalapathy border gamcha with maroon and green jacquard borders and red Standard border gamcha with green stripes, hanging on a wooden rod"
                fill
                preload
                sizes="(min-width: 880px) 420px, 100vw"
                className={styles.heroPhoto}
              />
              <span className={styles.heroArtLabel}>Standard &amp; Thalapathy borders</span>
            </div>
          </div>
        </section>

        <div className={styles.trust}>
          <div className={styles.trustRow}>
            {TRUST_POINTS.map((point) => (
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
              <p className={styles.eyebrow}>What we make</p>
              <h2 className={styles.sectionTitle}>Two signature gamcha towels</h2>
              <p className={styles.sectionText}>
                Both woven from 100% pure cotton and available in natural white or dyed colours — supplied to dealers
                and retailers alike.
              </p>
            </div>
            <div className={styles.cards}>
              {PRODUCTS.map((product) => (
                <article key={product.name} className={styles.card}>
                  <div className={styles.cardArt}>
                    <Image
                      src={product.photo}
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
              <p className={styles.eyebrow}>How we work</p>
              <h2 className={styles.sectionTitle}>Yarn to packed towel, under one roof</h2>
              <p className={styles.sectionText}>
                Every step happens with us — so quality stays consistent and you deal with one manufacturer, start to
                finish.
              </p>
            </div>
            <ol className={styles.steps}>
              {STEPS.map((step, index) => (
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
              <p className={styles.eyebrow}>Who we supply</p>
              <h2 className={styles.sectionTitle}>Two ways to buy — pick what fits you</h2>
            </div>
            <div className={styles.split}>
              {AUDIENCES.map((audience) => (
                <div key={audience.id} className={`${styles.audience} ${styles[audience.id]}`}>
                  <span className={styles.badge}>{audience.badge}</span>
                  <h3>{audience.title}</h3>
                  <ul>
                    {audience.points.map((point) => (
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
              <p className={styles.eyebrow}>Why S. Kavitha Tex</p>
              <h2 className={styles.sectionTitle}>A mill you can rely on, order after order</h2>
            </div>
            <div className={styles.whyGrid}>
              {REASONS.map((reason) => (
                <div key={reason.title} className={styles.whyItem}>
                  <svg
                    className={styles.whyIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    {reason.icon}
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
              <p className={`${styles.eyebrow} ${styles.contactEyebrow}`}>Get in touch</p>
              <h2 className={styles.contactTitle}>Let&apos;s talk about your order</h2>
              <p className={styles.contactLede}>
                Whether you need bulk stock or shop-ready towels, send us the details and we&apos;ll come back with
                colours, pricing and lead time.
              </p>
              <div className={styles.channels}>
                {CHANNELS.map((channel) => (
                  <div key={channel.label} className={styles.channel}>
                    <span className={styles.channelIcon}>{channel.icon}</span>
                    <span>
                      <span className={styles.channelKey}>{channel.label}</span>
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
                    <span className={styles.channelKey}>Visit the mill</span>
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
                Get directions →
              </a>
            </div>
            <EnquiryForm />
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
            <p className={styles.about}>
              Pure cotton gamcha towel manufacturer — weaving, dyeing and packing under one roof.
            </p>
            <p className={styles.gst}>GSTIN&nbsp;·&nbsp;{GSTIN}</p>
          </div>
          <div>
            <h4>Explore</h4>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener">
              WhatsApp us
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
          <span>© {new Date().getFullYear()} S. Kavitha Tex. All rights reserved.</span>
          <span>Open 24 hours · Tiruchengode, Tamil Nadu</span>
        </div>
      </footer>
    </>
  );
}
