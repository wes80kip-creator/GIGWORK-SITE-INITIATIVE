import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type CurrencyRegion = 'global' | 'africa';

export type CurrencyCode =
  // Global
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'CHF'
  | 'JPY'
  | 'CNY'
  | 'INR'
  | 'AED'
  // Africa
  | 'KES'
  | 'NGN'
  | 'GHS'
  | 'ZAR'
  | 'UGX'
  | 'TZS'
  | 'RWF'
  | 'EGP'
  | 'MAD'
  | 'ETB'
  | 'XOF'
  | 'XAF'
  | 'ZMW'
  | 'BWP'
  | 'MUR'
  | 'NAD'
  | 'MWK'
  | 'MZN'
  | 'TND'
  | 'DZD';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  region: CurrencyRegion;
  ratePerUsd: number;
  decimals: number;
  spacedSymbol?: boolean;
}

export const CURRENCIES: CurrencyConfig[] = [
  // Global Currencies (10)
  { code: 'USD', symbol: '$', label: 'US Dollar', region: 'global', ratePerUsd: 1, decimals: 2 },
  { code: 'EUR', symbol: '€', label: 'Euro', region: 'global', ratePerUsd: 0.92, decimals: 2 },
  { code: 'GBP', symbol: '£', label: 'British Pound', region: 'global', ratePerUsd: 0.79, decimals: 2 },
  { code: 'CAD', symbol: 'CA$', label: 'Canadian Dollar', region: 'global', ratePerUsd: 1.39, decimals: 2 },
  { code: 'AUD', symbol: 'A$', label: 'Australian Dollar', region: 'global', ratePerUsd: 1.54, decimals: 2 },
  { code: 'CHF', symbol: 'CHF', label: 'Swiss Franc', region: 'global', ratePerUsd: 0.88, decimals: 2, spacedSymbol: true },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen', region: 'global', ratePerUsd: 154, decimals: 0 },
  { code: 'CNY', symbol: 'CN¥', label: 'Chinese Yuan', region: 'global', ratePerUsd: 7.24, decimals: 2 },
  { code: 'INR', symbol: '₹', label: 'Indian Rupee', region: 'global', ratePerUsd: 84.5, decimals: 0 },
  { code: 'AED', symbol: 'AED', label: 'UAE Dirham', region: 'global', ratePerUsd: 3.67, decimals: 2, spacedSymbol: true },

  // African Currencies (20)
  { code: 'KES', symbol: 'KES', label: 'Kenyan Shilling', region: 'africa', ratePerUsd: 129, decimals: 0, spacedSymbol: true },
  { code: 'NGN', symbol: '₦', label: 'Nigerian Naira', region: 'africa', ratePerUsd: 1550, decimals: 0 },
  { code: 'GHS', symbol: 'GH₵', label: 'Ghanaian Cedi', region: 'africa', ratePerUsd: 15.2, decimals: 2 },
  { code: 'ZAR', symbol: 'R', label: 'South African Rand', region: 'africa', ratePerUsd: 18.4, decimals: 2 },
  { code: 'UGX', symbol: 'UGX', label: 'Ugandan Shilling', region: 'africa', ratePerUsd: 3680, decimals: 0, spacedSymbol: true },
  { code: 'TZS', symbol: 'TZS', label: 'Tanzanian Shilling', region: 'africa', ratePerUsd: 2650, decimals: 0, spacedSymbol: true },
  { code: 'RWF', symbol: 'RWF', label: 'Rwandan Franc', region: 'africa', ratePerUsd: 1380, decimals: 0, spacedSymbol: true },
  { code: 'EGP', symbol: 'E£', label: 'Egyptian Pound', region: 'africa', ratePerUsd: 49.5, decimals: 0 },
  { code: 'MAD', symbol: 'MAD', label: 'Moroccan Dirham', region: 'africa', ratePerUsd: 10.0, decimals: 2, spacedSymbol: true },
  { code: 'ETB', symbol: 'ETB', label: 'Ethiopian Birr', region: 'africa', ratePerUsd: 124, decimals: 0, spacedSymbol: true },
  { code: 'XOF', symbol: 'CFA', label: 'West African CFA Franc', region: 'africa', ratePerUsd: 603, decimals: 0, spacedSymbol: true },
  { code: 'XAF', symbol: 'FCFA', label: 'Central African CFA Franc', region: 'africa', ratePerUsd: 603, decimals: 0, spacedSymbol: true },
  { code: 'ZMW', symbol: 'ZK', label: 'Zambian Kwacha', region: 'africa', ratePerUsd: 27.5, decimals: 2, spacedSymbol: true },
  { code: 'BWP', symbol: 'P', label: 'Botswana Pula', region: 'africa', ratePerUsd: 13.7, decimals: 2, spacedSymbol: true },
  { code: 'MUR', symbol: 'MUR', label: 'Mauritian Rupee', region: 'africa', ratePerUsd: 46.5, decimals: 0, spacedSymbol: true },
  { code: 'NAD', symbol: 'N$', label: 'Namibian Dollar', region: 'africa', ratePerUsd: 18.4, decimals: 2 },
  { code: 'MWK', symbol: 'MK', label: 'Malawian Kwacha', region: 'africa', ratePerUsd: 1735, decimals: 0, spacedSymbol: true },
  { code: 'MZN', symbol: 'MT', label: 'Mozambican Metical', region: 'africa', ratePerUsd: 63.9, decimals: 2, spacedSymbol: true },
  { code: 'TND', symbol: 'TND', label: 'Tunisian Dinar', region: 'africa', ratePerUsd: 3.12, decimals: 2, spacedSymbol: true },
  { code: 'DZD', symbol: 'DZD', label: 'Algerian Dinar', region: 'africa', ratePerUsd: 134, decimals: 0, spacedSymbol: true },
];

const CURRENCY_STORAGE_KEY = 'gigwork_currency_v1';

const CURRENCY_MAP: Record<CurrencyCode, CurrencyConfig> = CURRENCIES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<CurrencyCode, CurrencyConfig>
);

interface FormatPriceOptions {
  compactWhole?: boolean;
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  currencyInfo: CurrencyConfig;
  setCurrency: (code: CurrencyCode) => void;
  convertFromUsd: (usdAmount: number) => number;
  formatPrice: (usdAmount: number, options?: FormatPriceOptions) => string;
  formatTextPrices: (text: string) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function formatWithConfig(
  usdAmount: number,
  config: CurrencyConfig,
  options?: FormatPriceOptions
): string {
  const converted = usdAmount * config.ratePerUsd;
  const isWhole = Math.abs(converted - Math.round(converted)) < 0.005;
  const fractionDigits =
    config.decimals === 0 || (options?.compactWhole && isWhole) ? 0 : config.decimals;

  const formattedNumber = converted.toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });

  return config.spacedSymbol
    ? `${config.symbol} ${formattedNumber}`
    : `${config.symbol}${formattedNumber}`;
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    if (typeof window === 'undefined') return 'USD';
    try {
      const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY) as CurrencyCode | null;
      return saved && saved in CURRENCY_MAP ? saved : 'USD';
    } catch {
      return 'USD';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage quota errors
    }
  }, [currency]);

  const value = useMemo<CurrencyContextValue>(() => {
    const info = CURRENCY_MAP[currency];

    return {
      currency,
      currencyInfo: info,
      setCurrency: (code: CurrencyCode) => {
        if (code in CURRENCY_MAP) {
          setCurrencyState(code);
        }
      },
      convertFromUsd: (usdAmount: number) => usdAmount * info.ratePerUsd,
      formatPrice: (usdAmount: number, options?: FormatPriceOptions) =>
        formatWithConfig(usdAmount, info, options),
      formatTextPrices: (text: string) => {
        if (currency === 'USD') return text;
        return text.replace(/\$(\d[\d,]*(?:\.\d+)?)/g, (_match, numStr: string) => {
          const parsed = Number(numStr.replace(/,/g, ''));
          if (!Number.isFinite(parsed)) return _match;
          return formatWithConfig(parsed, info, { compactWhole: !numStr.includes('.') });
        });
      },
    };
  }, [currency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
}
