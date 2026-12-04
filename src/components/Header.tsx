import React from 'react';

const NAV_LINKS = [
  { href: '#leaderboard', label: 'Leaderboard' },
  { href: '#featured-grid', label: 'Ad Grid' },
  { href: '#medium-rectangles', label: 'Rectangles' },
  { href: '#additional-banners', label: 'Banners' },
  { href: '#footer-disclosure', label: 'Disclosure' },
];

export const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-logo" aria-label="Vellum Ad Showcase Home">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <rect x="6" y="6" width="12" height="4" rx="1" fill="currentColor" />
            <rect
              x="6"
              y="12"
              width="5"
              height="6"
              rx="1"
              fill="currentColor"
              opacity="0.45"
            />
            <rect
              x="13"
              y="12"
              width="5"
              height="6"
              rx="1"
              fill="currentColor"
              opacity="0.8"
            />
          </svg>
          <span className="brand-name">Vellum</span>
          <span className="brand-subtitle">Ad Showcase</span>
        </a>

        <nav className="site-nav" aria-label="Primary sections">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
