import MockBrowser from './MockBrowser';
import FunnelLandingMock from './mocks/FunnelLandingMock';
import type { CaseStudy } from '../data/cases';

type Props = {
  c: CaseStudy;
  variant?: 'A' | 'B';
};

/**
 * Renders a case study cover image inside a browser frame.
 * If the case has real screenshots, the first one is used; otherwise a
 * `FunnelLandingMock` is rendered with the case's landing/theme.
 */
export default function CaseCover({ c, variant = 'A' }: Props) {
  const hasReal = !!c.realScreenshots && c.realScreenshots.length > 0;
  const browserUrl = c.liveUrl
    ? c.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : c.url;

  return (
    <MockBrowser url={browserUrl}>
      {hasReal ? (
        <div className="aspect-[16/10] w-full overflow-hidden bg-chip">
          <img
            src={c.realScreenshots![0]}
            alt={`${c.brand} — live product`}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
        </div>
      ) : (
        <FunnelLandingMock
          variant={variant}
          brand={c.brand}
          headlineA={c.landing.headlineA}
          headlineB={c.landing.headlineB}
          subhead={c.landing.subhead}
          bottleLabel={c.landing.bottleLabel}
          flavor={c.landing.flavor}
          theme={c.theme}
        />
      )}
    </MockBrowser>
  );
}
