'use client';

import { useEffect, useRef } from 'react';
import { LANGUAGES } from '@/lib/i18n';
import styles from './LanguageMenu.module.css';

const globeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
  </svg>
);

const chevronIcon = (
  <svg className={styles.langChevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

function LanguageMenu({ locale, label }) {
  const menuRef = useRef(null);
  const current = LANGUAGES.find((language) => language.locale === locale);

  useEffect(() => {
    const menu = menuRef.current;

    function handlePointerDown(e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <details ref={menuRef} className={styles.langMenu}>
      <summary aria-label={label}>
        {globeIcon}
        <span className={styles.langShort}>{current.short}</span>
        <span className={styles.langFull}>{current.label}</span>
        {chevronIcon}
      </summary>
      <div className={styles.langList}>
        {LANGUAGES.map((language) => (
          <a
            key={language.locale}
            href={language.path}
            hrefLang={language.locale}
            lang={language.locale}
            aria-current={language.locale === locale ? 'page' : undefined}
            className={styles.langOption}
          >
            {language.label}
          </a>
        ))}
      </div>
    </details>
  );
}

export default LanguageMenu;
