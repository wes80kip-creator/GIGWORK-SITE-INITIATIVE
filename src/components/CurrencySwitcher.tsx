import { Globe } from 'lucide-react';
import { CURRENCIES, useCurrency, type CurrencyCode } from '../context/CurrencyContext';

interface CurrencySwitcherProps {
  variant?: 'light' | 'dark' | 'compact';
  className?: string;
}

export function CurrencySwitcher({
  variant = 'light',
  className = '',
}: CurrencySwitcherProps) {
  const { currency, setCurrency } = useCurrency();

  const wrapperClass =
    variant === 'dark'
      ? 'border-[#263A32] bg-[#172620] text-[#E5ECE9] h-9'
      : variant === 'compact'
        ? 'border-[#DDE3E0] bg-white text-[#111916] h-10'
        : 'border-[#DDE3E0] bg-white text-[#111916] h-9';

  const globalCurrencies = CURRENCIES.filter((item) => item.region === 'global');
  const africaCurrencies = CURRENCIES.filter((item) => item.region === 'africa');

  const formatOption = (item: (typeof CURRENCIES)[number]) =>
    variant === 'compact'
      ? `${item.code} (${item.symbol})`
      : `${item.code} (${item.symbol}) — ${item.label}`;

  return (
    <label
      className={`inline-flex items-center gap-1.5 px-2.5 rounded-md border text-xs font-medium transition-colors focus-within:border-[#0D5C3E] shrink-0 ${wrapperClass} ${className}`}
    >
      <Globe
        className={`w-3.5 h-3.5 shrink-0 ${variant === 'dark' ? 'text-[#7FC3A8]' : 'text-[#0D5C3E]'}`}
        aria-hidden="true"
      />
      <span className="sr-only">Select display currency</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
        aria-label="Display currency"
        className={`bg-transparent font-mono text-xs font-medium focus:outline-none cursor-pointer pr-1 ${
          variant === 'dark' ? 'text-white' : 'text-[#111916]'
        }`}
      >
        <optgroup label="Global Currencies" className="bg-white text-[#111916] font-sans">
          {globalCurrencies.map((item) => (
            <option
              key={item.code}
              value={item.code}
              className="bg-white text-[#111916] font-mono"
            >
              {formatOption(item)}
            </option>
          ))}
        </optgroup>
        <optgroup label="African Currencies" className="bg-white text-[#111916] font-sans">
          {africaCurrencies.map((item) => (
            <option
              key={item.code}
              value={item.code}
              className="bg-white text-[#111916] font-mono"
            >
              {formatOption(item)}
            </option>
          ))}
        </optgroup>
      </select>
    </label>
  );
}
