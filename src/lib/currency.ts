export type CurrencyCode = 'USD' | 'AED' | 'CAD' | 'INR' | 'GBP' | 'AUD' | 'EUR' | 'SGD';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  countryLabel: string;
  /** Approximate units of this currency per 1 INR (base catalog currency) */
  rateFromInr: number;
  locale: string;
}

export const SUPPORTED_CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', label: 'USD ($)', countryLabel: 'United States / Global', rateFromInr: 1 / 84, locale: 'en-US' },
  { code: 'AED', symbol: 'AED ', label: 'AED (Dubai / UAE)', countryLabel: 'UAE / Dubai', rateFromInr: 1 / 22.8, locale: 'en-AE' },
  { code: 'CAD', symbol: 'C$', label: 'CAD (C$)', countryLabel: 'Canada', rateFromInr: 1 / 61, locale: 'en-CA' },
  { code: 'INR', symbol: '₹', label: 'INR (₹)', countryLabel: 'India', rateFromInr: 1, locale: 'en-IN' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)', countryLabel: 'United Kingdom', rateFromInr: 1 / 107, locale: 'en-GB' },
  { code: 'AUD', symbol: 'A$', label: 'AUD (A$)', countryLabel: 'Australia', rateFromInr: 1 / 55, locale: 'en-AU' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)', countryLabel: 'Europe', rateFromInr: 1 / 91, locale: 'en-IE' },
  { code: 'SGD', symbol: 'S$', label: 'SGD (S$)', countryLabel: 'Singapore', rateFromInr: 1 / 62.5, locale: 'en-SG' }
];

export const CURRENCY_MAP: Record<CurrencyCode, CurrencyConfig> = SUPPORTED_CURRENCIES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<CurrencyCode, CurrencyConfig>
);

export function detectDefaultCurrency(): CurrencyCode {
  try {
    const saved = localStorage.getItem('crk1_currency') as CurrencyCode | null;
    if (saved && CURRENCY_MAP[saved]) return saved;

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.includes('Dubai') || tz.includes('Muscat') || tz.includes('Qatar') || tz.includes('Riyadh')) return 'AED';
    if (tz.includes('Toronto') || tz.includes('Vancouver') || tz.includes('Montreal') || tz.includes('Edmonton')) return 'CAD';
    if (tz.includes('Kolkata') || tz.includes('Calcutta')) return 'INR';
    if (tz.includes('London')) return 'GBP';
    if (tz.includes('Sydney') || tz.includes('Melbourne') || tz.includes('Brisbane') || tz.includes('Perth')) return 'AUD';
    if (tz.includes('Singapore')) return 'SGD';
    if (tz.startsWith('Europe/')) return 'EUR';
    if (tz.startsWith('America/')) return 'USD';
  } catch {
    // fallback
  }
  return 'USD';
}

export function convertFromInr(amountInr: number, target: CurrencyCode): number {
  const cfg = CURRENCY_MAP[target] || CURRENCY_MAP.USD;
  if (target === 'INR') return Math.round(amountInr);
  const raw = amountInr * cfg.rateFromInr;
  if (raw >= 1000) return Math.round(raw / 50) * 50;
  if (raw >= 100) return Math.round(raw / 5) * 5;
  return Math.max(1, Math.round(raw));
}

export function convertAmount(
  amount: number,
  fromCurrency: string,
  target: CurrencyCode
): number {
  const fromCode = (fromCurrency?.toUpperCase() as CurrencyCode) || 'INR';
  if (fromCode === target) return Math.round(amount);
  const fromCfg = CURRENCY_MAP[fromCode] || CURRENCY_MAP.INR;
  const amountInInr = fromCode === 'INR' ? amount : amount / fromCfg.rateFromInr;
  return convertFromInr(amountInInr, target);
}

export function formatExactCurrency(amount: number, code: CurrencyCode): string {
  const cfg = CURRENCY_MAP[code] || CURRENCY_MAP.USD;
  return `${cfg.symbol}${Math.round(amount).toLocaleString(cfg.locale)}`;
}

export function formatFromInr(amountInr: number, target: CurrencyCode): string {
  const converted = convertFromInr(amountInr, target);
  return formatExactCurrency(converted, target);
}

export function formatInrRange(minInr: number, maxInr: number, target: CurrencyCode): string {
  if (target === 'INR' && minInr === 150000 && maxInr === 500000) {
    return '₹1.5L–₹5L';
  }
  return `${formatFromInr(minInr, target)}–${formatFromInr(maxInr, target)}`;
}

export function formatHeroAnchor(target: CurrencyCode): string {
  if (target === 'INR') return '₹5 Lakh';
  return formatFromInr(500000, target);
}
