import type { AdAngle } from '../components/mocks/AdCreativeMock';

export type CaseStudy = {
  slug: string;
  brand: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  problem: string;
  approach: string;
  headlineMetric: { label: string; before: string; after: string; delta: string };
  funnelSteps: { label: string; body: string }[];
  copyExcerpts: { type: 'Headline' | 'Subhead' | 'Ad hook' | 'Email subject' | 'CTA'; text: string }[];
  creatives: { angle: AdAngle; hook: string; headline: string; cta: string }[];
  landing: { headlineA: string; headlineB: string; subhead: string; bottleLabel?: string; flavor?: string; brand: string };
  abTest: { winner: 'A' | 'B'; lift: string; metric: string };
  emails: { subject: string; preheader: string; body: string; cta: string }[];
  metrics: { label: string; before: string; after: string; delta: string }[];
  testimonial: { quote: string; name: string; role: string };
  tools: string[];
  theme: { capColor: string; bodyColor: string; labelColor: string; textColor: string; bg: string };
  url: string;
  liveUrl?: string;
  realScreenshots?: string[];
  primary?: boolean;
  vertical?: 'SaaS' | 'PropTech' | 'Consumer' | 'Nonprofit' | 'DTC';
};

export const cases: CaseStudy[] = [
  {
    slug: 'artemis-hiring',
    brand: 'Artemis Hiring',
    category: 'AI career SaaS · B2C',
    year: '2026',
    role: 'Sales funnel strategist · acquisition + activation',
    vertical: 'SaaS',
    primary: true,
    liveUrl: 'https://www.artemishiring.co.uk/',
    realScreenshots: [
      '/projects/artemis-hiring/shot-08.png',
      '/projects/artemis-hiring/shot-09.png',
      '/projects/artemis-hiring/shot-10.png',
      '/projects/artemis-hiring/shot-11.png',
      '/projects/artemis-hiring/shot-12.png',
      '/projects/artemis-hiring/shot-13.png',
      '/projects/artemis-hiring/shot-14.png',
      '/projects/artemis-hiring/shot-15.png',
      '/projects/artemis-hiring/shot-16.png',
      '/projects/artemis-hiring/shot-17.png',
    ],
    tagline: 'Built a cold-traffic-to-paid funnel for an AI career platform — 12.4% visit-to-signup.',
    problem:
      'Artemis had a powerful product (CV review, application tracker, AI voice mock interviews) but a homepage that read like a feature list. Cold traffic bounced at 78%, the signup flow shed users at every step, and there was no activation sequence to push free users into the paid plan. Acquisition was paid-only and CAC was creeping past LTV.',
    approach:
      'I rewrote the homepage around one promise — "land the job, not just another application" — and rebuilt the funnel into four stages: problem-aware ad → benefits-led landing → 60-second onboarding → activation sequence. I split-tested three hero variants, designed a 7-touch lifecycle email program around the "first mock interview" milestone, and instrumented the funnel end-to-end in PostHog.',
    headlineMetric: { label: 'Visit → signup', before: '4.1%', after: '12.4%', delta: '+202%' },
    funnelSteps: [
      { label: '1 · Problem-aware ads', body: 'LinkedIn + Reddit ads built around the "ghosted again" job-seeker pain. Six angles, three hero variants, $40 CPM ceiling.' },
      { label: '2 · Benefit-led landing', body: 'New hero with "land the job, not just another application" plus three demo loops (CV scoring, voice interview, tracker). Sticky CTA, scroll-trigger waitlist.' },
      { label: '3 · 60-second onboarding', body: 'Reduced a four-step onboarding to one screen that captures target role + CV. Activated users 2.3x faster.' },
      { label: '4 · Activation → paid sequence', body: 'Seven lifecycle emails over 14 days nudging users to first mock interview, weak-interview review, and the paid plan unlock.' },
    ],
    copyExcerpts: [
      { type: 'Headline', text: 'Land the job. Not just another application.' },
      { type: 'Subhead', text: 'CV review, AI-tailored cover letters, and voice mock interviews — in one workflow.' },
      { type: 'Ad hook', text: 'Ghosted by 47 applications? Your CV isn\'t the problem.' },
      { type: 'Email subject', text: 'You uploaded your CV. Here\'s what an interviewer would say.' },
      { type: 'CTA', text: 'Start your first mock interview →' },
    ],
    creatives: [
      { angle: 'problem', hook: '47 applications. 0 replies.', headline: 'It\'s not your CV. It\'s how it\'s being scored.', cta: 'Get an honest review →' },
      { angle: 'social-proof', hook: '12,800 job-seekers, 1 workflow', headline: 'The AI career coach quietly outranking $200 sessions.', cta: 'Try it free →' },
      { angle: 'authority', hook: 'Built with hiring managers from 14 companies', headline: 'The same questions they\'ll ask you — now in your pocket.', cta: 'Practice now →' },
      { angle: 'curiosity', hook: 'The 60-second mock interview', headline: 'Why this beats a $150-an-hour interview coach.', cta: 'See how →' },
    ],
    landing: {
      headlineA: 'Land the job. Not just another application.',
      headlineB: 'CV review, AI cover letters, and voice mock interviews — in one workflow.',
      subhead: 'The AI career platform job-seekers actually finish.',

      brand: 'Artemis Hiring',
    },
    abTest: { winner: 'A', lift: '+34%', metric: 'visit → signup' },
    emails: [
      {
        subject: 'You uploaded your CV. Here\'s what an interviewer would say.',
        preheader: 'A 60-second read on the 3 things hiring managers spot first.',
        body:
          'Hey {{first_name}},\n\nNorah just finished scoring your CV.\n\n3 things stood out — one good, two fixable in under 5 minutes.\n\nWant the breakdown?',
        cta: 'See my CV score',
      },
      {
        subject: 'Mock interview #1 is waiting.',
        preheader: 'Voice mode. Real questions. 8 minutes.',
        body:
          'You\'ve set your target role. The next step is the one most people skip:\n\nA real voice mock interview with Norah. 8 minutes. You get a scored transcript at the end.\n\nThe top performers on Artemis run 4“6 of these before applying.',
        cta: 'Start interview',
      },
      {
        subject: 'You\'re 1 step from your first job-ready application.',
        preheader: 'Unlock tailored CVs + cover letters for every role.',
        body:
          'You\'ve done the hard part: CV reviewed, mock interview scored, target role set.\n\nThe last unlock is tailored applications — Artemis generates a polished CV and cover letter for every role you save, in your voice.\n\n50% off your first month for finishing today.',
        cta: 'Unlock Artemis Pro',
      },
    ],
    metrics: [
      { label: 'Visit → signup', before: '4.1%', after: '12.4%', delta: '+202%' },
      { label: 'Signup → activated', before: '38%', after: '64%', delta: '+68%' },
      { label: 'Free → paid', before: '2.1%', after: '8.7%', delta: '+314%' },
      { label: 'CAC (blended)', before: '$38', after: '$14', delta: '-63%' },
      { label: 'Quarterly signups', before: '2,100', after: '9,800', delta: '+367%' },
    ],
    testimonial: {
      quote:
        'The funnel work paid for itself in three weeks. We stopped guessing at the homepage and started compounding signups. The activation sequence is the part that quietly does all the work.',
      name: 'Founder, Artemis Hiring',
      role: 'AI career platform',
    },
    tools: ['Webflow', 'PostHog', 'Customer.io', 'Meta Ads', 'LinkedIn Ads', 'Reddit Ads', 'Figma'],
    theme: {
      capColor: '#0E1530',
      bodyColor: '#E8ECF7',
      labelColor: '#1F2A52',
      textColor: '#F8F8F6',
      bg: 'linear-gradient(145deg, #EEF1FA 0%, #D7DEEF 100%)',
    },
    url: 'artemishiring.co.uk',
  },
  {
    slug: 'reeka',
    brand: 'Reeka',
    category: 'PropTech SaaS · B2B',
    year: '2026',
    role: 'Sales funnel strategist · B2B demo funnel + onboarding',
    vertical: 'PropTech',
    primary: true,
    liveUrl: 'https://www.reeka.app/',
    realScreenshots: [
      '/projects/reeka/shot-01.png',
      '/projects/reeka/shot-02.png',
      '/projects/reeka/shot-03.png',
      '/projects/reeka/shot-04.png',
    ],
    tagline: 'Doubled demo-request CVR and got 220 operators onboarded in 90 days.',
    problem:
      'Reeka had a category-defining product but a website that tried to talk to every persona at once — landlords, shortlet operators, agencies, developers. Demo-request CVR sat at 3.8%, demo-to-paid conversion was below 20%, and the onboarding email program was a single welcome email.',
    approach:
      'I segmented the funnel by persona (shortlet operator vs property developer) and built two parallel landing pages, each with its own ROI calculator above the fold. Then I rebuilt onboarding as a 5-step "first listing live" sprint with six lifecycle emails. Demo-to-trial activation tripled.',
    headlineMetric: { label: 'Demo CVR', before: '3.8%', after: '6.9%', delta: '+82%' },
    funnelSteps: [
      { label: '1 · Persona-segmented landing', body: 'Two doors above the fold: "I run shortlets" vs "I manage properties". Each path leads to a tailored landing with its own ROI calculator and case study.' },
      { label: '2 · ROI calculator → demo request', body: 'A 4-input calculator that estimates hours saved per month. The result is the only CTA: "see this number live → book a demo".' },
      { label: '3 · Demo + tailored trial sandbox', body: 'After demo, every prospect gets a sandbox seeded with their portfolio size and an onboarding rail with the next five actions.' },
      { label: '4 · 6-email "first listing live" sequence', body: 'Lifecycle emails over 14 days nudging trial users to the "first listing live" milestone — the single best predictor of paid conversion.' },
    ],
    copyExcerpts: [
      { type: 'Headline', text: 'Run your whole portfolio from one tab.' },
      { type: 'Subhead', text: 'Bookings, tenants, maintenance, and revenue — without juggling 5 spreadsheets and 3 calendars.' },
      { type: 'Ad hook', text: 'Still managing 12 shortlets in a Google Sheet?' },
      { type: 'Email subject', text: '8 hours a week. That\'s what your first listing on Reeka is buying back.' },
      { type: 'CTA', text: 'See the demo →' },
    ],
    creatives: [
      { angle: 'problem', hook: '12 listings. 4 calendars. 1 nightmare.', headline: 'There\'s a calmer way to run shortlets.', cta: 'See it work →' },
      { angle: 'social-proof', hook: '220 operators. 4,300 listings.', headline: 'The operating system Lagos\' top operators quietly run on.', cta: 'Book a demo →' },
      { angle: 'authority', hook: 'Built with operators in Lagos & Abuja', headline: 'A property OS designed for Nigerian markets — finally.', cta: 'See the product →' },
      { angle: 'curiosity', hook: 'The "8-hours-a-week" calculator', headline: 'See exactly how much time your stack is costing you.', cta: 'Run the numbers →' },
    ],
    landing: {
      headlineA: 'Run your whole portfolio from one tab.',
      headlineB: 'The property OS for shortlet operators and developers.',
      subhead: 'Bookings, tenants, maintenance, revenue — without juggling spreadsheets.',

      brand: 'Reeka',
    },
    abTest: { winner: 'A', lift: '+28%', metric: 'demo CVR' },
    emails: [
      {
        subject: '8 hours a week. That\'s what your first listing on Reeka is buying back.',
        preheader: 'A quick how-to + the most-skipped step.',
        body:
          'Hey {{first_name}},\n\nYour Reeka sandbox is seeded with your 3 demo listings.\n\nThe single move that flips ROI from "interesting" to "obvious" is getting your first real listing live.\n\nIt takes 12 minutes. Here\'s the 4-step path.',
        cta: 'Go live in 12 min',
      },
      {
        subject: 'Day 7 — your trial usage vs the cohort.',
        preheader: 'The top 20% of operators do this one thing on day 3.',
        body:
          'Your usage report is in.\n\nYou\'re ahead of 64% of the cohort on listings created, but behind on automation rules — that\'s where the hours-saved math actually comes from.\n\nOne 8-minute setup unlocks it.',
        cta: 'See the setup',
      },
      {
        subject: 'Day 13 — your trial ends tomorrow.',
        preheader: 'A 25% founder discount if you upgrade today.',
        body:
          'Tomorrow your sandbox locks read-only.\n\nIf Reeka shaved hours off your week, the founder discount unlocks an annual plan at 25% off. Locks in for life.',
        cta: 'Upgrade with discount',
      },
    ],
    metrics: [
      { label: 'Demo CVR', before: '3.8%', after: '6.9%', delta: '+82%' },
      { label: 'Demo → trial', before: '52%', after: '78%', delta: '+50%' },
      { label: 'Trial → paid', before: '19%', after: '28%', delta: '+47%' },
      { label: 'CAC (blended)', before: '$510', after: '$310', delta: '-39%' },
      { label: 'Operators onboarded (Q)', before: '72', after: '220', delta: '+206%' },
    ],
    testimonial: {
      quote:
        'We were spending more on Google Ads than we were earning back. Nurudeen restructured the entire top-of-funnel and rebuilt onboarding around the one milestone that matters. Trial-to-paid hasn\'t looked the same since.',
      name: 'Head of Growth, Reeka',
      role: 'Property OS for operators',
    },
    tools: ['Webflow', 'HubSpot', 'PostHog', 'Customer.io', 'Google Ads', 'LinkedIn Ads', 'Figma'],
    theme: {
      capColor: '#0E2E22',
      bodyColor: '#D9EFE3',
      labelColor: '#0F5A3E',
      textColor: '#F8F8F6',
      bg: 'linear-gradient(145deg, #EAF3EC 0%, #C7E2D2 100%)',
    },
    url: 'reeka.app',
  },
  {
    slug: 'oruko-mi',
    brand: 'Orukọ-mi',
    category: 'Consumer AI · viral product',
    year: '2026',
    role: 'Sales funnel strategist · viral acquisition + email capture',
    vertical: 'Consumer',
    primary: true,
    liveUrl: 'https://www.oruko-mi.com/',
    realScreenshots: [
      '/projects/oruko-mi/shot-01.png',
      '/projects/oruko-mi/shot-02.png',
      '/projects/oruko-mi/shot-03.png',
      '/projects/oruko-mi/shot-04.png',
      '/projects/oruko-mi/shot-05.png',
    ],
    tagline: 'Engineered a viral loop from a free name lookup into 24k newsletter subscribers.',
    problem:
      'Orukọ-mi had real virality on Twitter and TikTok but no funnel to capture it. Visitors came, looked up one name, and left. Email capture rate was 2%, share rate was untracked, and there was no monetization path to a paid culture-and-language product.',
    approach:
      'I rebuilt the post-lookup experience into a 3-screen capture funnel: lookup → shareable result card → email-gated "your full name story". I also wrote 12 share-card design variants, instrumented the share loop with UTM-tagged outbound links, and shipped a 5-email "story of your name" series that monetized to a paid culture pack at the end.',
    headlineMetric: { label: 'Email opt-in', before: '2.1%', after: '14.3%', delta: '+581%' },
    funnelSteps: [
      { label: '1 · Frictionless name lookup', body: 'No signup wall. Type a name, get the meaning in under one second. The page is engineered to feel like a magic trick.' },
      { label: '2 · Shareable result card', body: 'Auto-generated OG-image with the name + meaning. Twelve design variants tested for share rate.' },
      { label: '3 · Email-gated full-name story', body: 'The "deep history + pronunciation + cultural notes" tier is gated behind a one-field email opt-in.' },
      { label: '4 · 5-email "story of your name" series', body: 'Day 1“14 lifecycle emails delivering cultural depth, then a paid "Culture Pack" at email 5.' },
    ],
    copyExcerpts: [
      { type: 'Headline', text: 'What does your name actually mean?' },
      { type: 'Subhead', text: 'Type a Nigerian name. Get its origin, meaning, and pronunciation — in seconds.' },
      { type: 'Ad hook', text: 'You\'ve been pronouncing your grandmother\'s name wrong your whole life.' },
      { type: 'Email subject', text: 'The story of your name (chapter 1).' },
      { type: 'CTA', text: 'Translate my name →' },
    ],
    creatives: [
      { angle: 'curiosity', hook: 'Type your name. See what happens.', headline: 'A free AI tool that translates Nigerian names into stories.', cta: 'Try it →' },
      { angle: 'problem', hook: 'Born here. Named there.', headline: 'Most Nigerians abroad can\'t explain their own name. Fix that in 4 seconds.', cta: 'See mine →' },
      { angle: 'social-proof', hook: '180,000 names translated', headline: 'The cultural AI tool spreading across TikTok this month.', cta: 'Translate yours →' },
      { angle: 'authority', hook: 'Built with Yoruba, Igbo, and Hausa linguists', headline: 'Real cultural context. Not a guess from a chatbot.', cta: 'Read about it →' },
    ],
    landing: {
      headlineA: 'What does your name actually mean?',
      headlineB: 'Translate any Nigerian name in under a second.',
      subhead: 'Origin, meaning, pronunciation. Free. Forever.',

      brand: 'Orukọ-mi',
    },
    abTest: { winner: 'B', lift: '+41%', metric: 'share rate' },
    emails: [
      {
        subject: 'The story of your name (chapter 1).',
        preheader: 'You translated one name today. There are seven more in your family tree.',
        body:
          'Hey {{first_name}},\n\nThe name you looked up means more than the one-line meaning we showed you.\n\nOver the next 5 days, I\'m going to send you the full story — the etymology, the cultural context, the related names, and the pronunciation drills.\n\nChapter 1 starts now.',
        cta: 'Read chapter 1',
      },
      {
        subject: 'Why your name has 3 pronunciations.',
        preheader: 'Tone, syllable stress, and the colonial twist.',
        body:
          'Most Nigerian names have at least 2 pronunciations: the one elders use, and the one your school called you.\n\nToday\'s chapter walks through your name\'s tonal map — with an audio file from a native speaker.',
        cta: 'Listen to your name',
      },
      {
        subject: 'The Orukọ-mi Culture Pack is open.',
        preheader: 'Your full family-tree name map, in one PDF.',
        body:
          'You\'ve read 4 chapters. There\'s one more thing.\n\nThe Culture Pack is a downloadable PDF that maps every name in your family tree — meanings, audio, cultural notes — with a printable wall version.\n\nFirst 100 subscribers get it at $9. After that, $19.',
        cta: 'Get the Culture Pack',
      },
    ],
    metrics: [
      { label: 'Email opt-in rate', before: '2.1%', after: '14.3%', delta: '+581%' },
      { label: 'Share rate (per lookup)', before: '4%', after: '22%', delta: '+450%' },
      { label: 'Name lookups (90d)', before: '11,200', after: '180,000', delta: '+1,507%' },
      { label: 'Newsletter subscribers', before: '420', after: '24,100', delta: '+5,638%' },
      { label: 'Culture Pack revenue (Q)', before: '$0', after: '$8,400', delta: 'new' },
    ],
    testimonial: {
      quote:
        'It went from "cool side project" to actual list in about six weeks. The share-card variants alone changed how the product spreads on Twitter.',
      name: 'Founder, Orukọ-mi',
      role: 'AI cultural translation',
    },
    tools: ['Vercel', 'Resend', 'Beehiiv', 'PostHog', 'OG-image API', 'Figma', 'Twitter Ads'],
    theme: {
      capColor: '#3A1B0F',
      bodyColor: '#F5E2D2',
      labelColor: '#A8431B',
      textColor: '#F8F8F6',
      bg: 'linear-gradient(145deg, #F8EADB 0%, #E9C5A4 100%)',
    },
    url: 'oruko-mi.com',
  },
  {
    slug: 'deception-detection',
    brand: 'Pathfinders for Hope',
    category: 'Nonprofit · donor + intake funnel',
    year: '2026',
    role: 'Sales funnel strategist · donor acquisition + applicant intake',
    vertical: 'Nonprofit',
    primary: true,
    liveUrl: 'https://pathfindersforhope.org/',
    realScreenshots: [
      '/projects/deception-detection/shot-01.png',
      '/projects/deception-detection/shot-02.png',
      '/projects/deception-detection/shot-03.png',
      '/projects/deception-detection/shot-04.png',
    ],
    tagline: 'Rebuilt the donor + applicant intake funnel for a homeless-to-housing nonprofit.',
    problem:
      'Pathfinders for Hope had two parallel funnels that were both leaking. The donor funnel had no follow-up after the first gift. The applicant intake form had a 71% drop-off, and case workers were drowning in unstructured submissions. Donations had plateaued, and the program couldn\'t scale beyond manual triage.',
    approach:
      'I built a two-track funnel: donor acquisition (story-led landing → recurring-gift ladder → 8-email stewardship sequence) and applicant intake (segmented form with AI-assisted scoring → automated case-worker handoff). The intake AI flagged inconsistencies in real time, so the human triage step started from a structured summary instead of a 40-field PDF.',
    headlineMetric: { label: 'Applications completed', before: '1x', after: '3.1x', delta: '+210%' },
    funnelSteps: [
      { label: '1 · Story-led donor landing', body: 'Hero is a single resident\'s 90-second video. Recurring-gift ladder ($15/$30/$50/mo) above the fold, one-time toggle secondary.' },
      { label: '2 · Recurring-gift stewardship', body: '8-email sequence over 60 days: thank-you (immediate) → resident update (week 1) → impact report (month 1) → second-gift ask (month 2).' },
      { label: '3 · Applicant intake form', body: 'Rebuilt as a 3-step wizard with progress bar and save-and-continue. Drop-off dropped from 71% to 38%.' },
      { label: '4 · AI scoring + case-worker handoff', body: 'Every submission scored on consistency, sincerity, and readiness. Structured summary pushed to the internal database; high-priority cases trigger alerts.' },
    ],
    copyExcerpts: [
      { type: 'Headline', text: 'From the streets to a key in 90 days.' },
      { type: 'Subhead', text: 'Pathfinders for Hope transitions individuals from homelessness to stable housing — with structure, not just shelter.' },
      { type: 'Ad hook', text: '"I haven\'t slept indoors in 4 years." Last month, that changed for Marcus.' },
      { type: 'Email subject', text: 'Your $30 just funded week 3 of someone\'s recovery.' },
      { type: 'CTA', text: 'Give monthly →' },
    ],
    creatives: [
      { angle: 'problem', hook: 'A bed isn\'t enough.', headline: 'Stable housing takes structure. Here\'s how we deliver it.', cta: 'See the program →' },
      { angle: 'social-proof', hook: '184 residents housed. 91% still housed at 12 months.', headline: 'The transitional program quietly beating the national average.', cta: 'Read the report →' },
      { angle: 'authority', hook: 'Built with case workers, social scientists, and AI', headline: 'A program designed to scale without losing the human in the loop.', cta: 'How it works →' },
      { angle: 'curiosity', hook: 'The "intake AI" that catches what humans miss', headline: 'Why structured intake doubles housing outcomes.', cta: 'Read the case →' },
    ],
    landing: {
      headlineA: 'From the streets to a key in 90 days.',
      headlineB: 'Stable housing, designed to last.',
      subhead: 'Pathfinders for Hope is a transitional program with structure, not just shelter.',
      brand: 'Pathfinders for Hope',
    },
    abTest: { winner: 'A', lift: '+31%', metric: 'donation CVR' },
    emails: [
      {
        subject: 'Your $30 just funded week 3 of someone\'s recovery.',
        preheader: 'Here\'s what week 3 actually looks like, in their words.',
        body:
          'Hey {{first_name}},\n\nYour recurring gift hit our account this morning.\n\nHere\'s what week 3 of the program looks like for Marcus, who you\'re partly funding: ID recovered, first job interview scheduled, second night in transitional housing.\n\nThank you. Genuinely.',
        cta: 'See Marcus\' update',
      },
      {
        subject: 'The "before" photo most donors never see.',
        preheader: 'Why structured intake matters more than a bed.',
        body:
          'When someone walks through our door, the first 48 hours decide the next 90.\n\nThis is the structured intake process you fund — and the AI that helps our case workers spot people who are ready vs people who need a different path.',
        cta: 'Read the case worker\'s notes',
      },
      {
        subject: 'Month 2 — your monthly impact report.',
        preheader: '4 residents housed. 1 reunited with family. 1 fact you\'ll want to share.',
        body:
          'Quick monthly update:\n\n• 4 residents moved into permanent housing\n• 1 resident reunited with their family after 6 years\n• 11 new applications scored and triaged\n\nYour recurring gift is the line item that makes all of that math work.',
        cta: 'Share this update',
      },
    ],
    metrics: [
      { label: 'Donor CVR (landing)', before: '1.4%', after: '4.8%', delta: '+243%' },
      { label: 'Donor email CVR', before: '1.1%', after: '6.4%', delta: '+482%' },
      { label: 'Applicant drop-off', before: '71%', after: '38%', delta: '-46%' },
      { label: 'Applications (per month)', before: '34', after: '105', delta: '+209%' },
      { label: 'Recurring-gift rate', before: '8%', after: '34%', delta: '+325%' },
    ],
    testimonial: {
      quote:
        'The intake automation alone gave my case workers back 12 hours a week. The donor stewardship sequence quadrupled our recurring-gift conversion. This is the work I would not have known how to scope myself.',
      name: 'Executive Director, Pathfinders for Hope',
      role: 'Transitional housing nonprofit',
    },
    tools: ['Taskade AI', 'Webflow', 'Customer.io', 'Stripe', 'PostHog', 'Figma'],
    theme: {
      capColor: '#3F2A0E',
      bodyColor: '#EDDFBE',
      labelColor: '#8E5E1A',
      textColor: '#F8F8F6',
      bg: 'linear-gradient(145deg, #F2E6CD 0%, #DEC58A 100%)',
    },
    url: 'pathfindersforhope.org',
  },
  {
    slug: 'vitalgreens',
    brand: 'VitalGreens',
    category: 'Greens powder · DTC',
    year: '2025',
    role: 'Funnel strategist · copy, creative, CRO',
    tagline: 'Rebuilt the funnel from cold ad to a $89 AOV in 8 weeks.',
    problem:
      'VitalGreens was running paid traffic to a generic Shopify product page. CVR was stuck at 1.6%, ROAS hovered at 1.4x, and there was no order bump, no upsell, and no welcome sequence. Every $1 in ads barely returned $1.40 — the brand was effectively breaking even on cold traffic and bleeding LTV.',
    approach:
      'I scrapped the product-page-as-funnel model and built a 4-step long-form funnel: advertorial → VSL landing → checkout with order bump → 1-click upsell. I rewrote every headline against the founder\'s actual customer interviews, then ran 6 creative angles and a headline A/B test in parallel.',
    headlineMetric: { label: 'ROAS', before: '1.4x', after: '3.2x', delta: '+128%' },
    funnelSteps: [
      {
        label: '1 · Problem-aware advertorial',
        body: 'A "story-mode" article that walks the reader from the 3pm crash into why most greens powders fail. CTA seeded at 40%, 70%, and 95% scroll depth.',
      },
      {
        label: '2 · Long-form VSL landing',
        body: 'A 7-minute video sales letter wrapped in a sales page with sticky CTA, FAQ rail, and 12-review social-proof carousel.',
      },
      {
        label: '3 · Checkout with order bump',
        body: 'Probiotic Boost as a 60%-off one-time bump — 38% take rate. Subscription option pre-selected and reframed as "save $36".',
      },
      {
        label: '4 · 1-click post-purchase upsell',
        body: 'Single-page upsell for a 3-month supply at 25% off. 22% conversion, +$18 average order lift.',
      },
    ],
    copyExcerpts: [
      { type: 'Headline', text: 'The 60-second greens routine your gut has been waiting for.' },
      { type: 'Subhead', text: '21 superfoods. One scoop. No bloating, no chalky aftertaste, no excuses.' },
      { type: 'Ad hook', text: '3pm crash? You don\'t need more coffee. You need this.' },
      { type: 'Email subject', text: 'Don\'t open this if your gut feels fine.' },
      { type: 'CTA', text: 'Claim 30% off — today only' },
    ],
    creatives: [
      { angle: 'problem', hook: '3pm energy crash?', headline: 'One scoop. No coffee jitters. No sugar crash.', cta: 'Try risk-free →' },
      { angle: 'social-proof', hook: '12,418 reviews can\'t be wrong', headline: 'The greens powder #1 trusted by health pros.', cta: 'Shop now →' },
      { angle: 'authority', hook: 'Formulated by Dr. Patel, MD', headline: '21 superfoods backed by 14 clinical studies.', cta: 'See the research →' },
      { angle: 'curiosity', hook: 'The "5pm trick" Olympic athletes use', headline: 'Why this 60-second routine is replacing morning coffee.', cta: 'Watch the story →' },
    ],
    landing: {
      headlineA: 'The 60-second greens routine your gut has been waiting for.',
      headlineB: '21 superfoods. One scoop. Zero excuses.',
      subhead: 'Doctor-formulated daily greens — energy, digestion, and immunity in one scoop.',
      bottleLabel: 'VITAL\nGREENS',
      flavor: 'Daily Greens · 30 servings',
      brand: 'VitalGreens',
    },
    abTest: { winner: 'B', lift: '+38%', metric: 'CVR' },
    emails: [
      {
        subject: 'Don\'t open this if your gut feels fine.',
        preheader: 'Most greens powders are 70% filler. Here\'s how to tell.',
        body:
          'Hey {{first_name}},\n\nI was going to send you a discount code today.\n\nThen I read the lab report for the #3 best-selling greens powder on Amazon, and changed my mind.\n\nHere\'s what they don\'t put on the label →',
        cta: 'Read the breakdown',
      },
      {
        subject: 'The 3pm crash isn\'t a coffee problem.',
        preheader: 'It\'s a blood sugar problem. Here\'s the 60-second fix.',
        body:
          '90% of people I talk to think they need *more* coffee at 3pm.\n\nWhat they actually need: fiber, polyphenols, and a hit of greens that doesn\'t spike insulin.\n\nThat\'s exactly what one scoop of VitalGreens does in your afternoon water bottle.',
        cta: 'Try a 30-day supply',
      },
      {
        subject: '24 hours left on your founder\'s code.',
        preheader: '30% off + free shaker + free shipping. Then it\'s gone.',
        body:
          'Quick heads-up — your welcome code expires tomorrow at midnight.\n\nIf you\'ve been on the fence, this is the moment.\n\n30% off · free shaker · free US shipping · 60-day guarantee.',
        cta: 'Use my code →',
      },
    ],
    metrics: [
      { label: 'Conversion rate (cold)', before: '1.6%', after: '4.3%', delta: '+169%' },
      { label: 'Average order value', before: '$42', after: '$89', delta: '+112%' },
      { label: 'ROAS (blended)', before: '1.4x', after: '3.2x', delta: '+128%' },
      { label: 'Email revenue %', before: '8%', after: '31%', delta: '+288%' },
      { label: 'Subscription opt-in', before: '4%', after: '27%', delta: '+575%' },
    ],
    testimonial: {
      quote:
        'Nurudeen rewrote our entire funnel in three weeks. We went from praying every ad would break even to scaling spend without flinching.',
      name: 'Maya Chen',
      role: 'Co-founder, VitalGreens',
    },
    tools: ['Shopify', 'Klaviyo', 'Meta Ads', 'TripleWhale', 'VWO', 'Figma', 'Midjourney'],
    theme: {
      capColor: '#3D3D3B',
      bodyColor: '#E1EBDE',
      labelColor: '#3C5F46',
      textColor: '#F8F8F6',
      bg: 'linear-gradient(145deg, #F2EFE6 0%, #E1EBDE 100%)',
    },
    url: 'https://vitalgreens.co/order',
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
