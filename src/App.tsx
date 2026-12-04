import { Header } from './components/Header';
import { AdUnit } from './components/AdUnit';
import { Footer } from './components/Footer';
import {
  AD_728X90_LEADERBOARD,
  AD_320X50_MOBILE,
  GRID_SLOTS,
  MEDIUM_RECTANGLE_SLOTS,
  HORIZONTAL_BANNER_SLOTS,
  SIDEBAR_SLOTS,
} from './data/ads';

export function App() {
  return (
    <div id="top" className="page-shell">
      <Header />

      <main className="main-content">
        {/* 2. Large Horizontal Sponsored Banner Placement */}
        <section
          id="leaderboard"
          className="container section-block"
          aria-labelledby="leaderboard-heading"
        >
          <div className="section-header">
            <h1 id="leaderboard-heading" className="page-title">
              Sponsored Placement Showcase
            </h1>
          </div>

          <div className="leaderboard-desktop">
            <AdUnit ad={AD_728X90_LEADERBOARD} />
          </div>
          <div className="leaderboard-mobile">
            <AdUnit ad={AD_320X50_MOBILE} />
          </div>
        </section>

        {/* Two-column area: Main Ad Placements + Desktop Sidebar */}
        <div className="container workspace-grid">
          <div className="primary-column">
            {/* 3. Grid Containing Multiple Advertisement Cards */}
            <section
              id="featured-grid"
              className="section-block"
              aria-labelledby="grid-heading"
            >
              <div className="section-label-row">
                <h2 id="grid-heading" className="section-title">
                  Featured Sponsor Grid
                </h2>
                <span className="section-meta">6 placements</span>
              </div>

              <div className="ad-card-grid">
                {GRID_SLOTS.map((ad) => (
                  <AdUnit key={ad.id} ad={ad} />
                ))}
              </div>
            </section>

            {/* 4. Medium Rectangle Advertisement Placements */}
            <section
              id="medium-rectangles"
              className="section-block"
              aria-labelledby="mrec-heading"
            >
              <div className="section-label-row">
                <h2 id="mrec-heading" className="section-title">
                  Medium Rectangle Placements
                </h2>
                <span className="section-meta">300 × 250</span>
              </div>

              <div className="mrec-grid">
                {MEDIUM_RECTANGLE_SLOTS.map((ad) => (
                  <AdUnit key={ad.id} ad={ad} />
                ))}
              </div>
            </section>

            {/* 5. Additional Horizontal Banner Placements */}
            <section
              id="additional-banners"
              className="section-block"
              aria-labelledby="banners-heading"
            >
              <div className="section-label-row">
                <h2 id="banners-heading" className="section-title">
                  Horizontal Banner Placements
                </h2>
                <span className="section-meta">728 × 90 · 468 × 60 · 320 × 50</span>
              </div>

              <div className="banner-stack">
                {HORIZONTAL_BANNER_SLOTS.map((ad) => (
                  <AdUnit key={ad.id} ad={ad} />
                ))}
              </div>
            </section>
          </div>

          {/* 6. Sidebar Advertisement Area on Desktop */}
          <aside
            id="sidebar-ads"
            className="sidebar-column"
            aria-labelledby="sidebar-heading"
          >
            <div className="sidebar-sticky">
              <div className="section-label-row">
                <h2 id="sidebar-heading" className="section-title">
                  Sidebar Placements
                </h2>
                <span className="section-meta">Desktop rail</span>
              </div>

              <div className="sidebar-stack">
                {SIDEBAR_SLOTS.map((ad) => (
                  <AdUnit key={ad.id} ad={ad} />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* 7. Footer with Privacy Policy and Advertising Disclosure */}
      <Footer />
    </div>
  );
}

export default App;
