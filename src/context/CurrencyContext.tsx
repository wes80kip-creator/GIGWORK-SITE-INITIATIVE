import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type CurrencyCode =
  | 'USD'
  | 'KES'
  | 'NGN'
  | 'GHS'
  | 'UGX'
  | 'TZS'
  | 'RWF'
  | 'ZAR'
  | 'EUR'
  | 'GBP';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  ratePerUsd: number;
  decimals: number;
  spacedSymbol?: boolean;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', label: 'US Dollar', ratePerUsd: 1, decimals: 2 },
  { code: 'KES', symbol: 'KES', label: 'Kenyan Shilling', ratePerUsd: 129, decimals: 0, spacedSymbol: true },
  { code: 'NGN', symbol: '₦', label: 'Nigerian Naira', ratePerUsd: 1550, decimals: 0 },
  { code: 'GHS', symbol: 'GH₵', label: 'Ghanaian Cedi', ratePerUsd: 15.2, decimals: 2 },
  { code: 'UGX', symbol: 'UGX', label: 'Ugandan Shilling', ratePerUsd: 3680, decimals: 0, spacedSymbol: true },
  { code: 'TZS', symbol: 'TZS', label: 'Tanzanian Shilling', ratePerUsd: 2650, decimals: 0, spacedSymbol: true },
  { code: 'RWF', symbol: 'RWF', label: 'Rwandan Franc', ratePerUsd: 1380, decimals: 0, spacedSymbol: true },
  { code: 'ZAR', symbol: 'R', label: 'South African Rand', ratePerUsd: 18.4, decimals: 2 },
  { code: 'EUR', symbol: '€', label: 'Euro', ratePerUsd: 0.92, decimals: 2 },
  { code: 'GBP', symbol: '£', label: 'British Pound', ratePerUsd: 0.79, decimals: 2 },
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
