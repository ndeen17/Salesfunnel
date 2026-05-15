import { Link } from 'react-router-dom';
import { cases } from '../data/cases';
import CaseCover from '../components/CaseCover';

export default function Work() {
  const primary = cases.filter((c) => c.primary);
  const secondary = cases.filter((c) => !c.primary);

  return (
    <section className="container-x pt-12 sm:pt-20">
      <p className="eyebrow">Case studies</p>
      <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
        Funnels I've shipped recently.
      </h1>
      <p className="mt-4 max-w-[640px] text-muted">
        Five engagements across SaaS, AI, consumer, nonprofit, and DTC. Each case
        study includes the funnel, the copy, the creatives, and the before/after
        numbers.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-10">
        {primary.map((c) => (
          <Link key={c.slug} to={`/work/${c.slug}`} className="group block">
            <CaseCover c={c} variant="B" />
            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-wide text-muted">
              <span>{c.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{c.category}</span>
              <span aria-hidden="true">·</span>
              <span>{c.year}</span>
            </div>
            <h2 className="mt-1 text-xl font-medium text-ink sm:text-[22px]">{c.tagline}</h2>
            <p className="mt-2 text-sm text-muted">
              {c.headlineMetric.label}: {c.headlineMetric.before} → {c.headlineMetric.after} ({c.headlineMetric.delta})
            </p>
          </Link>
        ))}
      </div>

      {secondary.length > 0 && (
        <>
          <div className="mt-20 flex items-end justify-between">
            <div>
              <p className="eyebrow">DTC engagement</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Greens powder · DTC.
              </h2>
            </div>
          </div>
          <p className="mt-3 max-w-[640px] text-sm text-muted">
            A DTC supplement engagement included to show the same playbook applied
            to high-skepticism offers, repeat-purchase economics, and creator-led ad
            creative.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-10">
            {secondary.map((c) => (
              <Link key={c.slug} to={`/work/${c.slug}`} className="group block">
                <CaseCover c={c} variant="B" />
                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-wide text-muted">
                  <span>{c.brand}</span>
                  <span aria-hidden="true">·</span>
                  <span>{c.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{c.year}</span>
                </div>
                <h2 className="mt-1 text-xl font-medium text-ink sm:text-[22px]">{c.tagline}</h2>
                <p className="mt-2 text-sm text-muted">
                  {c.headlineMetric.label}: {c.headlineMetric.before} → {c.headlineMetric.after} ({c.headlineMetric.delta})
                </p>
              </Link>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
