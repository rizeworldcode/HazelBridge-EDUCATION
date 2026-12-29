import { isUniversityPaused } from './pausedPages';

/**
 * Centralized mapping of partner universities and institutions to real logo assets
 * located in `/public/logo/`.
 */
export const UNIVERSITY_LOGOS = {
  kennedy: {
    id: 'kennedy',
    name: 'Kennedy University',
    src: '/logo/Kennedy-University-520-x-330%20(2).jpg',
    alt: 'Kennedy University logo',
    darkBg: false,
  },
  dunster: {
    id: 'dunster',
    name: 'Dunster Business School',
    src: '/logo/DBS_New-Final-Logo_6.png',
    alt: 'Dunster Business School logo',
    darkBg: false,
  },
  lsbs: {
    id: 'lsbs',
    name: 'London School of Business and Science',
    src: '/logo/Screenshot%202026-05-31%20at%209.16.10%20PM.png',
    alt: 'London School of Business and Science logo',
    darkBg: true,
  },
  'florida-coastal': {
    id: 'florida-coastal',
    name: 'Florida Coastal University',
    src: '/logo/florida-coastal.webp',
    alt: 'Florida Coastal University logo',
    darkBg: false,
  },
  sabal: {
    id: 'sabal',
    name: 'Sabal University',
    src: '/logo/sabal.webp',
    alt: 'Sabal University logo',
    darkBg: true,
  },
  iiitb: {
    id: 'iiitb',
    name: 'IIIT-Bangalore',
    src: '/logo/iiitb.webp',
    alt: 'IIIT-Bangalore logo',
    darkBg: false,
  },
  ssbm: {
    id: 'ssbm',
    name: 'Swiss School of Business and Management (SSBM)',
    src: '/logo/ssbm.webp',
    alt: 'Swiss School of Business and Management logo',
    darkBg: false,
  },
  edgewood: {
    id: 'edgewood',
    name: 'Edgewood University',
    src: '/logo/edgewood.webp',
    alt: 'Edgewood University logo',
    darkBg: false,
  },
  ggu: {
    id: 'ggu',
    name: 'Golden Gate University',
    src: '/logo/ggu.webp',
    alt: 'Golden Gate University logo',
    darkBg: false,
  },
  rushford: {
    id: 'rushford',
    name: 'Rushford Business School',
    src: '/logo/rushford.webp',
    alt: 'Rushford Business School logo',
    darkBg: false,
  },
  waterloo: {
    id: 'waterloo',
    name: 'University of Waterloo',
    src: '/logo/waterloo.webp',
    alt: 'University of Waterloo logo',
    darkBg: false,
  },
};

const ALIAS_TO_KEY = {
  // Kennedy University
  kennedy: 'kennedy',
  'kennedy university': 'kennedy',
  'kennedy-university': 'kennedy',
  'kennedy-dba': 'kennedy',
  'kennedy-phd': 'kennedy',
  'hon-kennedy': 'kennedy',
  ku: 'kennedy',

  // Dunster Business School
  dunster: 'dunster',
  'dunster business school': 'dunster',
  'dunster-business-school': 'dunster',
  'dunster-dba': 'dunster',
  'dunster-phd': 'dunster',
  'hon-dunster': 'dunster',
  dbs: 'dunster',

  // LSBS
  lsbs: 'lsbs',
  'hon-lsbs': 'lsbs',
  'lsbs-honorary': 'lsbs',
  'london school of business and science': 'lsbs',
  'london school of business & science': 'lsbs',

  // Florida Coastal University
  'florida coastal': 'florida-coastal',
  'florida coastal university': 'florida-coastal',
  'florida-coastal-university': 'florida-coastal',
  'florida-coastal-dba': 'florida-coastal',
  fcu: 'florida-coastal',

  // Sabal University
  sabal: 'sabal',
  'sabal university': 'sabal',
  'sabal-university': 'sabal',
  'sabal-dba': 'sabal',
  'sabal-edd': 'sabal',
  su: 'sabal',

  // IIIT-Bangalore
  'iiit-b': 'iiitb',
  iiitb: 'iiitb',
  'iiit-bangalore': 'iiitb',
  'iiitb-iimu': 'iiitb',
  'upgrad-iiitb-iimu': 'iiitb',
  'iiit-bangalore & iim udaipur': 'iiitb',

  // SSBM Geneva
  ssbm: 'ssbm',
  'ssbm geneva': 'ssbm',
  'upgrad-ssbm': 'ssbm',
  'ssbm-global-dba': 'ssbm',
  'swiss school of business and management (ssbm)': 'ssbm',
  'swiss school of business and management': 'ssbm',

  // Edgewood University
  edgewood: 'edgewood',
  'edgewood university': 'edgewood',
  'edgewood-university': 'edgewood',
  'upgrad-edgewood': 'edgewood',
  'edgewood-dba': 'edgewood',

  // Golden Gate University
  ggu: 'ggu',
  'golden gate': 'ggu',
  'golden gate university': 'ggu',
  'golden-gate-university': 'ggu',
  'upgrad-ggu-sf': 'ggu',
  'upgrad-ggu-genai': 'ggu',
  'ggu-sf-dba': 'ggu',
  'ggu-genai-dba': 'ggu',

  // Rushford Business School
  rushford: 'rushford',
  'rushford business school': 'rushford',
  'rushford business school, switzerland': 'rushford',
  'rushford-business-school': 'rushford',
  'upgrad-rushford': 'rushford',
  'rushford-dba': 'rushford',

  // University of Waterloo
  waterloo: 'waterloo',
  'university of waterloo': 'waterloo',
  'university-of-waterloo': 'waterloo',
  'upgrad-waterloo': 'waterloo',
  'waterloo-ai-cto': 'waterloo',
  watspeed: 'waterloo',
};

/**
 * Resolves a university identifier, abbreviation, or display name to its logo metadata.
 * Returns `null` when no dedicated image asset exists for that institution.
 */
export function getUniversityLogo(...candidates) {
  for (const candidate of candidates) {
    if (!candidate || typeof candidate !== 'string') continue;
    const normalized = candidate.trim().toLowerCase().replace(/\s+/g, ' ');
    const key = ALIAS_TO_KEY[normalized];
    if (key && UNIVERSITY_LOGOS[key] && !isUniversityPaused(key)) {
      return UNIVERSITY_LOGOS[key];
    }
  }
  return null;
}
