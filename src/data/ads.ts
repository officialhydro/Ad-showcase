export type AdLabel = 'Sponsored' | 'Advertisement';

export type AdPlacementType =
  | 'leaderboard'
  | 'card'
  | 'medium-rectangle'
  | 'horizontal-banner'
  | 'sidebar-tall'
  | 'sidebar-compact';

export interface AdPlacement {
  id: string;
  placement: AdPlacementType;
  label: AdLabel;
  formatTag: string;
  advertiser: string;
  headline: string;
  description: string;
  ctaText: string;
  /** Configurable advertiser landing page URL */
  destinationUrl: string;
  /** Transparent, human-readable destination shown on the ad unit */
  displayUrl: string;
  /** Subtle accent used only for the minimal brand mark */
  brandColor: string;
  brandInitials: string;
}

/**
 * Centralized advertisement configuration.
 * Update `destinationUrl` and creative fields here to point any slot
 * to a different advertiser landing page.
 */
export const LEADERBOARD_AD: AdPlacement = {
  id: 'leaderboard-primary',
  placement: 'leaderboard',
  label: 'Sponsored',
  formatTag: 'Leaderboard · 970×160',
  advertiser: 'Kestrel Cloud',
  headline: 'Global edge caching for static and dynamic web apps.',
  description:
    'Deploy sub-30ms edge nodes across 40+ regions with zero-config TLS and predictable flat-rate bandwidth.',
  ctaText: 'Explore Kestrel',
  destinationUrl: 'https://example.com/kestrel-cloud?ref=vellum-leaderboard',
  displayUrl: 'example.com/kestrel-cloud',
  brandColor: '#111827',
  brandInitials: 'KC',
};

export const GRID_ADS: AdPlacement[] = [
  {
    id: 'card-nordic-type',
    placement: 'card',
    label: 'Sponsored',
    formatTag: 'Card · Responsive',
    advertiser: 'Nordic Type Foundry',
    headline: 'Precision variable sans-serif families for digital products.',
    description:
      'Optical-size tuned typography engineered for crisp UI legibility across high-DPI displays.',
    ctaText: 'View Specimens',
    destinationUrl: 'https://example.com/nordic-type?ref=vellum-grid-1',
    displayUrl: 'example.com/nordic-type',
    brandColor: '#1e3a8a',
    brandInitials: 'NT',
  },
  {
    id: 'card-monolith-audio',
    placement: 'card',
    label: 'Advertisement',
    formatTag: 'Card · Responsive',
    advertiser: 'Monolith Acoustics',
    headline: 'Machined aluminum desktop monitors for studio reference.',
    description:
      'Flat frequency response in a compact anodized enclosure designed for quiet workspaces.',
    ctaText: 'See Series II',
    destinationUrl: 'https://example.com/monolith-audio?ref=vellum-grid-2',
    displayUrl: 'example.com/monolith-audio',
    brandColor: '#374151',
    brandInitials: 'MA',
  },
  {
    id: 'card-clearmetrics',
    placement: 'card',
    label: 'Sponsored',
    formatTag: 'Card · Responsive',
    advertiser: 'ClearMetrics',
    headline: 'Cookieless web analytics built for privacy-first teams.',
    description:
      'Lightweight 1.4 KB script with real-time referral attribution and zero personal data storage.',
    ctaText: 'Start Free Trial',
    destinationUrl: 'https://example.com/clearmetrics?ref=vellum-grid-3',
    displayUrl: 'example.com/clearmetrics',
    brandColor: '#0f766e',
    brandInitials: 'CM',
  },
  {
    id: 'card-forma-cad',
    placement: 'card',
    label: 'Advertisement',
    formatTag: 'Card · Responsive',
    advertiser: 'Forma Studio',
    headline: 'Browser-native vector & CAD prototyping for hardware teams.',
    description:
      'Collaborate on tolerances, export STEP files, and review revisions in real time.',
    ctaText: 'Try Forma',
    destinationUrl: 'https://example.com/forma-studio?ref=vellum-grid-4',
    displayUrl: 'example.com/forma-studio',
    brandColor: '#4338ca',
    brandInitials: 'FS',
  },
  {
    id: 'card-verge-pay',
    placement: 'card',
    label: 'Sponsored',
    formatTag: 'Card · Responsive',
    advertiser: 'Ledgerline',
    headline: 'Automated multi-currency invoicing for independent studios.',
    description:
      'Send clean PDF invoices, reconcile payouts, and export quarterly tax summaries effortlessly.',
    ctaText: 'Learn More',
    destinationUrl: 'https://example.com/ledgerline?ref=vellum-grid-5',
    displayUrl: 'example.com/ledgerline',
    brandColor: '#0369a1',
    brandInitials: 'LL',
  },
  {
    id: 'card-archive-drive',
    placement: 'card',
    label: 'Advertisement',
    formatTag: 'Card · Responsive',
    advertiser: 'Vaultis Storage',
    headline: 'End-to-end encrypted object storage for creative archives.',
    description:
      'Immutable cold-tier backups with S3-compatible endpoints and instant checksum verification.',
    ctaText: 'View Pricing',
    destinationUrl: 'https://example.com/vaultis?ref=vellum-grid-6',
    displayUrl: 'example.com/vaultis',
    brandColor: '#1f2937',
    brandInitials: 'VS',
  },
];

export const MEDIUM_RECTANGLE_ADS: AdPlacement[] = [
  {
    id: 'mrec-atelier-desk',
    placement: 'medium-rectangle',
    label: 'Advertisement',
    formatTag: 'Medium Rectangle · 300×250',
    advertiser: 'Atelier Desk Co.',
    headline: 'Modular solid-ash worktables built to last decades.',
    description:
      'Concealed cable channels, matte linoleum surfaces, and tool-free assembly.',
    ctaText: 'Browse Collection',
    destinationUrl: 'https://example.com/atelier-desk?ref=vellum-mrec-1',
    displayUrl: 'example.com/atelier-desk',
    brandColor: '#78350f',
    brandInitials: 'AD',
  },
  {
    id: 'mrec-trace-api',
    placement: 'medium-rectangle',
    label: 'Sponsored',
    formatTag: 'Medium Rectangle · 300×250',
    advertiser: 'TraceAPI',
    headline: 'Deterministic API monitoring from 25 global checkpoints.',
    description:
      'Instant latency histograms, schema drift alerts, and Slack/webhook notifications.',
    ctaText: 'Inspect Docs',
    destinationUrl: 'https://example.com/traceapi?ref=vellum-mrec-2',
    displayUrl: 'example.com/traceapi',
    brandColor: '#1d4ed8',
    brandInitials: 'TA',
  },
];

export const HORIZONTAL_BANNER_ADS: AdPlacement[] = [
  {
    id: 'banner-standard-1',
    placement: 'horizontal-banner',
    label: 'Sponsored',
    formatTag: 'Horizontal Banner · 728×90',
    advertiser: 'Beacon CI',
    headline: 'Fast, reproducible container builds without YAML sprawl.',
    description:
      'Native TypeScript build pipelines with distributed layer caching.',
    ctaText: 'Get Started',
    destinationUrl: 'https://example.com/beacon-ci?ref=vellum-banner-1',
    displayUrl: 'example.com/beacon-ci',
    brandColor: '#0f172a',
    brandInitials: 'BC',
  },
  {
    id: 'banner-standard-2',
    placement: 'horizontal-banner',
    label: 'Advertisement',
    formatTag: 'Horizontal Banner · 728×90',
    advertiser: 'Paperlight Press',
    headline: 'Annual monograph on minimalist interface architecture.',
    description:
      '240 pages of grid systems, Swiss typography, and modern digital craft. Ships worldwide.',
    ctaText: 'Order Edition',
    destinationUrl: 'https://example.com/paperlight-press?ref=vellum-banner-2',
    displayUrl: 'example.com/paperlight-press',
    brandColor: '#4b5563',
    brandInitials: 'PP',
  },
];

export const SIDEBAR_ADS: AdPlacement[] = [
  {
    id: 'sidebar-halfpage',
    placement: 'sidebar-tall',
    label: 'Advertisement',
    formatTag: 'Half-Page · 300×600',
    advertiser: 'Sable Hardware',
    headline: 'Wireless mechanical keyboard with machined brass weight.',
    description:
      'Low-profile tactile switches, tri-mode connectivity, and 90-day battery life in a 65% anodized aluminum frame.',
    ctaText: 'Configure Yours',
    destinationUrl: 'https://example.com/sable-hardware?ref=vellum-sidebar-1',
    displayUrl: 'example.com/sable-hardware',
    brandColor: '#18181b',
    brandInitials: 'SH',
  },
  {
    id: 'sidebar-compact',
    placement: 'sidebar-compact',
    label: 'Sponsored',
    formatTag: 'Sidebar · 300×250',
    advertiser: 'Relay Mail',
    headline: 'Transactional email delivery with 99.98% inbox placement.',
    description:
      'Clean REST API, DKIM/DMARC automation, and 30-day delivery logs.',
    ctaText: 'Read API Guide',
    destinationUrl: 'https://example.com/relay-mail?ref=vellum-sidebar-2',
    displayUrl: 'example.com/relay-mail',
    brandColor: '#047857',
    brandInitials: 'RM',
  },
];
