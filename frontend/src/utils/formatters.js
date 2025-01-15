const defaultLocale = 'en-US';
const defaultCurrency = 'USD';

export const formatCurrency = (value, currency = defaultCurrency, locale = defaultLocale) =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(Number(value ?? 0));

export const formatDate = (value, locale = defaultLocale, options = {}) => {
  if (!value) return '';
  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  }).format(date);
};

export const formatPercentage = (value, digits = 1) =>
  `${Number(value ?? 0).toFixed(digits)}%`;

export const compactNumber = (value, locale = defaultLocale) =>
  new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(Number(value ?? 0));
