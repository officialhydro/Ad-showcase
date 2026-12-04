import React from 'react';
import type { AdPlacement } from '../data/ads';

interface AdUnitProps {
  ad: AdPlacement;
}

export const AdUnit: React.FC<AdUnitProps> = ({ ad }) => {
  const isHorizontal =
    ad.placement === 'leaderboard' || ad.placement === 'horizontal-banner';
  const isTallSidebar = ad.placement === 'sidebar-tall';

  return (
    <a
      href={ad.destinationUrl}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`ad-unit ad-unit--${ad.placement}`}
      aria-label={`${ad.label}: ${ad.advertiser} — ${ad.headline} (opens ${ad.displayUrl})`}
    >
      <div className="ad-unit__meta">
        <span className="ad-badge">{ad.label}</span>
        <span className="ad-format">{ad.formatTag}</span>
      </div>

      <div
        className={`ad-unit__body ${
          isHorizontal ? 'ad-unit__body--horizontal' : ''
        } ${isTallSidebar ? 'ad-unit__body--tall' : ''}`}
      >
        <div className="ad-unit__brand-row">
          <span
            className="ad-brand-mark"
            style={{ backgroundColor: ad.brandColor }}
            aria-hidden="true"
          >
            {ad.brandInitials}
          </span>
          <div className="ad-brand-info">
            <span className="ad-advertiser">{ad.advertiser}</span>
            <span className="ad-display-url">{ad.displayUrl}</span>
          </div>
        </div>

        <div className="ad-unit__copy">
          <h3 className="ad-headline">{ad.headline}</h3>
          <p className="ad-description">{ad.description}</p>
        </div>

        <div className="ad-unit__action">
          <span className="ad-cta">
            {ad.ctaText}
            <span className="ad-cta-arrow" aria-hidden="true">
              {' '}
              ↗
            </span>
          </span>
        </div>
      </div>
    </a>
  );
};
