import { useState } from 'react';

type PersonaKey = 'freelancer' | 'provider' | 'employer' | 'affiliate';

interface PersonaConfig {
  label: string;
  headline: string;
  sliderALabel: string;
  sliderAMin: number;
  sliderAMax: number;
  sliderAStep: number;
  sliderADefault: number;
  sliderAUnit: string;
  sliderBLabel: string;
  sliderBMin: number;
  sliderBMax: number;
  sliderBStep: number;
  sliderBDefault: number;
  sliderBUnit: string;
  compute: (a: number, b: number) => {
    primaryLabel: string;
    primaryValue: string;
    secondaryLabel: string;
    secondaryValue: string;
    explanation: string;
  };
}

const PERSONAS: Record<PersonaKey, PersonaConfig> = {
  freelancer: {
    label: 'Freelancer',
    headline: 'Estimate monthly project income from direct contracts',
    sliderALabel: 'Projects completed per month',
    sliderAMin: 1,
    sliderAMax: 8,
    sliderAStep: 1,
    sliderADefault: 3,
    sliderAUnit: 'projects',
    sliderBLabel: 'Average project fee',
    sliderBMin: 150,
    sliderBMax: 1500,
    sliderBStep: 50,
    sliderBDefault: 450,
    sliderBUnit: 'USD',
    compute: (projects, fee) => {
      const monthly = projects * fee;
      const annual = monthly * 12;
      return {
        primaryLabel: 'Illustrative monthly revenue',
        primaryValue: `$${monthly.toLocaleString()}`,
        secondaryLabel: 'Projected 12-month run rate',
        secondaryValue: `$${annual.toLocaleString()}`,
        explanation:
          'Direct bookings keep job hunting, scope presentation, and repeat client retainers inside one profile.',
      };
    },
  },
  provider: {
    label: 'Service Provider',
    headline: 'Plan recurring revenue across retainers and bookings',
    sliderALabel: 'Active monthly retainers',
    sliderAMin: 1,
    sliderAMax: 10,
    sliderAStep: 1,
    sliderADefault: 4,
    sliderAUnit: 'clients',
    sliderBLabel: 'Monthly retainer rate',
    sliderBMin: 180,
    sliderBMax: 1200,
    sliderBStep: 20,
    sliderBDefault: 320,
    sliderBUnit: 'USD',
    compute: (clients, rate) => {
      const monthly = clients * rate;
      const savedHours = clients * 3;
      return {
        primaryLabel: 'Illustrative monthly retainer base',
        primaryValue: `$${monthly.toLocaleString()}`,
        secondaryLabel: 'Est. discovery hours saved',
        secondaryValue: `${savedHours} hrs / mo`,
        explanation:
          'Standardized service packages let SMEs understand scope upfront and book without endless back-and-forth.',
      };
    },
  },
  employer: {
    label: 'Employer',
    headline: 'Compare flexible project hiring against fragmented sourcing',
    sliderALabel: 'Roles or deliverables per quarter',
    sliderAMin: 1,
    sliderAMax: 12,
    sliderAStep: 1,
    sliderADefault: 4,
    sliderAUnit: 'projects',
    sliderBLabel: 'Avg. agency markup avoided',
    sliderBMin: 200,
    sliderBMax: 1000,
    sliderBStep: 50,
    sliderBDefault: 450,
    sliderBUnit: 'USD',
    compute: (projects, markup) => {
      const quarterlySaved = projects * markup;
      const daysSaved = projects * 5;
      return {
        primaryLabel: 'Illustrative quarterly savings',
        primaryValue: `$${quarterlySaved.toLocaleString()}`,
        secondaryLabel: 'Est. sourcing days saved',
        secondaryValue: `${daysSaved} days / qtr`,
        explanation:
          'Hire full-time staff or commission scoped deliverables directly in one marketplace without multi-vendor overhead.',
      };
    },
  },
  affiliate: {
    label: 'Trainer / Affiliate',
    headline: 'Explore referral and course-sharing earning potential',
    sliderALabel: 'Monthly verified referrals',
    sliderAMin: 2,
    sliderAMax: 40,
    sliderAStep: 1,
    sliderADefault: 12,
    sliderAUnit: 'referrals',
    sliderBLabel: 'Avg. commission per referral',
    sliderBMin: 15,
    sliderBMax: 200,
    sliderBStep: 5,
    sliderBDefault: 45,
    sliderBUnit: 'USD',
    compute: (refs, comm) => {
      const monthly = refs * comm;
      const annual = monthly * 12;
      return {
        primaryLabel: 'Illustrative monthly earnings',
        primaryValue: `$${monthly.toLocaleString()}`,
        secondaryLabel: 'Projected 12-month total',
        secondaryValue: `$${annual.toLocaleString()}`,
        explanation:
          'Community builders, educators, and campus leads earn transparent commissions by connecting people to real opportunities.',
      };
    },
  },
};

const PERSONA_ORDER: PersonaKey[] = ['freelancer', 'provider', 'employer', 'affiliate'];

export function PathwayEstimator() {
  const [activeKey, setActiveKey] = useState<PersonaKey>('freelancer');
  const [sliderValues, setSliderValues] = useState<Record<PersonaKey, [number, number]>>({
    freelancer: [PERSONAS.freelancer.sliderADefault, PERSONAS.freelancer.sliderBDefault],
    provider: [PERSONAS.provider.sliderADefault, PERSONAS.provider.sliderBDefault],
    employer: [PERSONAS.employer.sliderADefault, PERSONAS.employer.sliderBDefault],
    affiliate: [PERSONAS.affiliate.sliderADefault, PERSONAS.affiliate.sliderBDefault],
  });

  const config = PERSONAS[activeKey];
  const [valA, valB] = sliderValues[activeKey];
  const result = config.compute(valA, valB);

  const updateValue = (idx: 0 | 1, next: number) => {
    setSliderValues((prev) => {
      const pair: [number, number] = [...prev[activeKey]] as [number, number];
      pair[idx] = next;
      return { ...prev, [activeKey]: pair };
    });
  };

  return (
    <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <p className="text-sm font-semibold text-[#111916]">Interactive Pathway Planner</p>
          <span className="text-xs text-[#66736D]">Illustrative scenario</span>
        </div>

        <div
          role="tablist"
          aria-label="Choose your marketplace role"
          className="mt-4 flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg overflow-x-auto"
        >
          {PERSONA_ORDER.map((key) => {
            const active = activeKey === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveKey(key)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111916] shadow-xs'
                    : 'text-[#48544F] hover:text-[#111916]'
                }`}
              >
                {PERSONAS[key].label}
              </button>
            );
          })}
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-[#111916]">
          {config.headline}
        </h3>

        <div className="mt-6 space-y-6">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="slider-a" className="text-[#48544F]">
                {config.sliderALabel}
              </label>
              <span className="font-mono font-medium text-[#111916] tabular-nums">
                {valA} {config.sliderAUnit}
              </span>
            </div>
            <input
              id="slider-a"
              type="range"
              min={config.sliderAMin}
              max={config.sliderAMax}
              step={config.sliderAStep}
              value={valA}
              onChange={(e) => updateValue(0, Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="slider-b" className="text-[#48544F]">
                {config.sliderBLabel}
              </label>
              <span className="font-mono font-medium text-[#111916] tabular-nums">
                ${valB.toLocaleString()} {config.sliderBUnit}
              </span>
            </div>
            <input
              id="slider-b"
              type="range"
              min={config.sliderBMin}
              max={config.sliderBMax}
              step={config.sliderBStep}
              value={valB}
              onChange={(e) => updateValue(1, Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[#DDE3E0]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-[#66736D]">{result.primaryLabel}</p>
            <p className="mt-1 font-mono text-3xl font-medium text-[#0D5C3E] tabular-nums">
              {result.primaryValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#66736D]">{result.secondaryLabel}</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[#111916] tabular-nums">
              {result.secondaryValue}
            </p>
          </div>
        </div>
        <p className="mt-4 text-xs text-[#66736D] leading-relaxed">
          {result.explanation} Values are editable examples to help plan participation — not
          guaranteed earnings.
        </p>
      </div>
    </div>
  );
}
