import galleryCommunity from '../assets/dcs-research-collab.jpg';
import galleryRecipients from '../assets/dcs-career-team.jpg';
import galleryHeritage from '../assets/kennedy-phd-campus.jpg';
import galleryDocs from '../assets/kennedy-phd-banner.jpg';

const ZUG_SWISS_PHOTO =
  'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1400&q=80';
const CEREMONY_PHOTO =
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80';

export const DUNSTER_HONORARY_DATA = {
  theme: 'gold',
  metaPosition: 'above-banner',
  universityName: 'DUNSTER BUSINESS SCHOOL',
  universityShort: 'DBS',
  universityAccent: '#b91c1c',
  programmeBadge: 'QS 4-Star',
  eyebrow: 'Dunster Business School · Zug, Switzerland',
  title: 'Swiss Honorary Doctorate For Global Leaders',
  subtitle:
    "Honorary recognition from Switzerland's QS 4-Star rated private business school — a prestigious award for executives, entrepreneurs, and professionals whose careers merit formal academic distinction.",
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Download Brochure',
  thirdLabel: 'Speak With Advisor',
  bannerImage: ZUG_SWISS_PHOTO,
  bannerAlt: 'Swiss architectural business landscape in Zug, Switzerland',
  meta: [
    { label: 'Award', value: 'Honorary Doctorate' },
    { label: 'Country', value: 'Switzerland' },
    { label: 'Location', value: 'Zug' },
    { label: 'Timeline', value: '3–6 Months' },
    { label: 'Entry', value: 'By Nomination' },
  ],
  swissAdvantage: {
    eyebrow: 'The Swiss Advantage',
    title: 'Why A Swiss Honorary Doctorate Carries Global Weight',
    subtitle:
      'Switzerland has led the Global Innovation Index for over a decade. A Swiss academic credential signals precision, rigour, and international credibility.',
    cards: [
      {
        id: 'gii',
        accent: 'purple',
        icon: 'trend',
        stat: '#1',
        label: 'Global Innovation Index',
        description:
          'Switzerland leads the world in innovation — a benchmark that shapes how Swiss institutions are perceived globally.',
      },
      {
        id: 'qs-rating',
        accent: 'blue',
        icon: 'ribbon',
        stat: 'QS 4★',
        label: 'International Rating',
        description:
          'Dunster holds a QS 4-Star rating — the same system used to rank universities like Oxford, Harvard, and INSEAD.',
      },
      {
        id: 'zug-capital',
        accent: 'green',
        icon: 'building',
        stat: 'Zug',
        label: 'Business Capital',
        description:
          "Headquartered in Zug — home to some of the world's most respected multinational corporations and business leaders.",
      },
      {
        id: 'countries-recognised',
        accent: 'gold',
        icon: 'globe',
        stat: '18+',
        label: 'Countries Recognised',
        description:
          'Dunster alumni and recipients span 18+ countries across the Gulf, South Asia, Africa, and Europe.',
      },
    ],
  },
  institution: {
    theme: 'gold',
    eyebrow: 'About Dunster',
    title: 'A Swiss Institution Built For Executive Achievement',
    campusImage: ZUG_SWISS_PHOTO,
    campusAlt: 'Dunster Business School Swiss environment in Zug',
    factsTitle: 'Institutional Credentials',
    facts: [
      {
        id: 'qs-4-star',
        icon: 'ribbon',
        title: 'QS 4-Star Rating',
        description:
          'Quacquarelli Symonds — teaching quality, employability, internationalisation',
      },
      {
        id: 'eahea',
        icon: 'shield',
        title: 'EAHEA Accreditation',
        description:
          'European Association for Higher Education Advancement — full institutional accreditation',
      },
      {
        id: 'qahe',
        icon: 'check',
        title: 'QAHE Accreditation',
        description:
          'International Association for Quality Assurance in Higher Education',
      },
      {
        id: 'swiss-reg',
        icon: 'globe',
        title: 'Swiss Registered',
        description: 'CHE-206.619.191 — Zug, Switzerland',
      },
    ],
  },
  eligibility: {
    eyebrow: 'Eligibility',
    title: 'Who Qualifies for Dunster Honorary Recognition',
    subtitle:
      'Dunster evaluates candidates on documented professional achievement. These are the hallmarks of a strong nomination.',
    cards: [
      {
        id: 'exec-leadership',
        icon: 'users',
        title: 'Executive Leadership',
        description:
          'C-suite leaders with documented records of organisational transformation, growth, or market impact.',
      },
      {
        id: 'entrepreneurial',
        icon: 'chart',
        title: 'Entrepreneurial Achievement',
        description:
          'Founders who built enterprises, created employment, or disrupted markets over a sustained period.',
      },
      {
        id: 'intl-impact',
        icon: 'globe',
        title: 'International Impact',
        description:
          'Professionals whose contributions are felt and recognised across borders and multiple markets.',
      },
      {
        id: 'innovation-contrib',
        icon: 'bolt',
        title: 'Innovation Contribution',
        description:
          'Individuals who introduced genuinely new approaches, technologies, or thinking to their domain.',
      },
      {
        id: 'thought-leadership',
        icon: 'book',
        title: 'Thought Leadership',
        description:
          'Authors, speakers, and knowledge leaders whose work has shaped professional or public discourse.',
      },
      {
        id: 'verified-record',
        icon: 'check',
        title: 'Verified Track Record',
        description:
          'A public, documentable record of achievement independently verifiable by the institutional board.',
      },
    ],
  },
  process: {
    eyebrow: 'Step By Step',
    title: 'The Dunster Business School Recognition Process',
    subtitle:
      'A rigorous, confidential process guided by HazelBridge Education from eligibility review through to ceremonial award.',
    steps: [
      {
        num: '01',
        tone: 'gold',
        title: 'Confidential Eligibility Assessment',
        description:
          "Submit your professional profile for a private assessment against Dunster's nomination criteria.",
      },
      {
        num: '02',
        tone: 'blue',
        title: 'Profile Curation & Dossier',
        description:
          'HazelBridge Education compiles your professional milestones, recognition, publications, and impact into a formal nomination dossier.',
      },
      {
        num: '03',
        tone: 'cyan',
        title: 'Institutional Submission',
        description:
          "Your nomination is formally submitted to Dunster's academic board for initial vetting.",
      },
      {
        num: '04',
        tone: 'gold',
        title: 'Academic Board Review',
        description:
          "The board evaluates your nomination against the institution's criteria for honorary conferment.",
      },
      {
        num: '05',
        tone: 'blue',
        title: 'Approval & Conferment Terms',
        description:
          'Upon board approval, you receive formal confirmation of the honorary distinction and its terms.',
      },
      {
        num: '06',
        tone: 'cyan',
        title: 'Award Issuance & Ceremony',
        description:
          'Formal conferral of the Swiss Honorary Doctorate — certificate, documentation, and ceremonial recognition.',
      },
    ],
  },
  awardPackage: {
    eyebrow: 'Award Package',
    title: 'What You Receive',
    subtitle:
      'The Dunster Business School honorary doctorate is delivered as a comprehensive award package.',
    cards: [
      {
        id: 'swiss-cert',
        icon: 'ribbon',
        title: 'Swiss Honorary Doctorate Certificate',
        description:
          'Formally issued, signed, and sealed certificate from Dunster Business School, Switzerland.',
      },
      {
        id: 'citation',
        icon: 'book',
        title: 'Recognition Citation',
        description:
          'Written citation documenting the specific achievements and contributions being formally recognised.',
      },
      {
        id: 'record-entry',
        icon: 'check',
        title: 'Institutional Record Entry',
        description:
          "Permanent entry in Dunster's official institutional records — independently verifiable.",
      },
      {
        id: 'ceremonial',
        icon: 'cap',
        title: 'Ceremonial Recognition',
        description:
          'Invitation to a virtual or in-person ceremony marking the formal conferral of your distinction.',
      },
      {
        id: 'digital-creds',
        icon: 'globe',
        title: 'Digital Credentials',
        description:
          'Professional digital assets confirming the honorary award for online professional profiles.',
      },
      {
        id: 'verification-docs',
        icon: 'book',
        title: 'Verification Documentation',
        description:
          'Official letter for professional and academic verification purposes.',
      },
    ],
  },
  recognitionFields: {
    eyebrow: 'Fields of Excellence',
    title: 'Areas of Honorary Recognition',
    subtitle:
      'Dunster Business School awards honorary distinction in the domains that define Swiss executive excellence.',
    items: [
      'Business Excellence',
      'Executive Leadership',
      'Innovation & Technology',
      'International Relations',
      'Entrepreneurship',
      'Sustainable Development',
      'Financial Leadership',
      'Global Management',
    ],
  },
  gallery: {
    eyebrow: 'Swiss Academic Environment',
    title: 'Dunster Business School Gallery',
    cards: [
      {
        id: 'zug-district',
        image: ZUG_SWISS_PHOTO,
        title: 'Zug Business District',
        subtitle: "Switzerland's premier business canton",
      },
      {
        id: 'swiss-ceremonies',
        image: CEREMONY_PHOTO,
        title: 'Swiss Recognition Ceremonies',
        subtitle: 'Formal award traditions',
      },
      {
        id: 'recipients',
        image: galleryRecipients,
        title: 'Distinguished Recipients',
        subtitle: 'Global leaders & innovators',
      },
      {
        id: 'intl-community',
        image: galleryCommunity,
        title: 'International Community',
        subtitle: '18+ countries',
      },
      {
        id: 'academic-excellence',
        image: galleryHeritage,
        title: 'Academic Excellence',
        subtitle: 'QS 4-Star institution',
      },
      {
        id: 'award-docs',
        image: galleryDocs,
        title: 'Award Documentation',
        subtitle: 'Swiss-certified credentials',
      },
    ],
  },
  credentials: {
    eyebrow: 'Award Documentation',
    title: 'Recognition Certificate Preview',
    subtitle:
      'The formal Dunster Business School Honorary Doctorate certificate — Swiss academic excellence, permanently documented.',
    comingSoon: {
      title: 'Certificate Preview Coming Soon',
      description:
        'An example of the Dunster Business School Swiss Honorary Doctorate certificate will be displayed here. The certificate is formally issued on official institutional stationery with the Dunster seal and authorised signatures.',
      includesTitle: 'Certificate Includes',
      includes: [
        'Dunster Business School official seal',
        'Recipient full name and title',
        'Degree: Doctor Honoris Causa',
        'Institution: Dunster Business School, Switzerland',
        'Date of conferment',
        'Signatures of institutional leadership',
        'Swiss registration reference',
      ],
    },
  },
  faqs: [
    {
      id: 'dbs-hon-awards',
      question: 'What honorary awards does Dunster Business School confer?',
      answer:
        'Dunster Business School confers Doctor Honoris Causa (Honorary Doctorate) distinctions across executive and professional domains including Business Excellence, Executive Leadership, Entrepreneurship, Innovation & Technology, Financial Leadership, and Global Management.',
    },
    {
      id: 'dbs-hon-international',
      question:
        'Is the Dunster Business School honorary doctorate internationally recognised?',
      answer:
        'Yes. Dunster Business School holds a QS 4-Star rating alongside EAHEA and QAHE accreditations and Swiss commercial registration (CHE-206.619.191), supporting international recognition across 18+ countries.',
    },
    {
      id: 'dbs-hon-private-model',
      question:
        'What does the Swiss private model mean for an honorary doctorate?',
      answer:
        'Under Swiss private institutional autonomy, Dunster operates independently outside the federal HEdA framework while adhering to international quality assurance standards — allowing global recognition of extraordinary executive and entrepreneurial merit without residential academic study.',
    },
    {
      id: 'dbs-hon-dr-title',
      question:
        'Can I use "Dr." after receiving a Dunster honorary doctorate?',
      answer:
        'Recipients may use the honorary designation (Doctor Honoris Causa / Hon.D. or Dr. in ceremonial, biographical, speaking, and public contexts) subject to local laws, institutional conventions, and appropriate honorary attribution.',
    },
    {
      id: 'dbs-hon-swiss-location',
      question: 'Why does the Swiss location matter?',
      answer:
        'Headquartered in Zug — one of Europe’s premier corporate and financial cantons — Dunster carries Switzerland’s global reputation for precision, governance rigour, and #1 ranking on the Global Innovation Index.',
    },
    {
      id: 'dbs-hon-timeline',
      question:
        'What is the typical timeline for Dunster honorary recognition?',
      answer:
        'From confidential eligibility screening and dossier curation with HazelBridge Education through Academic Board review to formal conferment and documentation issuance, the process typically takes 3 to 6 months.',
    },
    {
      id: 'dbs-hon-docs',
      question: 'What documentation do I need to submit?',
      answer:
        'Candidates provide an updated executive CV or biography, documented career milestones, evidence of leadership or entrepreneurial impact (press coverage, awards, publications, board roles), and valid government-issued photo identification.',
    },
    {
      id: 'dbs-hon-physical-cert',
      question: 'Will I receive a physical certificate?',
      answer:
        'Yes. Every recipient receives a formally issued, signed, and sealed Swiss Honorary Doctorate Certificate on official institutional stationery, alongside a Recognition Citation, Verification Documentation, and digital credentials.',
    },
    {
      id: 'dbs-hon-ceremony',
      question: 'Is there a graduation ceremony?',
      answer:
        'Yes. Honourees receive an invitation to attend a formal virtual or in-person recognition ceremony celebrating the conferral of their Swiss Honorary Doctorate.',
    },
  ],
};
