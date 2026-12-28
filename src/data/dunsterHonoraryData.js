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
  universityName: 'DUNSTER BUSINESS SCHOOL',
  universityShort: 'DBS',
  universityAccent: '#b91c1c',
  programmeBadge: 'QS 4-Star',
  locationText: 'Zug, Switzerland',
  eyebrow: 'DUNSTER BUSINESS SCHOOL · ZUG, SWITZERLAND',
  title: 'Swiss Honorary Doctorate for Distinguished Global Professionals',
  subtitle:
    'Recognising outstanding professional journeys through an honorary distinction from Dunster Business School, Switzerland. Explore the nomination process and receive application guidance from HazelBridge.',
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Download Brochure',
  thirdLabel: 'Speak With Advisor',
  awardOverview: {
    eyebrow: 'AWARD INFORMATION',
    title: 'An Overview of the Swiss Honorary Doctorate',
    subtitle:
      'Explore the main details of the honorary doctorate offered by Dunster Business School. HazelBridge can help interested professionals understand the nomination requirements and application steps.',
    cards: [
      { icon: 'ribbon', label: 'Award', value: 'Honorary Doctorate' },
      { icon: 'globe', label: 'Country', value: 'Switzerland' },
      { icon: 'pin', label: 'Location', value: 'Zug' },
      { icon: 'calendar', label: 'Timeline', value: '3–6 Months' },
      { icon: 'user', label: 'Entry', value: 'By Nomination' },
    ],
  },
  swissAdvantage: {
    eyebrow: 'THE SWISS ADVANTAGE',
    title: 'What Makes Switzerland an Important Academic Destination?',
    subtitle:
      'Switzerland is known for its innovation, business environment, and international outlook. Its reputation creates an interesting setting for professional education and academic recognition. Here are some highlights connected with Dunster Business School.',
    cards: [
      {
        id: 'gii',
        accent: 'purple',
        icon: 'trend',
        stat: '#1',
        label: 'Global Innovation Index',
        description:
          'Switzerland has maintained a leading position in global innovation, reflecting its strong research and development environment.',
      },
      {
        id: 'qs-rating',
        accent: 'blue',
        icon: 'ribbon',
        stat: 'QS 4-Star',
        label: 'International Rating',
        description:
          'Dunster Business School holds a QS 4-Star rating, reflecting its position within the QS rating framework.',
      },
      {
        id: 'zug-location',
        accent: 'green',
        icon: 'building',
        stat: 'Zug',
        label: 'Swiss Business Location',
        description:
          'Based in Zug, a recognised Swiss business centre with an established international corporate presence.',
      },
      {
        id: 'intl-community',
        accent: 'gold',
        icon: 'globe',
        stat: '18+',
        label: 'International Community',
        description:
          'Dunster alumni and award recipients represent different professional backgrounds across 18+ countries.',
      },
    ],
  },
  institution: {
    theme: 'gold',
    eyebrow: 'ABOUT DUNSTER',
    title: 'A Swiss Business School With an International Outlook',
    subtitle:
      'Dunster Business School is based in Zug, Switzerland, and provides an academic environment with international connections. Its institutional profile includes quality-related ratings, memberships, and Swiss registration details. HazelBridge helps candidates explore the available information and understand the recognition pathway.',
    campusImage: ZUG_SWISS_PHOTO,
    campusAlt: 'Dunster Business School Swiss environment in Zug',
    factsTitle: 'Institutional Credentials',
    facts: [
      {
        id: 'qs-4-star',
        icon: 'ribbon',
        title: 'QS 4-Star Rating',
        description:
          'Quacquarelli Symonds rating covering areas such as teaching quality, employability, and internationalisation.',
      },
      {
        id: 'eahea',
        icon: 'shield',
        title: 'EAHEA Accreditation',
        description: 'European Association for Higher Education Advancement.',
      },
      {
        id: 'qahe',
        icon: 'check',
        title: 'QAHE Accreditation',
        description:
          'International Association for Quality Assurance in Higher Education.',
      },
      {
        id: 'swiss-reg',
        icon: 'globe',
        title: 'Swiss Registered',
        description: 'CHE-206.619.191 — Zug, Switzerland.',
      },
    ],
  },
  eligibility: {
    eyebrow: 'CANDIDATE ELIGIBILITY',
    title: 'Who Can Be Considered for an Honorary Doctorate?',
    subtitle:
      "This recognition is intended for professionals with a strong record of achievement. Dunster Business School considers different aspects of a candidate's career, leadership, and contributions when reviewing a nomination.",
    cards: [
      {
        id: 'exec-leadership',
        icon: 'users',
        title: 'Executive Leadership',
        description:
          'Senior professionals who have guided organisations, managed major responsibilities, or supported business growth.',
      },
      {
        id: 'entrepreneurial',
        icon: 'chart',
        title: 'Entrepreneurial Achievement',
        description:
          'Business founders who have developed successful ventures, created opportunities, or introduced new ideas.',
      },
      {
        id: 'intl-impact',
        icon: 'globe',
        title: 'International Impact',
        description:
          'Professionals whose work has influenced businesses, industries, or communities in different countries.',
      },
      {
        id: 'innovation-contrib',
        icon: 'bolt',
        title: 'Innovation Contribution',
        description:
          'Individuals who have introduced useful solutions, new technologies, or improved ways of working.',
      },
      {
        id: 'thought-leadership',
        icon: 'book',
        title: 'Thought Leadership',
        description:
          'Authors, speakers, and experienced professionals who share knowledge and influence their industries.',
      },
      {
        id: 'verified-record',
        icon: 'check',
        title: 'Verified Track Record',
        description:
          'A clear history of achievements supported by documents, references, and reliable professional records.',
      },
    ],
  },
  process: {
    eyebrow: 'THE NOMINATION JOURNEY',
    title: 'How the Dunster Honorary Doctorate Process Works',
    subtitle:
      'The nomination journey involves several stages, starting with a profile assessment and moving towards the institutional decision. HazelBridge provides assistance with preparing the required information and understanding each stage.',
    steps: [
      {
        num: '01',
        tone: 'gold',
        title: 'Initial Profile Assessment',
        description:
          'Share your professional background and achievements for an initial review against the nomination requirements.',
      },
      {
        num: '02',
        tone: 'blue',
        title: 'Professional Dossier Preparation',
        description:
          'Prepare your career details, awards, publications, and other supporting information in an organised format.',
      },
      {
        num: '03',
        tone: 'cyan',
        title: 'Nomination Submission',
        description:
          'The completed nomination profile is forwarded to Dunster Business School for consideration.',
      },
      {
        num: '04',
        tone: 'gold',
        title: 'Academic Board Evaluation',
        description:
          "The institutional board reviews the submitted information and evaluates the candidate's achievements.",
      },
      {
        num: '05',
        tone: 'blue',
        title: 'Approval and Award Details',
        description:
          'Following a positive decision, receive information about the honorary distinction and applicable award arrangements.',
      },
      {
        num: '06',
        tone: 'cyan',
        title: 'Formal Award Presentation',
        description:
          'The approved distinction is formally conferred with the relevant certificate and recognition documents.',
      },
    ],
  },
  awardPackage: {
    eyebrow: 'AWARD DOCUMENTATION',
    title: 'Recognition Documents and Award Materials',
    subtitle:
      "An honorary distinction is supported by formal documents that record the recipient's achievement. The following materials describe the award package associated with Dunster Business School.",
    cards: [
      {
        id: 'swiss-cert',
        icon: 'ribbon',
        title: 'Swiss Honorary Doctorate Certificate',
        description:
          'A formally issued certificate bearing the authorised signature and official seal of Dunster Business School, Switzerland.',
      },
      {
        id: 'citation',
        icon: 'book',
        title: 'Recognition Citation',
        description:
          'A written statement describing the professional contributions being acknowledged.',
      },
      {
        id: 'record-entry',
        icon: 'check',
        title: 'Institutional Record Entry',
        description:
          "Relevant award information maintained within the institution's official records.",
      },
      {
        id: 'ceremonial',
        icon: 'cap',
        title: 'Ceremonial Recognition',
        description:
          'An invitation to an available virtual or in-person award ceremony.',
      },
      {
        id: 'digital-creds',
        icon: 'globe',
        title: 'Digital Credentials',
        description:
          'Digital materials that can be used to share the honorary recognition on professional platforms.',
      },
      {
        id: 'verification-docs',
        icon: 'file',
        title: 'Verification Documentation',
        description:
          'Additional documents supporting the confirmation of the honorary distinction.',
      },
    ],
  },
  recognitionFields: {
    eyebrow: 'AREAS OF ACHIEVEMENT',
    title: 'Professional Fields for Honorary Recognition',
    subtitle:
      'Leadership and professional contributions can create an impact across many industries. Dunster Business School considers different areas of achievement when reviewing honorary doctorate nominations.',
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
    eyebrow: 'EXPLORE THE INSTITUTION',
    title: 'Discover the Dunster Business School Environment',
    subtitle:
      'Explore the Swiss location, academic background, international community, and recognition activities associated with Dunster Business School.',
    cards: [
      {
        id: 'zug-district',
        image: ZUG_SWISS_PHOTO,
        title: 'Zug Business District',
        subtitle:
          'Explore the Swiss business environment surrounding the institution.',
      },
      {
        id: 'swiss-ceremonies',
        image: CEREMONY_PHOTO,
        title: 'Swiss Recognition Ceremonies',
        subtitle: 'Formal occasions marking professional achievements.',
      },
      {
        id: 'recipients',
        image: galleryRecipients,
        title: 'Distinguished Recipients',
        subtitle: 'Professionals and leaders from different industries.',
      },
      {
        id: 'intl-community',
        image: galleryCommunity,
        title: 'International Community',
        subtitle: 'A professional network representing 18+ countries.',
      },
      {
        id: 'academic-excellence',
        image: galleryHeritage,
        title: 'Academic Excellence',
        subtitle: 'An overview of the QS 4-Star rated institution.',
      },
      {
        id: 'award-docs',
        image: galleryDocs,
        title: 'Award Documentation',
        subtitle: 'Official certificates and supporting recognition materials.',
      },
    ],
  },
  credentials: {
    eyebrow: 'OFFICIAL AWARD DOCUMENT',
    title: 'A Certificate That Records Your Recognition',
    subtitle:
      'The Dunster Business School Honorary Doctorate certificate provides a formal record of the distinction awarded to an approved recipient. It includes institutional details and information about the honorary recognition.',
    comingSoon: {
      title: 'Certificate Preview Coming Soon',
      description:
        'An example of the Dunster Business School Swiss Honorary Doctorate certificate will be presented here. The final document is issued on official institutional stationery with the authorised seal and signatures.',
      includesTitle: 'Certificate Details',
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
  faqsMeta: {
    eyebrow: 'COMMON QUESTIONS',
    title: 'Helpful Answers About the Swiss Honorary Doctorate',
    subtitle:
      'Learn more about the nomination requirements, institutional background, award documents, and recognition process at Dunster Business School.',
  },
  faqs: [
    {
      id: 'dbs-hon-awards',
      question: 'What honorary distinction does Dunster Business School offer?',
      answer:
        'Dunster Business School offers an Honorary Doctorate, also known as Doctor Honoris Causa. It is intended to recognise notable professional achievements, leadership, and meaningful contributions to business, innovation, and public life.',
    },
    {
      id: 'dbs-hon-international',
      question:
        'What is the international standing of the Dunster honorary doctorate?',
      answer:
        'Dunster Business School reports a QS 4-Star rating, EAHEA accreditation, and QAHE accreditation. Each recognition has its own scope and should be reviewed through the relevant official organisation.',
    },
    {
      id: 'dbs-hon-private-model',
      question: 'What does the Swiss private institution model mean?',
      answer:
        'Dunster Business School operates within the Swiss private education environment. Its institutional status and the scope of its honorary awards should be understood separately from state-recognised academic degree qualifications.',
    },
    {
      id: 'dbs-hon-dr-title',
      question:
        'Can recipients use the Dr. title after receiving an honorary doctorate?',
      answer:
        'The use of an honorary doctorate title depends on applicable local laws and institutional guidelines. Candidates should confirm the rules in the country where they intend to use the title.',
    },
    {
      id: 'dbs-hon-swiss-location',
      question: 'Why is the Swiss location important?',
      answer:
        'Switzerland is recognised for its business environment, innovation, and international connections. Dunster Business School is located in Zug, providing a Swiss setting for its institutional activities.',
    },
    {
      id: 'dbs-hon-timeline',
      question: 'How long does the nomination process usually take?',
      answer:
        "The estimated timeline is 3–6 Months. The actual duration depends on the candidate's documents and the institution's evaluation schedule.",
    },
    {
      id: 'dbs-hon-docs',
      question: 'Which documents should I prepare?',
      answer:
        'Candidates may need a professional biography, CV or resume, achievement summary, recommendation letters, and supporting evidence of their contributions. HazelBridge can help with understanding the documentation requirements.',
    },
    {
      id: 'dbs-hon-physical-cert',
      question: 'Will I receive a physical certificate?',
      answer:
        'Approved recipients can receive the formally issued honorary doctorate certificate. The certificate delivery and supporting documentation arrangements should be confirmed with the institution.',
    },
    {
      id: 'dbs-hon-ceremony',
      question: 'Does Dunster Business School organise an award ceremony?',
      answer:
        'Ceremonial recognition may be available through virtual or in-person arrangements. The available options are communicated after approval.',
    },
  ],
  closingCta: {
    eyebrow: 'DUNSTER BUSINESS SCHOOL · SWITZERLAND',
    title: 'Explore Your Path to an Honorary Doctorate',
    subtitle:
      'Your professional achievements may be suitable for honorary recognition. Share your background with HazelBridge and learn about the nomination process at Dunster Business School. Begin with an initial assessment and understand your next steps.',
    primaryLabel: 'Apply for Assessment',
    primaryTarget: { page: 'contact', hash: '#consultation-form' },
    secondaryLabel: 'Book Consultation',
    secondaryTarget: { page: 'contact', hash: '#consultation-form' },
    bgImage: ZUG_SWISS_PHOTO,
  },
};
