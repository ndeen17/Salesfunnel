import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Slideshow from '../components/Slideshow';
import MockBrowser from '../components/MockBrowser';
import CaseCover from '../components/CaseCover';
import AdCreativeMock from '../components/mocks/AdCreativeMock';
import EmailMock from '../components/mocks/EmailMock';
import CheckoutMock from '../components/mocks/CheckoutMock';
import DashboardMock from '../components/mocks/DashboardMock';
import ABTestMock from '../components/mocks/ABTestMock';
import { cases, getCase } from '../data/cases';

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const c = slug ? getCase(slug) : undefined;

  if (!c) return <Navigate to="/work" replace />;

  const idx = cases.findIndex((x) => x.slug === c.slug);
  const prev = cases[(idx - 1 + cases.length) % cases.length];
  const next = cases[(idx + 1) % cases.length];

  const hasRealShots = !!c.realScreenshots && c.realScreenshots.length > 0;
  const isDTC = /DTC/i.test(c.category);

  const slideshowSlides = hasRealShots
    ? c.realScreenshots!.map((src, i) => (
        <div
          key={i}
          className="mx-auto w-full max-w-[860px] overflow-hidden rounded-2xl border border-hairline bg-white"
        >
          <img
            src={src}
            alt={`${c.brand} screenshot ${i + 1}`}
            className="block h-auto w-full object-contain"
            loading="lazy"
          />
        </div>
      ))
    : c.creatives.map((cv, i) => (
        <div key={i} className="mx-auto max-w-[360px]">
          <AdCreativeMock
            angle={cv.angle}
            hook={cv.hook}
            headline={cv.headline}
            cta={cv.cta}
            brand={c.brand.toUpperCase()}
            bottleLabel={c.landing.bottleLabel}
            image={c.realScreenshots?.[i % (c.realScreenshots.length || 1)]}
            theme={c.theme}
            bg={c.theme.bg}
          />
        </div>
      ));

  return (
    <article className="container-x pt-10 sm:pt-14">
      <Link
        to="/work"
        className="inline-flex items-center gap-1 text-sm text-muted transition hover:text-ink"
      >
        <ArrowLeft size={14} /> All case studies
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wide text-muted">
          <span>{c.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{c.category}</span>
          <span aria-hidden="true">·</span>
          <span>{c.year}</span>
        </div>
        <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
          {c.tagline}
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">{c.role}</p>
        {c.liveUrl && (
          <a
            href={c.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink underline decoration-hairline underline-offset-4 transition hover:decoration-ink"
          >
            Visit live site
            <ArrowUpRight size={14} />
          </a>
        )}
      </header>

      {/* Hero mockup */}
      <div className="mt-10">
        <CaseCover c={c} variant="B" />
      </div>

      {/* Problem */}
      <section className="mt-14 max-w-[640px]">
        <h2 className="text-xl font-semibold tracking-tight text-ink">The problem</h2>
        <p className="mt-3 text-lg leading-[1.6] text-muted">{c.problem}</p>
      </section>

      {/* Approach */}
      <section className="mt-12 max-w-[640px]">
        <h2 className="text-xl font-semibold tracking-tight text-ink">The approach</h2>
        <p className="mt-3 text-lg leading-[1.6] text-muted">{c.approach}</p>
      </section>

      {/* Funnel steps */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-ink">The funnel</h2>
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {c.funnelSteps.map((s) => (
            <li key={s.label} className="rounded-2xl border border-hairline bg-white p-5">
              <p className="font-medium text-ink">{s.label}</p>
              <p className="mt-1.5 text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Copy that worked */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Copy that worked</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {c.copyExcerpts.map((e, i) => (
            <div
              key={i}
              className="rounded-2xl border border-hairline bg-white p-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {e.type}
              </p>
              <p className="mt-2 text-[15px] leading-snug text-ink">"{e.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Slideshow: real screenshots for primary cases, ad creatives for supplement */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          {hasRealShots ? 'The product, end-to-end' : 'Creatives'}
        </h2>
        <p className="mt-2 text-sm text-muted">
          {hasRealShots
            ? 'Screens from the live funnel — landing, onboarding, dashboard, and lifecycle touchpoints.'
            : 'Four ad angles tested in parallel on Meta. Each ran for at least 7 days with a fixed-budget script before a kill/scale decision.'}
        </p>
        <div className="mt-5">
          <Slideshow slides={slideshowSlides} ariaLabel={`${c.brand} ${hasRealShots ? 'screenshots' : 'ad creatives'}`} />
        </div>
      </section>

      {hasRealShots && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Ad creative I'd run</h2>
          <p className="mt-2 text-sm text-muted">
            Four angles I'd brief and test in parallel for {c.brand} — each one
            attacking a different reader state (problem, social proof, authority,
            curiosity).
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.creatives.map((cv, i) => (
              <div key={i} className="mx-auto w-full max-w-[320px]">
                <AdCreativeMock
                  angle={cv.angle}
                  hook={cv.hook}
                  headline={cv.headline}
                  cta={cv.cta}
                  brand={c.brand.toUpperCase()}
                  bottleLabel={c.landing.bottleLabel}
                  image={c.realScreenshots?.[i % c.realScreenshots.length]}
                  theme={c.theme}
                  bg={c.theme.bg}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* A/B test */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-ink">A/B test snapshot</h2>
        <div className="mt-5 overflow-hidden rounded-2xl border border-hairline bg-white">
          <ABTestMock
            winner={c.abTest.winner}
            lift={c.abTest.lift}
            metric={c.abTest.metric}
            headlineA={c.landing.headlineA}
            headlineB={c.landing.headlineB}
            subhead={c.landing.subhead}
            brand={c.brand}
            bottleLabel={c.landing.bottleLabel}
            flavor={c.landing.flavor}
            screenshotA={c.realScreenshots?.[0]}
            screenshotB={c.realScreenshots?.[1] ?? c.realScreenshots?.[0]}
            theme={c.theme}
          />
        </div>
      </section>

      {/* Email + (Checkout for DTC, or second Email for non-DTC) */}
      <section className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-2">Email · lifecycle</p>
          <EmailMock
            from={`Nurudeen at ${c.brand}`}
            subject={c.emails[0].subject}
            preheader={c.emails[0].preheader}
            body={c.emails[0].body}
            cta={c.emails[0].cta}
          />
        </div>
        {isDTC ? (
          <div>
            <p className="eyebrow mb-2">Checkout · order bump</p>
            <MockBrowser url={`${c.url} · checkout`}>
              <CheckoutMock brand={c.brand} />
            </MockBrowser>
          </div>
        ) : (
          c.emails[1] && (
            <div>
              <p className="eyebrow mb-2">Email · activation</p>
              <EmailMock
                from={`Nurudeen at ${c.brand}`}
                subject={c.emails[1].subject}
                preheader={c.emails[1].preheader}
                body={c.emails[1].body}
                cta={c.emails[1].cta}
              />
            </div>
          )
        )}
      </section>

      {/* Results dashboard */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-ink">The numbers</h2>
        <div className="mt-5">
          <MockBrowser url={isDTC ? 'app.shopify.com/analytics' : 'app.posthog.com/dashboards'}>
            <DashboardMock
              title={`${c.brand} · Funnel performance`}
              steps={
                isDTC
                  ? [
                      { step: 'Ad impressions', value: '184,210', pct: 100 },
                      { step: 'Landing visits', value: '5,236', pct: 62 },
                      { step: 'Add to cart', value: '1,418', pct: 38 },
                      { step: 'Checkout started', value: '894', pct: 24 },
                      { step: 'Purchases', value: '614', pct: 16 },
                    ]
                  : undefined
              }
            />
          </MockBrowser>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-hairline">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="bg-chip text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Metric</th>
                <th className="px-4 py-3 font-medium">Before</th>
                <th className="px-4 py-3 font-medium">After</th>
                <th className="px-4 py-3 font-medium">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline bg-white">
              {c.metrics.map((m) => (
                <tr key={m.label}>
                  <td className="px-4 py-3 font-medium text-ink">{m.label}</td>
                  <td className="px-4 py-3 font-mono text-muted">{m.before}</td>
                  <td className="px-4 py-3 font-mono font-semibold text-ink">{m.after}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-pill bg-accentSoft px-2 py-0.5 font-mono text-xs text-accent">
                      {m.delta}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Testimonial */}
      <blockquote className="mt-14 max-w-[640px] border-l-2 border-ink pl-5 text-lg italic leading-[1.5] text-ink">
        "{c.testimonial.quote}"
        <footer className="mt-3 not-italic">
          <p className="text-sm font-medium text-ink">{c.testimonial.name}</p>
          <p className="text-xs text-muted">{c.testimonial.role}</p>
        </footer>
      </blockquote>

      {/* Tools */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Tools used</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {c.tools.map((t) => (
            <span
              key={t}
              className="rounded-pill border border-hairline bg-white px-3 py-1 text-sm text-ink"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Prev / Next */}
      <nav className="mt-20 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          to={`/work/${prev.slug}`}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-hairline bg-white p-5 transition hover:bg-chip"
        >
          <div>
            <p className="text-xs uppercase tracking-wide text-muted">Previous</p>
            <p className="mt-1 font-medium text-ink">{prev.brand}</p>
          </div>
          <ArrowLeft
            size={18}
            className="text-muted transition group-hover:-translate-x-0.5 group-hover:text-ink"
          />
        </Link>
        <Link
          to={`/work/${next.slug}`}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-hairline bg-white p-5 transition hover:bg-chip"
        >
          <div>
            <p className="text-xs uppercase tracking-wide text-muted">Next</p>
            <p className="mt-1 font-medium text-ink">{next.brand}</p>
          </div>
          <ArrowRight
            size={18}
            className="text-muted transition group-hover:translate-x-0.5 group-hover:text-ink"
          />
        </Link>
      </nav>
    </article>
  );
}
