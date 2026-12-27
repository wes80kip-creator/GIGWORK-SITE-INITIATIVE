import { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Check, Search } from 'lucide-react';
import {
  CATEGORY_LABELS,
  MARKETPLACE_LISTINGS,
  type ListingCategory,
  type MarketplaceListing,
} from '../data/marketplaceData';
import { useCurrency } from '../context/CurrencyContext';

type FilterTab = 'all' | ListingCategory;

const FILTER_TABS: FilterTab[] = ['all', 'jobs', 'services', 'courses', 'affiliates'];

interface MarketplaceExplorerProps {
  activeCategory: FilterTab;
  onCategoryChange: (cat: FilterTab) => void;
  customListings: MarketplaceListing[];
  savedIds: string[];
  appliedIds: string[];
  activePlanSummary: string;
  onToggleSave: (id: string) => void;
  onSelectListing: (listing: MarketplaceListing) => void;
  onOpenPlans: () => void;
}

export function MarketplaceExplorer({
  activeCategory,
  onCategoryChange,
  customListings,
  savedIds,
  appliedIds,
  activePlanSummary,
  onToggleSave,
  onSelectListing,
  onOpenPlans,
}: MarketplaceExplorerProps) {
  const { formatPrice, formatTextPrices } = useCurrency();
  const [query, setQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const filtered = useMemo(() => {
    const allItems = [...customListings, ...MARKETPLACE_LISTINGS];
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (showSavedOnly && !savedIds.includes(item.id)) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.audienceTag.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, customListings, query, savedIds, showSavedOnly]);

  return (
    <section
      id="marketplace"
      className="py-20 sm:py-24 border-b border-[#DDE3E0] bg-white scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DDE3E0]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0D5C3E]">Live marketplace</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] [text-wrap:balance]">
              Jobs, services, skills, and referrals in one searchable hub
            </h2>
            <p className="mt-3 text-base text-[#48544F] leading-relaxed">
              Browse active roles, professional services, practical courses, and referral programs.
              Publishing contracts or projects runs on Starter ({formatPrice(1, { compactWhole: true })}/month), Pro ({formatPrice(3, { compactWhole: true })}/month), and Elite
              ({formatPrice(5, { compactWhole: true })}/month) wallet-billed plans.
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPlans}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Plans
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <p className="text-xs text-[#66736D]">{formatTextPrices(activePlanSummary)}</p>
          </div>
        </div>

        {/* Interactive Toolbar */}
        <div className="mt-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          {/* Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Opportunity categories"
            className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg overflow-x-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(tab)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#111916] shadow-xs'
                      : 'text-[#48544F] hover:text-[#111916]'
                  }`}
                >
                  {CATEGORY_LABELS[tab]}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#66736D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search role, skill, or city"
                aria-label="Search marketplace listings"
                className="w-full h-10 pl-10 pr-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] placeholder:text-[#66736D] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
              />
            </div>

            <button
              type="button"
              aria-pressed={showSavedOnly}
              onClick={() => setShowSavedOnly((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md border text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showSavedOnly
                  ? 'border-[#0D5C3E] bg-[#E6F0EC] text-[#0D5C3E]'
                  : 'border-[#DDE3E0] bg-white text-[#48544F] hover:text-[#111916]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${showSavedOnly ? 'fill-current' : ''}`} />
              Saved ({savedIds.length})
            </button>
          </div>
        </div>

        {/* Listings Rows — clean hairline editorial list, zero badge sandwiches */}
        <div className="mt-8 divide-y divide-[#DDE3E0] border-t border-b border-[#DDE3E0]">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-medium text-[#111916]">
                No matching opportunities found
              </p>
              <p className="mt-1.5 text-sm text-[#66736D]">
                {showSavedOnly && savedIds.length === 0
                  ? 'Save any listing with the bookmark button to keep it handy here.'
                  : 'Try clearing your search term or switching to All Opportunities.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setShowSavedOnly(false);
                  onCategoryChange('all');
                }}
                className="mt-5 h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map((item) => {
              const isSaved = savedIds.includes(item.id);
              const isApplied = appliedIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 group"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#66736D] flex-wrap">
                      <span className="font-medium text-[#0D5C3E]">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.arrangement}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectListing(item)}
                      className="text-left block cursor-pointer focus-visible:outline-offset-4"
                    >
                      <h3 className="font-display text-xl font-semibold text-[#111916] group-hover:text-[#0D5C3E] transition-colors duration-150">
                        {item.title}
                      </h3>
                    </button>

                    <p className="text-sm text-[#48544F] leading-relaxed max-w-3xl">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-4 lg:gap-6 shrink-0 pt-1 lg:pt-0">
                    <div className="lg:text-right">
                      <div className="font-mono text-sm font-medium text-[#111916] tabular-nums whitespace-nowrap">
                        {formatTextPrices(item.rateLabel)}
                      </div>
                      <div className="text-xs text-[#66736D] whitespace-nowrap mt-0.5">
                        {item.postedLabel}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                        onClick={() => onToggleSave(item.id)}
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-md border transition-colors cursor-pointer ${
                          isSaved
                            ? 'border-[#0D5C3E] bg-[#E6F0EC] text-[#0D5C3E]'
                            : 'border-[#DDE3E0] bg-white text-[#48544F] hover:text-[#111916] hover:bg-[#F7F8F7]'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectListing(item)}
                        className={`inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isApplied
                            ? 'bg-[#E6F0EC] text-[#0D5C3E] hover:bg-[#d7e8e1]'
                            : 'bg-[#111916] text-white hover:bg-[#0D5C3E]'
                        }`}
                      >
                        {isApplied ? (
                          <>
                            <Check className="w-4 h-4" />
                            Saved Inquiry
                          </>
                        ) : (
                          <>
                            {item.ctaLabel}
                            <ArrowUpRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
