import { Check, ArrowUpRight } from 'lucide-react';

const items = [
  'A 30-minute Loom walking your funnel end-to-end.',
  'A copy critique on your top-converting landing page.',
  'A creative critique on your last 5 ads.',
  'One specific A/B test I\'d run in week one — with hypothesis.',
];

export default function AuditCTA() {
  return (
    <section id="audit" className="container-x mt-20 sm:mt-28">
      <div className="rounded-3xl border border-hairline bg-white p-6 sm:p-12">
        <p className="eyebrow">Free funnel audit</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Free 20-minute funnel audit — for any product.
        </h2>
        <p className="mt-3 max-w-[560px] text-muted">
          SaaS, AI, consumer, DTC, or nonprofit. No fluff, no slide deck. Just a
          working document and a Loom you can forward to your team.
        </p>

        <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {items.map((it) => (
            <li key={it} className="flex items-start gap-2 text-[15px] text-ink">
              <Check size={16} className="mt-1 flex-none text-accent" />
              <span>{it}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="mailto:nurudeeny17@gmail.com?subject=Free%20funnel%20audit&body=Hey%20Nurudeen%2C%0A%0AI%20saw%20your%20portfolio.%20Here%27s%20our%20brand%20and%20site%3A%0A%0A-%20Brand%3A%0A-%20URL%3A%0A-%20Monthly%20revenue%3A%0A-%20Biggest%20bottleneck%3A%0A"
            className="btn-dark"
          >
            Send me your funnel
            <ArrowUpRight size={16} className="ml-1" />
          </a>
          <span className="font-mono text-xs text-muted">
            Reply within 24 hours · 1 audit slot left this week
          </span>
        </div>
      </div>
    </section>
  );
}
