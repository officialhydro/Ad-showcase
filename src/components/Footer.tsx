import React from 'react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer id="footer-disclosure" className="site-footer">
      <div className="container footer-inner">
        <div className="footer-policies">
          <section className="policy-block" aria-labelledby="disclosure-heading">
            <h2 id="disclosure-heading" className="policy-title">
              Advertising Disclosure
            </h2>
            <p className="policy-text">
              Vellum Ad Showcase is a single-page demonstration of standard
              digital sponsorship placements. Every placement on this page is
              explicitly labeled <strong>Sponsored</strong> or{' '}
              <strong>Advertisement</strong>. Clicking any placement opens the
              advertiser&apos;s configured destination URL directly in a new tab
              using standard, transparent links (
              <code>rel=&quot;noopener noreferrer sponsored&quot;</code>) without
              intermediary redirects, popunders, or automated click tracking.
            </p>
          </section>

          <section className="policy-block" aria-labelledby="privacy-heading">
            <h2 id="privacy-heading" className="policy-title">
              Privacy Policy
            </h2>
            <p className="policy-text">
              This website is a static client-side showcase with no backend, no
              database, and no behavioral tracking cookies. We do not collect,
              store, or sell personal information. External links lead to
              third-party advertiser pages governed by their respective privacy
              policies.
            </p>
          </section>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {CURRENT_YEAR} Vellum Ad Showcase. Static advertising layout
            demonstration.
          </p>
          <div className="footer-links">
            <a href="#top" className="footer-link">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
