import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section className="container-x pt-12 sm:pt-20">
      <p className="eyebrow">About</p>
      <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
        Sales funnel strategist with a software-engineering brain.
      </h1>

      <div className="mt-8 space-y-5 text-lg leading-[1.6] text-muted">
        <p>
          I'm Nurudeen Yusuf, based in Abuja, Nigeria. I help product teams turn
          cold traffic into customers — across AI products, SaaS, consumer apps,
          nonprofits, and DTC brands.
        </p>
        <p>
          I started as a software engineer building scalable backend systems and
          AI-powered products. Which sounds like the wrong background for a copy
          and creative role — until you actually need someone who reads dashboards
          for fun, ships a working A/B test in an afternoon, and can wire PostHog
          to Customer.io to Webflow without making the founder do it.
        </p>
        <p>
          My obsession is the seam between <span className="text-ink">words</span>{' '}
          and <span className="text-ink">numbers</span>: the line of copy that
          moves CVR 38%, the offer that doubles AOV, the ad angle that drops CAC
          by half. Five funnels shipped — SaaS, AI, consumer, nonprofit, DTC —
          and the dashboards behind every one of them.
        </p>
        <p>
          I take on a maximum of three engagements at a time, one per category.
          If we're a fit, you'll get a free funnel audit in your first week as
          the cost of starting.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href="mailto:nurudeeny17@gmail.com?subject=Funnel%20strategist%20role"
          className="btn-dark"
        >
          Email me <ArrowUpRight size={16} className="ml-1" />
        </a>
        <a href="/#audit" className="btn-ghost">
          Get a free funnel audit
        </a>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Currently</h2>
        <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
          <li className="flex items-baseline justify-between gap-6 py-4">
            <div>
              <p className="font-medium text-ink">Sales funnel strategist · Artemis Hiring</p>
              <p className="text-sm text-muted">Cold-to-paid funnel · 7-touch activation · visit→signup 4.1% → 12.4%</p>
            </div>
            <span className="font-mono text-xs text-muted">2026 – Present</span>
          </li>
          <li className="flex items-baseline justify-between gap-6 py-4">
            <div>
              <p className="font-medium text-ink">Sales funnel strategist · Reeka</p>
              <p className="text-sm text-muted">B2B demo funnel · ROI calculator · trial→paid 19% → 28%</p>
            </div>
            <span className="font-mono text-xs text-muted">2026</span>
          </li>
          <li className="flex items-baseline justify-between gap-6 py-4">
            <div>
              <p className="font-medium text-ink">Sales funnel strategist · Orukọ-mi</p>
              <p className="text-sm text-muted">Viral capture loop · 5-email series · 24k newsletter subs</p>
            </div>
            <span className="font-mono text-xs text-muted">2026</span>
          </li>
          <li className="flex items-baseline justify-between gap-6 py-4">
            <div>
              <p className="font-medium text-ink">Sales funnel strategist · Pathfinders for Hope</p>
              <p className="text-sm text-muted">Donor + applicant intake funnel · AI scoring · applications +3.1x</p>
            </div>
            <span className="font-mono text-xs text-muted">2026</span>
          </li>
          <li className="flex items-baseline justify-between gap-6 py-4">
            <div>
              <p className="font-medium text-ink">Funnel strategist · DTC supplement consulting</p>
              <p className="text-sm text-muted">VSL funnels, lifecycle email, and offer design for direct-to-consumer supplement brands.</p>
            </div>
            <span className="font-mono text-xs text-muted">2025</span>
          </li>
          <li className="flex items-baseline justify-between gap-6 py-4">
            <div>
              <p className="font-medium text-ink">Software engineer · independent</p>
              <p className="text-sm text-muted">Backend systems & AI products · the dashboard-reading brain</p>
            </div>
            <span className="font-mono text-xs text-muted">2023 – 2025</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
