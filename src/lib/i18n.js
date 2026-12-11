import en from '@/dictionaries/en';
import hi from '@/dictionaries/hi';
import ta from '@/dictionaries/ta';

const DICTIONARIES = { en, ta, hi };

export const LANGUAGES = [
  { locale: 'en', label: 'English', short: 'EN', path: '/' },
  { locale: 'ta', label: 'தமிழ்', short: 'த', path: '/ta' },
  { locale: 'hi', label: 'हिन्दी', short: 'हि', path: '/hi' },
];

export function getLocale(lang) {
  const value = lang?.[0] ?? 'en';
  return DICTIONARIES[value] ? value : 'en';
}

export function getDictionary(locale) {
  return DICTIONARIES[locale];
}

export function localePath(locale) {
  return LANGUAGES.find((language) => language.locale === locale).path;
}
