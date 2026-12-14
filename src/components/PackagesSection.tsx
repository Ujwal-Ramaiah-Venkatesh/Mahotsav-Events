import { useState } from 'react';
import { ArrowRight, Check, Crown } from 'lucide-react';
import { PACKAGE_TABS } from '../data/siteData';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string, eventType: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const [activeTabId, setActiveTabId] = useState(PACKAGE_TABS[0].id);
  const currentTab = PACKAGE_TABS.find((t) => t.id === activeTabId) ?? PACKAGE_TABS[0];

  return (
    <section id="packages" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-8 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
            Curated Packages
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
            Transparent Production Tiers
          </h2>
        </div>

        {/* Service-Matched Tabs */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {PACKAGE_TABS.map((tab) => {
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                  active
                    ? 'border-accent bg-brand text-white shadow-sm'
                    : 'border-brand/15 bg-white text-muted hover:border-accent/50 hover:text-brand'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-5 text-sm text-muted sm:mb-8">{currentTab.subtitle}</p>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {currentTab.tiers.map((tier) => (
          <div
            key={tier.id}
            className={`relative flex flex-col justify-between rounded-xl border p-5 transition-all sm:p-6 ${
              tier.recommended
                ? 'border-accent bg-brand text-white shadow-luxury ring-1 ring-accent/50'
                : 'border-brand/12 bg-white text-ink shadow-card'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                    tier.recommended ? 'text-accent-light' : 'text-accent'
                  }`}
                >
                  {tier.guestRange}
                </span>
                {tier.badge && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-brand-deep">
                    <Crown className="h-3 w-3" />
                    {tier.badge}
                  </span>
                )}
              </div>

              <h3
                className={`mt-2.5 font-serif text-2xl font-semibold sm:text-3xl ${
                  tier.recommended ? 'text-white' : 'text-ink'
                }`}
              >
                {tier.name}
              </h3>

              <p
                className={`mt-1.5 text-xs sm:text-sm ${
                  tier.recommended ? 'text-white/80' : 'text-muted'
                }`}
              >
                {tier.tagline}
              </p>

              <div
                className={`my-4 border-y py-3 ${
                  tier.recommended ? 'border-white/15' : 'border-brand/10'
                }`}
              >
                <p
                  className={`text-xs font-bold uppercase tracking-[0.16em] ${
                    tier.recommended ? 'text-accent-light' : 'text-brand'
                  }`}
                >
                  {tier.priceHint}
                </p>
              </div>

              <ul className="space-y-2.5">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        tier.recommended ? 'text-accent-light' : 'text-accent'
                      }`}
                    />
                    <span className={tier.recommended ? 'text-white/90' : 'text-ink/90'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPackage(`${currentTab.label} — ${tier.name}`, currentTab.label)}
              className={`btn-luxury mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                tier.recommended
                  ? 'border-accent-light bg-white text-brand hover:bg-canvas'
                  : 'border-accent/55 bg-brand text-white hover:bg-brand-dark'
              }`}
            >
              <span>Request {tier.name} Quote</span>
              <ArrowRight className="btn-arrow h-4 w-4 text-accent" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
