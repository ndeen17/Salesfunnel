import ProcessSection from '../sections/Process';
import AuditCTA from '../sections/AuditCTA';

const phases = [
  {
    label: 'Week 1 · Research & audit',
    deliverables: [
      'Customer interview pulls (5–10 calls or transcripts)',
      'Review-mining doc: 50+ raw customer quotes',
      'Competitor teardown (top 5 in your category)',
      'Free funnel audit — Loom + working doc',
    ],
    tools: ['Wynter', 'Hotjar', 'Microsoft Clarity', 'Notion'],
  },
  {
    label: 'Week 2 · Copy & offer',
    deliverables: [
      'Rewritten landing page (long-form or VSL)',
      '5–7 email flow (welcome, abandoned-cart, post-purchase)',
      '4 ad-hook variants per angle (problem / authority / social proof / curiosity)',
      'Offer stack & order-bump structure',
    ],
    tools: ['Klaviyo', 'ClickFunnels', 'Shopify', 'Notion'],
  },
  {
    label: 'Week 3 · Design & creative',
    deliverables: [
      'Landing-page design in Figma + Shopify/CF build',
      'Static + UGC ad creatives (in-house or directed)',
      'Email template system in Klaviyo',
      'Checkout + upsell pages',
    ],
    tools: ['Figma', 'Midjourney', 'Adobe Premiere', 'Foreplay'],
  },
  {
    label: 'Week 4 · Test',
    deliverables: [
      'First material A/B test live (headline, offer, or hero)',
      'Ad-level testing: 4 angles × 3 creatives',
      'Tracking + attribution wired (TripleWhale / GA4)',
      'Weekly funnel health report',
    ],
    tools: ['VWO', 'TripleWhale', 'GA4', 'Meta Ads Manager'],
  },
  {
    label: 'Ongoing · Optimize',
    deliverables: [
      'Weekly review across CVR, AOV, CAC, ROAS, LTV',
      '1 net-new A/B test shipped per week',
      'Monthly creative refresh (kill bottom 30%)',
      'Quarterly offer + price test',
    ],
    tools: ['Slack', 'Notion', 'Loom', 'TripleWhale'],
  },
];

export default function ProcessPage() {
  return (
    <section className="container-x pt-12 sm:pt-20">
      <p className="eyebrow">Process</p>
      <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
        How a 30-day engagement looks.
      </h1>
      <p className="mt-4 max-w-[640px] text-muted">
        I don't sell sprints or strategy decks. Every week ships something that
        ends up in front of a customer.
      </p>

      <div className="mt-12 space-y-6">
        {phases.map((p, i) => (
          <div
            key={p.label}
            className="rounded-2xl border border-hairline bg-white p-6"
          >
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-medium text-ink">{p.label}</p>
              <span className="font-mono text-xs text-muted">
                {String(i + 1).padStart(2, '0')} / {String(phases.length).padStart(2, '0')}
              </span>
            </div>
            <ul className="mt-4 space-y-2 text-muted">
              {p.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-[15px]">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-ink" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-pill border border-hairline bg-bg px-3 py-1 text-xs text-ink"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ProcessSection />
      <AuditCTA />
    </section>
  );
}
