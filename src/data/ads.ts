export type AdLabel = 'Sponsored' | 'Advertisement';

export type AdSlotKind = 'iframe-script' | 'native-container' | 'direct-image';

export interface AdSlotConfig {
  id: string;
  label: AdLabel;
  formatTag: string;
  kind: AdSlotKind;
  width?: number;
  height?: number;
  /** Used by 'iframe-script' slots (#5, #6, #7, #8, #9, #10) */
  adKey?: string;
  scriptSrc?: string;
  /** Used by 'native-container' slot (#2) */
  containerId?: string;
  /** Used by 'direct-image' slot (#4) */
  destinationUrl?: string;
}

/**
 * All 10 configured sponsor placements:
 * - #1 & #3: Loaded globally in index.html
 * - #2: Native banner container (5064ddbdd9494722ba9cf221f5e2d830)
 * - #4: Direct sponsor link (https://arwf.org/4/b87fedd3809eb560309b1d0ca63ce1b1)
 * - #5: 468x60 banner (378f598e9a8121cdbcbb9cccbf74821d)
 * - #6: 160x300 skyscraper (d3472255a3f0d6e49d5f3733b7ab0ad8)
 * - #7: 300x250 medium rectangle (cca156e3f3815c70cc9d0d4778bf6890)
 * - #8: 160x600 wide skyscraper (c3e592a5382186fb92f331fc516140e2)
 * - #9: 728x90 leaderboard (ac470905d4347778a7fa42eadd550087)
 * - #10: 320x50 mobile banner (55d2abd6ab51653f7ad3f56a19d445a4)
 */

export const AD_728X90_LEADERBOARD: AdSlotConfig = {
  id: 'slot-leaderboard-728x90',
  label: 'Sponsored',
  formatTag: '728 × 90',
  kind: 'iframe-script',
  width: 728,
  height: 90,
  adKey: 'ac470905d4347778a7fa42eadd550087',
  scriptSrc: 'https://bicea.org/22/ac470905d4347778a7fa42eadd550087',
};

export const AD_320X50_MOBILE: AdSlotConfig = {
  id: 'slot-mobile-320x50',
  label: 'Sponsored',
  formatTag: '320 × 50',
  kind: 'iframe-script',
  width: 320,
  height: 50,
  adKey: '55d2abd6ab51653f7ad3f56a19d445a4',
  scriptSrc: 'https://bicea.org/22/55d2abd6ab51653f7ad3f56a19d445a4',
};

export const GRID_SLOTS: AdSlotConfig[] = [
  {
    id: 'slot-grid-native',
    label: 'Sponsored',
    formatTag: 'Native',
    kind: 'native-container',
    containerId: 'container-5064ddbdd9494722ba9cf221f5e2d830',
    scriptSrc: 'https://bicea.org/21/5064ddbdd9494722ba9cf221f5e2d830',
  },
  {
    id: 'slot-grid-300x250',
    label: 'Advertisement',
    formatTag: '300 × 250',
    kind: 'iframe-script',
    width: 300,
    height: 250,
    adKey: 'cca156e3f3815c70cc9d0d4778bf6890',
    scriptSrc: 'https://bicea.org/22/cca156e3f3815c70cc9d0d4778bf6890',
  },
  {
    id: 'slot-grid-direct-1',
    label: 'Sponsored',
    formatTag: 'Sponsor Link',
    kind: 'direct-image',
    width: 300,
    height: 250,
    destinationUrl: 'https://arwf.org/4/b87fedd3809eb560309b1d0ca63ce1b1',
  },
  {
    id: 'slot-grid-468x60',
    label: 'Advertisement',
    formatTag: '468 × 60',
    kind: 'iframe-script',
    width: 468,
    height: 60,
    adKey: '378f598e9a8121cdbcbb9cccbf74821d',
    scriptSrc: 'https://bicea.org/22/378f598e9a8121cdbcbb9cccbf74821d',
  },
  {
    id: 'slot-grid-160x300',
    label: 'Sponsored',
    formatTag: '160 × 300',
    kind: 'iframe-script',
    width: 160,
    height: 300,
    adKey: 'd3472255a3f0d6e49d5f3733b7ab0ad8',
    scriptSrc: 'https://bicea.org/22/d3472255a3f0d6e49d5f3733b7ab0ad8',
  },
  {
    id: 'slot-grid-320x50',
    label: 'Advertisement',
    formatTag: '320 × 50',
    kind: 'iframe-script',
    width: 320,
    height: 50,
    adKey: '55d2abd6ab51653f7ad3f56a19d445a4',
    scriptSrc: 'https://bicea.org/22/55d2abd6ab51653f7ad3f56a19d445a4',
  },
];

export const MEDIUM_RECTANGLE_SLOTS: AdSlotConfig[] = [
  {
    id: 'slot-mrec-1',
    label: 'Advertisement',
    formatTag: '300 × 250',
    kind: 'iframe-script',
    width: 300,
    height: 250,
    adKey: 'cca156e3f3815c70cc9d0d4778bf6890',
    scriptSrc: 'https://bicea.org/22/cca156e3f3815c70cc9d0d4778bf6890',
  },
  {
    id: 'slot-mrec-2',
    label: 'Sponsored',
    formatTag: '300 × 250',
    kind: 'direct-image',
    width: 300,
    height: 250,
    destinationUrl: 'https://arwf.org/4/b87fedd3809eb560309b1d0ca63ce1b1',
  },
];

export const HORIZONTAL_BANNER_SLOTS: AdSlotConfig[] = [
  {
    id: 'slot-banner-728x90',
    label: 'Sponsored',
    formatTag: '728 × 90',
    kind: 'iframe-script',
    width: 728,
    height: 90,
    adKey: 'ac470905d4347778a7fa42eadd550087',
    scriptSrc: 'https://bicea.org/22/ac470905d4347778a7fa42eadd550087',
  },
  {
    id: 'slot-banner-468x60',
    label: 'Advertisement',
    formatTag: '468 × 60',
    kind: 'iframe-script',
    width: 468,
    height: 60,
    adKey: '378f598e9a8121cdbcbb9cccbf74821d',
    scriptSrc: 'https://bicea.org/22/378f598e9a8121cdbcbb9cccbf74821d',
  },
  {
    id: 'slot-banner-320x50',
    label: 'Sponsored',
    formatTag: '320 × 50',
    kind: 'iframe-script',
    width: 320,
    height: 50,
    adKey: '55d2abd6ab51653f7ad3f56a19d445a4',
    scriptSrc: 'https://bicea.org/22/55d2abd6ab51653f7ad3f56a19d445a4',
  },
];

export const SIDEBAR_SLOTS: AdSlotConfig[] = [
  {
    id: 'slot-sidebar-160x600',
    label: 'Advertisement',
    formatTag: '160 × 600',
    kind: 'iframe-script',
    width: 160,
    height: 600,
    adKey: 'c3e592a5382186fb92f331fc516140e2',
    scriptSrc: 'https://bicea.org/22/c3e592a5382186fb92f331fc516140e2',
  },
  {
    id: 'slot-sidebar-160x300',
    label: 'Sponsored',
    formatTag: '160 × 300',
    kind: 'iframe-script',
    width: 160,
    height: 300,
    adKey: 'd3472255a3f0d6e49d5f3733b7ab0ad8',
    scriptSrc: 'https://bicea.org/22/d3472255a3f0d6e49d5f3733b7ab0ad8',
  },
  {
    id: 'slot-sidebar-300x250',
    label: 'Advertisement',
    formatTag: '300 × 250',
    kind: 'iframe-script',
    width: 300,
    height: 250,
    adKey: 'cca156e3f3815c70cc9d0d4778bf6890',
    scriptSrc: 'https://bicea.org/22/cca156e3f3815c70cc9d0d4778bf6890',
  },
];
