import sabalEddHero from '../assets/sabal-edd-hero.jpg';
import sabalEddAbout from '../assets/sabal-edd-about.jpg';
import {
  SABAL_ADMISSIONS_AND_FEES,
  SABAL_UNIVERSITY_BENEFITS,
} from './sabalDbaData';

export const SABAL_EDD_HERO = {
  universityName: 'SABAL UNIVERSITY',
  universityShort: 'SU',
  universityAccent: '#0f172a',
  programmeBadge: 'Bilingual Online US Ed.D.',
  eyebrow: 'Sabal University',
  title: 'Doctor of Educational Leadership (Ed.D.)',
  subtitle:
    'A terminal degree in educational leadership for professionals who lead large-scale institutional change and influence policy.',
  primaryLabel: 'Check Eligibility',
  secondaryLabel: 'Download Academic Catalog',
  thirdLabel: 'Book Consultation',
  bannerImage: sabalEddHero,
  bannerAlt: 'Educational executive leader at Sabal University campus atrium',
  meta: [
    { label: 'Country', value: 'United States' },
    { label: 'Format', value: 'Online' },
    { label: 'Credits', value: '60 Credit Hours' },
    { label: 'Programme Length', value: '24 Months (max. 36)' },
    { label: 'Language', value: 'English or Spanish' },
    { label: 'Intakes', value: 'Fall, Spring, Summer' },
    { label: 'Per Credit', value: 'USD 250' },
    { label: 'Application Fee', value: 'USD 150' },
  ],
};

export const SABAL_EDD_ABOUT_DUAL = {
  eyebrow: 'About the Ed.D. programme',
  title: 'Leadership For Educational Change',
  paragraphs: [
    'A 60-credit programme for education administrators, policy specialists and practitioners who lead change in primary, secondary and higher education, or in education-focused non-profit organisations.',
    'The Leadership, Management & Problem-Solving concentration builds skills in organisational management, technological innovation and systemic problem solving.',
  ],
  notice:
    'This programme will not lead to or qualify students for licensure upon graduation. Transfer or acceptance of credits or the degree is at the discretion of the accepting institution. Programmes are offered in English or Spanish. Completing a programme in a language other than English may reduce employability where English is required.',
  image: sabalEddAbout,
  imageAlt: 'Educational administrators collaborating on policy and strategy',
  leftCard: {
    title: 'Concentration Focus Areas',
    items: [
      'Primary, secondary & higher education leadership',
      'Non-profit educational policy & administration',
      'Organisational management & technological innovation',
      'Systemic problem solving & ethical stewardship',
      '100% online delivery in English or Spanish',
    ],
  },
  rightCard: {
    title: 'Programme learning outcomes',
    items: [
      'Apply advanced educational theories, methods and philosophies to improve institutional effectiveness',
      'Exercise strategic and transformational leadership through evidence-based strategies',
      'Advance ethical, equitable and socially just practices that ensure access for all learners',
      'Manage organisational resources and human capital effectively',
      'Design and conduct rigorous educational research with qualitative, quantitative and mixed methods',
      'Use data analysis and technology for strategic decision-making',
      'Resolve conflict and design sustainable solutions to institutional challenges',
      'Communicate and advocate for educational initiatives and policy reform',
      'Turn research and evidence into strategies that improve institutional performance',
    ],
  },
};

export const SABAL_EDD_CURRICULUM_BLOCKS = [
  {
    value: '18',
    unit: 'Credits',
    label: 'Theory and Fundamentals',
    courses: [
      {
        code: 'EDU8000',
        title: 'Foundations of Educational Theory and Practice',
        credits: '3 credits',
      },
      {
        code: 'EDU8100',
        title: 'Educational Leadership and Organisational Change',
        credits: '3 credits',
      },
      {
        code: 'EDU8300',
        title: 'Ethics, Equity, and Social Justice in Education',
        credits: '3 credits',
      },
      {
        code: 'EDU8500',
        title: 'Global Trends and Policies in Education',
        credits: '3 credits',
      },
      {
        code: 'EDU8600',
        title: 'Strategic Management in Educational Institutions',
        credits: '3 credits',
      },
      {
        code: 'EDU8700',
        title: 'Communication and Collaboration in Educational Settings',
        credits: '3 credits',
      },
    ],
  },
  {
    value: '12',
    unit: 'Credits',
    label: 'Research Methodology',
    courses: [
      {
        code: 'RES8900',
        title: 'Research Design and Methodology in Education',
        credits: '3 credits',
      },
      {
        code: 'RES8910',
        title: 'Data Analysis and Interpretation for Educational Research',
        credits: '3 credits',
      },
      {
        code: 'RES8920',
        title: 'Advanced Qualitative and Quantitative Methods',
        credits: '3 credits',
      },
      {
        code: 'RES8930',
        title: 'Advanced Seminar in Educational Research',
        credits: '3 credits',
      },
    ],
  },
  {
    value: '12',
    unit: 'Credits',
    label: 'Leadership, Management & Problem-Solving',
    courses: [
      {
        code: 'EDU9100',
        title: 'Educational Innovation and Technology Integration',
        credits: '3 credits',
      },
      {
        code: 'EDU9200',
        title: 'Conflict Resolution and Decision-Making in Educational Contexts',
        credits: '3 credits',
      },
      {
        code: 'EDU9300',
        title: 'Human Resource Management in Education',
        credits: '3 credits',
      },
      {
        code: 'EDU9400',
        title: 'Practical Problem-Solving in Educational Leadership',
        credits: '3 credits',
      },
    ],
  },
  {
    value: '18',
    unit: 'Credits',
    label: 'Dissertation',
    courses: [
      {
        code: 'DIS9800',
        title: 'Dissertation I: Proposal Development',
        credits: '4 credits',
      },
      {
        code: 'DIS9810',
        title: 'Dissertation II: Theoretical Framework and Methodology Development',
        credits: '4 credits',
      },
      {
        code: 'DIS9820',
        title: 'Dissertation III: Data Collection and Analysis',
        credits: '4 credits',
      },
      {
        code: 'DIS9830',
        title: 'Dissertation IV: Dissertation Writing and Defence',
        credits: '6 credits',
      },
    ],
  },
];

export const SABAL_EDD_ADMISSIONS = {
  ...SABAL_ADMISSIONS_AND_FEES,
  subtitle: 'What you need to apply for the Ed.D.',
  directEntryTitle: 'Licensure & Credit Transfer Policy',
  directEntryText:
    'This programme will not lead to or qualify students for licensure upon graduation. Transfer or acceptance of credits or the degree is at the discretion of the accepting institution. Programmes are offered in English or Spanish.',
  fees: {
    ...SABAL_ADMISSIONS_AND_FEES.fees,
    title: 'Ed.D. Tuition',
  },
};

const SABAL_BENEFIT_ICONS = ['target', 'globe', 'bolt', 'users'];

export const SABAL_UNIVERSITY_DARK = {
  ...SABAL_UNIVERSITY_BENEFITS,
  cards: SABAL_UNIVERSITY_BENEFITS.cards.map((card, idx) => ({
    ...card,
    icon: SABAL_BENEFIT_ICONS[idx % SABAL_BENEFIT_ICONS.length],
  })),
};
