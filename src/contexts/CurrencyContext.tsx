import React, { createContext, useContext, useState } from 'react';
import {
  CurrencyCode,
  CurrencyConfig,
  CURRENCY_MAP,
  detectDefaultCurrency,
  formatFromInr,
  formatHeroAnchor,
  formatInrRange,
  convertAmount
} from '../lib/currency';

function formatAmount(amount: number, fromCurrency: string, target: CurrencyCode): string {
  const converted = convertAmount(amount, fromCurrency, target);
  const cfg = CURRENCY_MAP[target] || CURRENCY_MAP.USD;
  return `${cfg.symbol}${converted.toLocaleString(cfg.locale)}`;
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  currencyConfig: CurrencyConfig;
  setCurrency: (code: CurrencyCode) => void;
  formatFromInr: (amountInr: number) => string;
  formatInrRange: (minInr: number, maxInr: number) => string;
  formatHeroAnchor: () => string;
  formatCoursePrice: (amount: number, sourceCurrency?: string) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => detectDefaultCurrency());

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      localStorage.setItem('crk1_currency', code);
    } catch {
      // ignore
    }
  };

  const value: CurrencyContextValue = {
    currency,
    currencyConfig: CURRENCY_MAP[currency] || CURRENCY_MAP.USD,
    setCurrency,
    formatFromInr: (amt) => formatFromInr(amt, currency),
    formatInrRange: (min, max) => formatInrRange(min, max, currency),
    formatHeroAnchor: () => formatHeroAnchor(currency),
    formatCoursePrice: (amt, src = 'INR') => formatAmount(amt, src, currency)
  };

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};
