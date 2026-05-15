const groups = [
  {
    label: 'Funnel & ecom',
    items: ['ClickFunnels', 'GoHighLevel', 'Shopify', 'WooCommerce', 'Stripe'],
  },
  {
    label: 'Lifecycle',
    items: ['Klaviyo', 'Postscript', 'Customer.io', 'Attentive'],
  },
  {
    label: 'Ads & analytics',
    items: ['Meta Ads', 'TikTok Ads', 'YouTube Ads', 'TripleWhale', 'GA4'],
  },
  {
    label: 'CRO & research',
    items: ['VWO', 'Hotjar', 'Wynter', 'Microsoft Clarity'],
  },
  {
    label: 'Creative',
    items: ['Figma', 'Midjourney', 'Adobe Premiere', 'Foreplay', 'Canva'],
  },
];

export default function Tools() {
  return (
    <section className="container-x mt-20 sm:mt-24">
      <div className="mb-8">
        <p className="eyebrow">Stack</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Tools I work in every week.
        </h2>
      </div>

      <div className="space-y-4">
        {groups.map((g) => (
          <div
            key={g.label}
            className="flex flex-col gap-3 rounded-2xl border border-hairline bg-white p-5 sm:flex-row sm:items-center sm:gap-6"
          >
            <p className="w-full flex-none font-mono text-xs uppercase tracking-wider text-muted sm:w-32">
              {g.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <span
                  key={i}
                  className="rounded-pill border border-hairline bg-bg px-3 py-1 text-sm text-ink"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
