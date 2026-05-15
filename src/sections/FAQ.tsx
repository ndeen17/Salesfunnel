import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { cn } from '../lib/utils';

const faqs = [
  {
    q: 'What does an engagement actually cost?',
    a: 'Most brands hire me on a monthly retainer with a performance kicker tied to ROAS or contribution margin. The base sits in the $2.5k–$5k/month range depending on scope; the kicker is usually 5–10% of incremental revenue above a baseline. I\'ll always quote against your numbers, not a rate card.',
  },
  {
    q: 'How long until I see results?',
    a: 'Week 1: free audit shipped. Week 2: first new creatives and a rewritten landing page in the air. Week 3–4: first material A/B test wraps up. Most brands see ROAS movement inside 30 days.',
  },
  {
    q: 'Do I need to be on Shopify, Webflow, or anything specific?',
    a: 'No. I work on Webflow, Shopify, WooCommerce, ClickFunnels, GoHighLevel, Framer, and custom Next.js stacks. If you can deploy a landing page, I can run a funnel on it.',
  },
  {
    q: 'What kinds of businesses do you work with?',
    a: 'AI products, SaaS (B2C and B2B), consumer apps, nonprofits, and DTC brands including supplements. The common thread is a clear offer and a willingness to run tests. I\'ve shipped funnels for an AI career platform (Artemis Hiring), a PropTech OS (Reeka), a viral consumer AI (Orukọ-mi), a transitional-housing nonprofit (Pathfinders for Hope), and three DTC supplement brands.',
  },
  {
    q: 'Will you sign an exclusivity clause?',
    a: 'For one category at a time, yes. I won\'t take on two competing AI career platforms or two competing greens powders in the same quarter.',
  },
  {
    q: 'Where are you based and how do you work?',
    a: 'Abuja, Nigeria. Fully remote. I overlap with US ET 9am–1pm and EU until 7pm GMT. Slack + Loom + a shared Notion doc per brand.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-x mt-20 sm:mt-24">
      <div className="mb-8">
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Questions founders usually ask first.
        </h2>
      </div>

      <ul className="divide-y divide-hairline border-y border-hairline">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 py-5 text-left transition hover:opacity-90"
              >
                <span className="text-[15px] font-medium text-ink sm:text-base">{f.q}</span>
                <span className="mt-0.5 flex-none rounded-full border border-hairline bg-white p-1 text-muted">
                  {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>
              <div
                className={cn(
                  'grid transition-all duration-300 ease-out',
                  isOpen ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'
                )}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[640px] text-[15px] leading-relaxed text-muted">
                    {f.a}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
