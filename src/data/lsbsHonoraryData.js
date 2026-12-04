import galleryCommunity from '../assets/dcs-career-team.jpg';
import galleryNetwork from '../assets/dcs-research-collab.jpg';
import galleryCampus from '../assets/kennedy-phd-campus.jpg';
import galleryCert from '../assets/kennedy-phd-banner.jpg';

const LONDON_HERO_PHOTO =
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=80';
const CEREMONY_PHOTO =
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80';

export const LSBS_HONORARY_DATA = {
  theme: 'gold',
  metaPosition: 'above-banner',
  universityName: 'LONDON SCHOOL OF BUSINESS & SCIENCE',
  universityShort: 'LSBS',
  universityAccent: '#1e3a8a',
  programmeBadge: 'ASIC Accredited',
  eyebrow: 'London School of Business & Science',
  title: 'Honorary Doctorate — Doctor Honoris Causa',
  subtitle:
    "The highest institutional distinction LSBS can bestow — reserved for individuals whose life's work demonstrates extraordinary leadership, significant contribution, and transformative impact.",
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Download Brochure',
  thirdLabel: 'Speak With Advisor',
  bannerImage: LONDON_HERO_PHOTO,
  bannerAlt: 'London skyline and British institutional heritage',
  meta: [
    { label: 'Country', value: 'United Kingdom' },
    { label: 'City', value: 'London' },
    { label: 'Award', value: 'Doctor Honoris Causa' },
    { label: 'Process', value: '6–8 Weeks' },
    { label: 'Intake', value: 'By Nomination' },
  ],
  institution: {
    theme: 'gold',
    eyebrow: 'About LSBS',
    title: 'A London Institution With a Tradition of Distinguished Recognition',
    campusImage: LONDON_HERO_PHOTO,
    campusAlt: 'London School of Business & Science in London, United Kingdom',
    factsTitle: 'Institutional Highlights',
    facts: [
      {
        id: 'lsbs-asic',
        icon: 'shield',
        title: 'ASIC Accredited',
        description:
          'Accreditation Service for International Colleges — UK quality assurance endorsement',
      },
      {
        id: 'lsbs-uk',
        icon: 'check',
        title: 'UK Recognized',
        description:
          'UK-registered institution operating under UK legal and academic frameworks',
      },
      {
        id: 'lsbs-1988',
        icon: 'ribbon',
        title: '1988 Established',
        description:
          'Founded in 1988 with decades of academic heritage and institutional continuity',
      },
      {
        id: 'lsbs-london',
        icon: 'globe',
        title: 'London Headquarters',
        description:
          "Anchored in London — a global capital of commerce, finance, and scholarship",
      },
    ],
  },
  distinction: {
    eyebrow: 'The Distinction',
    title: 'What Makes This Special',
    subtitle:
      'Four defining characteristics that elevate the LSBS Doctor Honoris Causa above other forms of recognition',
    cards: [
      {
        id: 'elite-nomination',
        icon: 'ribbon',
        title: 'Elite Nomination Process',
        description:
          'Award is granted through an invitation or highly selective nomination-only process — ensuring every recipient has been independently identified as truly exceptional.',
      },
      {
        id: 'uk-affiliation',
        icon: 'globe',
        title: 'UK Institutional Affiliation',
        description:
          'Recipients gain formal affiliation with a respected UK-based academic institution, granting credentials that carry the weight of British academic standing.',
      },
      {
        id: 'title-rights',
        icon: 'cap',
        title: 'Professional Title Rights',
        description:
          'Confers the right to utilise the Dr. honorific title professionally — a globally recognised mark of distinction across business, academic, and diplomatic circles.',
      },
      {
        id: 'legacy-brand',
        icon: 'chart',
        title: 'Legacy & Brand Elevation',
        description:
          'Recognition drives elevation of personal brand and legacy — opening new doors in global leadership, media, philanthropy, and high-level advisory networks.',
      },
    ],
  },
  eligibilityPillars: {
    eyebrow: 'Eligibility Criteria',
    title: 'Eligibility & Profile Requirements',
    subtitle:
      'The LSBS honorary doctorate is reserved for individuals who meet all four pillars of distinction',
    cards: [
      {
        id: 'longevity',
        accent: 'purple',
        icon: 'trend',
        stat: '15–20+',
        label: 'Years of Longevity',
        description:
          'A sustained career spanning at least 15–20 years at the highest levels of professional, civic, or creative achievement. Depth of contribution matters as much as duration.',
      },
      {
        id: 'industry-innovation',
        accent: 'blue',
        icon: 'bolt',
        stat: 'Proven',
        label: 'Industry Innovation',
        description:
          'Documented industry innovation — whether through a pioneering business model, a public policy transformation, a scientific breakthrough, or a creative movement.',
      },
      {
        id: 'societal-impact',
        accent: 'green',
        icon: 'users',
        stat: 'Measurable',
        label: 'Societal Impact',
        description:
          'Philanthropic, humanitarian, or societal contributions that have created tangible, measurable positive change for communities, industries, or entire nations.',
      },
      {
        id: 'track-record',
        accent: 'gold',
        icon: 'shield',
        stat: 'Public',
        label: 'Verifiable Track Record',
        description:
          'A verifiable public track record — whether through media coverage, publications, registered companies, public records, academic work, or professional awards.',
      },
    ],
  },
  nominationProcess: {
    eyebrow: 'From Nomination to Conferment',
    title: 'The Nomination Process',
    subtitle:
      'A structured four-phase pathway from profile evaluation to official conferment of the Doctor Honoris Causa',
    steps: [
      {
        num: '01',
        tone: 'gold',
        meta: 'Phase 1 · 1–2 Weeks',
        title: 'Profile Curation & Advisory',
        description:
          'Your advisory team conducts an initial assessment of your professional portfolio, achievements, and eligibility. Supporting documentation is identified and curated to present the strongest possible nomination file.',
      },
      {
        num: '02',
        tone: 'blue',
        meta: 'Phase 2 · Week 3',
        title: 'Institutional Submission',
        description:
          'The completed nomination package — including career evidence, impact documentation, and supporting references — is formally submitted to the LSBS honorary awards committee.',
      },
      {
        num: '03',
        tone: 'cyan',
        meta: 'Phase 3 · 2–4 Weeks',
        title: 'Board Review & Evaluation',
        description:
          'The LSBS board of honorary awards reviews the submitted profile against established criteria. This independent evaluation upholds the rigour and prestige of the Doctor Honoris Causa distinction.',
      },
      {
        num: '04',
        tone: 'gold',
        meta: 'Phase 4 · Week 6–8',
        title: 'Conferment & Certification',
        description:
          "Upon successful evaluation, the honorary doctorate is formally conferred. You receive official LSBS certification documents, the right to use the Dr. title, and your place among LSBS's most distinguished recipients.",
      },
    ],
  },
  idealCandidates: {
    eyebrow: 'Ideal Candidates',
    title: 'Distinguished Recipients Profile',
    subtitle:
      'The LSBS Doctor Honoris Causa is conferred upon leaders who have shaped industries, nations, and human lives through exceptional service and vision',
    cards: [
      {
        id: 'founders',
        icon: 'bolt',
        title: 'Founders & Entrepreneurs',
        description:
          'Visionary builders whose enterprises have created significant economic value, employment, and industry transformation at scale.',
      },
      {
        id: 'chairpersons',
        icon: 'ribbon',
        title: 'Chairpersons & Heads of State',
        description:
          'Leaders who have exercised institutional authority at the highest levels of government, diplomacy, or corporate governance.',
      },
      {
        id: 'authors',
        icon: 'book',
        title: 'Authors & Intellectuals',
        description:
          'Thinkers, writers, and public intellectuals whose published work has shaped global conversation and cultural discourse.',
      },
      {
        id: 'philanthropists',
        icon: 'users',
        title: 'Philanthropists & Humanitarians',
        description:
          'Individuals whose philanthropic commitment has delivered measurable, lasting impact for communities and causes across the world.',
      },
      {
        id: 'industry-pioneers',
        icon: 'chart',
        title: 'Industry Pioneers',
        description:
          'Professionals who have fundamentally transformed their sectors through innovation, advocacy, or sustained market leadership.',
      },
      {
        id: 'change-makers',
        icon: 'globe',
        title: 'Global Change-Makers',
        description:
          'Cross-sector leaders whose influence spans geographies — building bridges between business, government, civil society, and academia.',
      },
    ],
  },
  globalPositioning: {
    eyebrow: 'Global Positioning',
    title: 'Entry Into an Elite Global Network',
    paragraphs: [
      'Recipients join an elite global network of respected leaders — individuals who have already demonstrated extraordinary impact and now carry formal academic recognition to match their professional standing.',
      'The Doctor Honoris Causa opens pathways within diplomatic, philanthropic, and global business circles that demand the combination of proven achievement and credentialled distinction. In these arenas, formal recognition is not ceremonial — it is currency.',
      "Whether you operate in international finance, public policy, creative industries, or global philanthropy, an LSBS honorary doctorate from a UK institution communicates a singular message: your life's work has been formally acknowledged by an independent academic institution as deserving the highest recognition.",
    ],
    highlightsTitle: 'Core Benefits of Recognition',
    highlights: [
      {
        id: 'legacy-solidification',
        label: 'Ultimate Legacy Solidification',
        text: 'A formal, permanent record of your lifetime contribution — preserved in institutional records and public documentation.',
      },
      {
        id: 'honorary-title',
        label: 'Use of Honorary Title',
        text: 'The right to use the "Dr." honorific in all professional, academic, and public contexts globally.',
      },
      {
        id: 'media-profile',
        label: 'Heightened Public & Media Profile',
        text: 'Honorary doctorate status amplifies media credibility and positions you as a recognised authority figure.',
      },
      {
        id: 'stakeholder-trust',
        label: 'Increased Trust Among Stakeholders',
        text: 'Clients, partners, investors, and collaborators respond to the clarity and weight of formally recognised distinction.',
      },
    ],
  },
  lsbsDifference: {
    eyebrow: 'The LSBS Difference',
    title: 'Why LSBS',
    subtitle:
      'Three defining reasons why the LSBS Doctor Honoris Causa carries singular weight among honorary distinctions',
    cards: [
      {
        id: 'uk-standing',
        title: 'UK Academic Standing',
        description:
          "LSBS is a London-based institution operating within the UK higher education framework. The UK's academic brand carries unparalleled global recognition — in business, diplomacy, and public life. An LSBS honorary doctorate carries that brand.",
      },
      {
        id: 'rigorous-eval',
        title: 'Rigorous Evaluation',
        description:
          'The LSBS honorary awards process is not a formality. Each nominee undergoes independent board review against documented eligibility criteria — ensuring the title retains its meaning and prestige for every recipient.',
      },
      {
        id: 'prestigious-network',
        title: 'Prestigious Network',
        description:
          'Recipients join a distinguished community of acknowledged leaders across industry, government, academia, and civil society — a network built on shared recognition of exceptional human achievement.',
      },
    ],
  },
  institutionalCredentials: {
    eyebrow: 'Institutional Credentials',
    title: 'Recognition & Accreditation',
    subtitle:
      'The institutional framework that gives the LSBS Doctor Honoris Causa its verified authority and global standing',
    cards: [
      {
        id: 'cred-asic',
        icon: 'check',
        title: 'ASIC Accredited',
        kicker: 'Accreditation Service for International Colleges',
        description:
          "LSBS holds ASIC accreditation — the UK's recognised quality assurance body for international colleges and higher education providers. ASIC accreditation is internationally verifiable and endorses institutional standards, governance, and student outcomes.",
      },
      {
        id: 'cred-uk',
        icon: 'globe',
        title: 'UK Recognized',
        kicker: 'United Kingdom Institutional Status',
        description:
          'LSBS is a UK-registered institution operating under UK legal and academic frameworks. UK institutional affiliation carries global recognition across education, business, government, and professional certification bodies.',
      },
      {
        id: 'cred-intl',
        icon: 'ribbon',
        title: 'International Standing',
        kicker: 'Global Recognition Framework',
        description:
          'The Doctor Honoris Causa conferred by LSBS is recognised across international professional, academic, and diplomatic contexts — enabling recipients to use their title with confidence in global arenas.',
      },
      {
        id: 'cred-1988',
        icon: 'book',
        title: 'Est. 1988',
        kicker: 'Established Academic Heritage',
        description:
          "Founded in 1988, LSBS brings decades of academic heritage to its honorary recognition programme. The institution's longevity and consistent standards underpin the enduring value of awards it confers.",
      },
    ],
  },
  gallery: {
    eyebrow: 'Honorary Recognition',
    title: 'Moments of Distinction',
    subtitle:
      'Capturing the ceremony, gravitas, and permanence of the Doctor Honoris Causa conferment',
    cards: [
      {
        id: 'conferment-ceremony',
        image: CEREMONY_PHOTO,
        title: 'Conferment Ceremony',
        subtitle: 'The formal LSBS honorary award ceremony',
      },
      {
        id: 'certificate-honour',
        image: galleryCert,
        title: 'Certificate of Honour',
        subtitle: 'Official LSBS documentation and credentials',
      },
      {
        id: 'global-alumni',
        image: galleryNetwork,
        title: 'Global Alumni Network',
        subtitle: 'Distinguished recipients across 50+ countries',
      },
      {
        id: 'academic-community',
        image: galleryCommunity,
        title: 'Academic Community',
        subtitle: 'Integration into UK academic circles',
      },
      {
        id: 'london-heritage',
        image: LONDON_HERO_PHOTO,
        title: 'London Heritage',
        subtitle: 'A city synonymous with global leadership',
      },
      {
        id: 'legacy-recognition',
        image: galleryCampus,
        title: 'Legacy Recognition',
        subtitle: 'A permanent record of extraordinary achievement',
      },
    ],
  },
  faqs: [
    {
      id: 'lsbs-faq-earned',
      question: 'Is an honorary doctorate the same as an earned doctorate?',
      answer:
        'No. An earned doctorate (such as a PhD or DBA) requires multi-year academic coursework and original dissertation research. An honorary doctorate (Doctor Honoris Causa) is the highest distinction an institution bestows to honour an exceptional lifetime of leadership, innovation, and societal impact.',
    },
    {
      id: 'lsbs-faq-dr-title',
      question: 'Can I use "Dr." after receiving the LSBS honorary doctorate?',
      answer:
        'Yes. Recipients may use the "Dr." honorific title professionally, in biographical profiles, public speaking, media appearances, and ceremonial settings, while adhering to standard attribution guidelines (Hon.D. / Doctor Honoris Causa) where required by local jurisdiction.',
    },
    {
      id: 'lsbs-faq-process',
      question: 'What does the nomination process involve?',
      answer:
        'The process spans four structured phases: confidential profile curation & advisory with HazelBridge Education, formal submission to the LSBS Honorary Awards Committee, independent board review and evaluation, and formal conferment with official documentation.',
    },
    {
      id: 'lsbs-faq-timeline',
      question:
        'How long does the process take from nomination to conferment?',
      answer:
        'From initial profile curation to official board evaluation and conferment certification, the typical timeline is 6 to 8 weeks.',
    },
    {
      id: 'lsbs-faq-qualifies',
      question: 'Who typically qualifies for an LSBS honorary doctorate?',
      answer:
        'Senior founders, entrepreneurs, chairpersons, corporate executives, authors, public intellectuals, philanthropists, and global change-makers with 15–20+ years of leadership, proven innovation, measurable societal impact, and a verifiable public track record.',
    },
    {
      id: 'lsbs-faq-professorship',
      question:
        'What is the difference between an honorary doctorate and an honorary professorship?',
      answer:
        'A Doctor Honoris Causa recognises a lifetime of extraordinary achievement and confers honorary doctoral standing, whereas an honorary professorship recognises distinguished scholarly or professional eminence tied specifically to teaching, visiting lectures, or academic mentorship.',
    },
  ],
};
