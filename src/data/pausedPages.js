/**
 * Temporary Page Visibility Control (Pause / Unpause Registry).
 *
 * Add a `pageId` (matching `PAGE_TO_PATH` in `RouterContext.jsx`) to `PAUSED_PAGES`
 * to temporarily hide that page from Navigation dropdowns, Footer links,
 * Directories, Carousels, and direct URLs without deleting any files or code.
 *
 * To restore all paused pages later, simply remove their IDs from `PAUSED_PAGES`
 * (or set `PAUSED_PAGES = []`) and update `PROJECT_FLOW.md`.
 */
export const PAUSED_PAGES = [
  // Core Doctoral (LSMT, EIMT, Birchwood, Florida Coastal University, Sabal University)
  'lsmt-dba',
  'eimt-dba',
  'birchwood-dba',
  'florida-coastal-dba',
  'dcs',
  'edd',
  'sabal-dba',
  'sabal-edd',

  // upGrad: Leadership & AI + Doctorate (DBA) + All upGrad Overview
  'iiitb-iimu-cto',
  'waterloo-ai-cto',
  'esgci-paris-dba',
  'ggu-genai-dba',
  'ssbm-global-dba',
  'edgewood-dba',
  'ggu-sf-dba',
  'rushford-dba',
  'all-upgrad',
];

const PAUSED_PAGE_SET = new Set(PAUSED_PAGES);

const INSTITUTION_PAGES = [
  { pattern: /\b(lsmt|london school of management)\b/i, pages: ['lsmt-dba'] },
  { pattern: /\b(eimt|european institute of management)\b/i, pages: ['eimt-dba'] },
  { pattern: /\bbirchwood\b/i, pages: ['birchwood-dba'] },
  {
    pattern: /\bflorida coastal\b/i,
    pages: ['florida-coastal-dba', 'dcs', 'edd'],
  },
  { pattern: /\bsabal\b/i, pages: ['sabal-dba', 'sabal-edd'] },
  {
    pattern: /\b(iiit|iim udaipur|waterloo|esgci|golden gate|ggu|ssbm|edgewood|rushford|upgrad)\b/i,
    pages: [
      'iiitb-iimu-cto',
      'waterloo-ai-cto',
      'esgci-paris-dba',
      'ggu-genai-dba',
      'ssbm-global-dba',
      'edgewood-dba',
      'ggu-sf-dba',
      'rushford-dba',
    ],
  },
];

/**
 * Returns `true` when the given `pageId` is temporarily paused.
 */
export function isPagePaused(pageId) {
  return Boolean(pageId && PAUSED_PAGE_SET.has(pageId));
}

/**
 * Returns `true` when every page belonging to the named partner institution is currently paused.
 */
export function isUniversityPaused(nameOrId) {
  if (!nameOrId || typeof nameOrId !== 'string') return false;
  for (const entry of INSTITUTION_PAGES) {
    if (entry.pattern.test(nameOrId)) {
      return entry.pages.every((id) => PAUSED_PAGE_SET.has(id));
    }
  }
  return false;
}

/**
 * Filters a list of link/card objects, omitting any entry whose page target is paused.
 */
export function filterActiveItems(items = [], getPageId = (item) => item?.page || item?.targetPage) {
  return items.filter((item) => !isPagePaused(getPageId(item)));
}
