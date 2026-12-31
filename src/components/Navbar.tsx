import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CurrencySwitcher } from './CurrencySwitcher';

const NAV_LINKS = [
  { label: 'Marketplace', href: '#marketplace' },
  { label: 'Academy', href: '#academy' },
  { label: 'Memberships', href: '#memberships' },
  { label: 'Partner', href: '#partner' },
];

interface NavbarProps {
  unreadAlerts?: number;
  onJoinClick: () => void;
  onOpenDashboard: () => void;
}

export function Navbar({ unreadAlerts = 0, onJoinClick, onOpenDashboard }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F8F7]/95 backdrop-blur-sm border-b border-[#DDE3E0]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Official brand logo and wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
        >
          <img
            src="/assets/aistudio/FullLogo_3b04a688.jpg"
            alt="GIGWORK SITE logo"
            className="h-10 w-auto rounded-md object-contain shrink-0"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#111916]">
            GIGWORK SITE
          </span>
        </a>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#48544F]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#111916] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenDashboard}
            className="hover:text-[#0D5C3E] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Dashboard{unreadAlerts > 0 ? ` (${unreadAlerts})` : ''}
          </button>
        </nav>

        {/* Zone 3: Currency switcher + single primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <CurrencySwitcher variant="compact" className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Join Marketplace
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DDE3E0] bg-white text-[#111916] hover:bg-[#EFF2F0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DDE3E0] bg-white px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="flex items-center h-11 text-base font-medium text-[#111916] hover:text-[#0D5C3E] border-b border-[#EFF2F0]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenDashboard();
            }}
            className="w-full flex items-center justify-between h-11 text-base font-medium text-[#0D5C3E] border-b border-[#EFF2F0] cursor-pointer"
          >
            <span>My Dashboard</span>
            {unreadAlerts > 0 && (
              <span className="font-mono text-xs tabular-nums">{unreadAlerts} unread</span>
            )}
          </button>
          <div className="pt-3 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#48544F]">Display currency</span>
            <CurrencySwitcher variant="compact" />
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJoinClick();
            }}
            className="mt-3 w-full h-11 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors cursor-pointer"
          >
            Join Marketplace
          </button>
        </div>
      )}
    </header>
  );
}
