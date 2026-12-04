export const PARTNER_UNIVERSITIES_HERO = {
  eyebrow: 'UNIVERSITIES',
  title: 'A global academic network built for professional advancement',
  subtitle:
    'Partner-style pathways, recognition guidance, and country-led clarity for ambitious professionals pursuing academic distinction.',
  primaryLabel: 'Book Consultation',
  primaryArrow: true,
  secondaryLabel: 'Explore Programs',
  secondaryArrow: true,
  secondaryPage: 'home',
  secondaryHash: '#programs',
};

export const PARTNER_UNIVERSITIES_CAROUSEL = {
  eyebrow: 'UNIVERSITY NETWORK',
  title: 'Our global university partners',
  subtitle:
    'Each institution is selected based on international standing, recognition signals, and suitability for the professional learners HazelBridge Education serves.',
  footnote:
    'Pathway suitability is assessed individually during consultation. Not all institutions are available for all program types or nationalities.',
  cards: [
    {
      id: 'kennedy-university',
      name: 'Kennedy University',
      country: 'United States',
      description:
        'Private higher education institution with 25+ years of academic excellence across the USA, France, and Africa. Serving executives and thought leaders pursuing doctoral advancement.',
      programs: ['DBA', 'PhD', 'Honorary Doctorate'],
      targetPage: 'kennedy-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'ribbon',
        accent: '#15803d',
        sealBg: '#ecfdf5',
        sealBorder: '#bbf7d0',
        abbr: 'KENNEDY',
        lines: 'UNIVERSITY',
        textColor: '#14532d',
      },
    },
    {
      id: 'dunster-business-school',
      featured: true,
      name: 'Dunster Business School',
      country: 'Switzerland',
      description:
        'QS 4-Star rated Swiss business school with EAHEA & QAHE accreditation. Executive-focused doctoral programmes with strong international recognition.',
      programs: ['DBA', 'PhD', 'Honorary Doctorate'],
      targetPage: 'dunster-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'shield',
        accent: '#b91c1c',
        sealBg: '#fef2f2',
        sealBorder: '#fecaca',
        abbr: 'DUNSTER',
        lines: 'BUSINESS SCHOOL · SWITZERLAND',
        textColor: '#1e293b',
      },
    },
    {
      id: 'lsmt',
      name: 'London School of Management and Technology',
      country: 'United Kingdom',
      description:
        'Pioneering online education with global reach. Research-driven DBA programme designed for executive leaders with flexible learning pathways.',
      programs: ['DBA'],
      targetPage: 'lsmt-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'ribbon',
        accent: '#b45309',
        sealBg: '#fffbeb',
        sealBorder: '#fde68a',
        abbr: 'LSMT',
        lines: 'LONDON SCHOOL OF MANAGEMENT & TECHNOLOGY',
        textColor: '#1e293b',
      },
    },
    {
      id: 'eimt',
      name: 'European Institute of Management and Technology',
      country: 'Switzerland',
      description:
        'Swiss innovation-focused institution offering executive DBA programmes. Combining European academic rigour with practical business application.',
      programs: ['DBA'],
      targetPage: 'eimt-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'shield',
        accent: '#1d4ed8',
        sealBg: '#eff6ff',
        sealBorder: '#bfdbfe',
        abbr: 'EIMT',
        lines: 'EUROPEAN INSTITUTE OF MANAGEMENT & TECHNOLOGY',
        textColor: '#1e3a8a',
      },
    },
    {
      id: 'birchwood-university',
      name: 'Birchwood University',
      country: 'Belgium',
      description:
        'Accelerated 2-year executive DBA programme with European accreditation frameworks and strong cross-border professional recognition.',
      programs: ['DBA'],
      targetPage: 'birchwood-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'shield',
        accent: '#7f1d1d',
        sealBg: '#fef2f2',
        sealBorder: '#fecaca',
        abbr: 'BIRCHWOOD',
        lines: 'UNIVERSITY',
        textColor: '#0f172a',
      },
    },
    {
      id: 'lsbs',
      name: 'London School of Business and Science',
      country: 'United Kingdom',
      description:
        'Prestigious London institution specialising in executive recognition and honorary awards for distinguished professionals and leaders.',
      programs: ['Honorary Doctorate'],
      targetPage: 'lsbs-honorary',
      ctaLabel: 'View University',
      logo: {
        variant: 'solid-bar',
        bg: '#0a1e5e',
        fg: '#ffffff',
        abbr: 'LSBS',
        lines: 'LONDON SCHOOL OF BUSINESS & SCIENCE',
      },
    },
    {
      id: 'florida-coastal-university',
      name: 'Florida Coastal University',
      country: 'United States',
      description:
        "Online institution based in Jacksonville, Florida, provisionally licensed by the Florida Commission for Independent Education to offer bachelor's, master's and doctoral programmes.",
      programs: ['DBA', 'DCS', 'Ed.D.'],
      targetPage: 'florida-coastal-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'ribbon',
        accent: '#0f766e',
        sealBg: '#f0fdfa',
        sealBorder: '#99f6e4',
        abbr: 'FLORIDA COASTAL',
        lines: 'UNIVERSITY',
        textColor: '#0f766e',
      },
    },
    {
      id: 'sabal-university',
      featured: true,
      bannerTheme: 'navy',
      name: 'Sabal University',
      country: 'United States',
      description:
        'Private institution in Doral, Florida, licensed by the Florida Commission for Independent Education, with programmes spanning business administration, education and information systems.',
      programs: ['DBA', 'Ed.D.'],
      targetPage: 'sabal-dba',
      ctaLabel: 'View University',
      logo: {
        variant: 'dark-crest',
        icon: 'shield',
        sealBg: '#172554',
        sealBorder: '#eab308',
        sealColor: '#fde047',
        abbr: 'SABAL',
        lines: 'University',
      },
    },
    {
      id: 'iiitb-iimu',
      name: 'IIIT-Bangalore & IIM Udaipur',
      country: 'India',
      description:
        "From HazelBridge Education x upGrad. Dual-school institutions offering the CTO & AI Leadership Programme, combining IIIT-Bangalore's deep-tech mastery with IIM Udaipur's boardroom strategy training.",
      programs: ['HazelBridge Education x upGrad'],
      targetPage: 'iiitb-iimu-cto',
      ctaLabel: 'View University',
      logo: {
        variant: 'wordmark-tile',
        abbr: 'iiit·b',
        accent: '#2563eb',
      },
    },
    {
      id: 'ssbm',
      name: 'Swiss School of Business and Management (SSBM)',
      country: 'Switzerland',
      description:
        'From HazelBridge Education × upGrad. Geneva-based business school offering a Global Doctor of Business Administration with 19+ specializations and a PwC Board Advisory Certification add-on.',
      programs: ['HazelBridge Education × upGrad'],
      targetPage: 'ssbm-global-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'shield',
        accent: '#dc2626',
        sealBg: '#fef2f2',
        sealBorder: '#fecaca',
        abbr: 'SSBM',
        lines: 'SWISS SCHOOL OF BUSINESS & MANAGEMENT',
        textColor: '#0f172a',
      },
    },
    {
      id: 'edgewood-university',
      featured: true,
      name: 'Edgewood University',
      country: 'United States',
      description:
        'From HazelBridge Education × upGrad. Madison, Wisconsin institution (est. 1927) offering an accelerated 24-month Doctorate of Business Administration with no GRE/GMAT required.',
      programs: ['HazelBridge Education × upGrad'],
      targetPage: 'edgewood-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'shield',
        accent: '#b91c1c',
        sealBg: '#fef2f2',
        sealBorder: '#fecaca',
        abbr: 'EDGEWOOD',
        lines: 'UNIVERSITY',
        textColor: '#0f172a',
      },
    },
    {
      id: 'esgci-paris',
      name: 'ESGCI, Paris',
      country: 'France',
      description:
        'From HazelBridge Education × upGrad. Paris-based institution offering a Doctorate of Business Administration with a Leadership & AI Strategy concentration.',
      programs: ['HazelBridge Education × upGrad'],
      targetPage: 'esgci-paris-dba',
      ctaLabel: 'View University',
      logo: {
        variant: 'circle-letter',
        bg: '#040814',
        fg: '#ffffff',
        abbr: 'E',
      },
    },
    {
      id: 'golden-gate-university',
      name: 'Golden Gate University',
      country: 'United States',
      description:
        'From HazelBridge Education × upGrad. San Francisco institution (est. 1901), WASC-accredited since 1959, offering a Doctor of Business Administration plus a DBA in Emerging Technologies with a Generative AI concentration.',
      programs: ['HazelBridge Education × upGrad'],
      targetPage: 'ggu-sf-dba',
      ctaLabel: 'View University',
      logo: {
        variant: 'solid-bar',
        bg: '#0f172a',
        fg: '#ffffff',
        abbr: 'GOLDEN GATE',
        lines: 'UNIVERSITY',
      },
    },
    {
      id: 'rushford-business-school',
      featured: true,
      name: 'Rushford Business School, Switzerland',
      country: 'Switzerland',
      description:
        'From HazelBridge Education × upGrad. EduQua-certified Swiss business school with AACSB, ACBSP and IACBE affiliations, offering a specialization-rich Doctor of Business Administration.',
      programs: ['HazelBridge Education × upGrad'],
      targetPage: 'rushford-dba',
      ctaLabel: 'View University',
      logo: {
        icon: 'shield',
        accent: '#1d4ed8',
        sealBg: '#eff6ff',
        sealBorder: '#bfdbfe',
        abbr: 'RUSHFORD',
        lines: 'BUSINESS SCHOOL',
        textColor: '#1d4ed8',
      },
    },
    {
      id: 'university-of-waterloo',
      name: 'University of Waterloo',
      country: 'Canada',
      description:
        "From HazelBridge Education × upGrad. Canada's top-ranked innovation university, offering the Chief Technology and AI Officer Program with access to the Velocity startup ecosystem.",
      programs: ['HazelBridge Education × upGrad'],
      targetPage: 'waterloo-ai-cto',
      ctaLabel: 'View University',
      logo: {
        icon: 'shield',
        accent: '#b45309',
        sealBg: '#fffbeb',
        sealBorder: '#fde68a',
        abbr: 'WATERLOO',
        lines: 'UNIVERSITY OF WATERLOO',
        textColor: '#0f172a',
      },
    },
  ],
};

export const REGIONAL_PATHWAYS = {
  eyebrow: 'GEOGRAPHIC PRESENCE',
  title: 'Regional pathways for every professional context',
  subtitle:
    "HazelBridge Education's network spans four major regions — each with specific institutional partners, recognition norms, and eligibility considerations.",
  cards: [
    {
      id: 'europe',
      region: 'EUROPE',
      description:
        'Academic partnerships across UK, Germany, France, and Switzerland — serving senior professionals pursuing recognition and doctoral advancement.',
      countries: ['United Kingdom', 'Germany', 'France', 'Switzerland', 'Netherlands'],
    },
    {
      id: 'americas',
      region: 'AMERICAS',
      description:
        'Programs for North and South American professionals seeking international academic credibility and AI-era capability.',
      countries: ['United States', 'Canada', 'Brazil'],
    },
    {
      id: 'asia-pacific',
      region: 'ASIA-PACIFIC',
      description:
        'Fastest-growing region. Strong demand from India, Singapore, and Australia for executive doctorate and AI leadership pathways.',
      countries: ['India', 'Singapore', 'Australia', 'Sri Lanka'],
    },
    {
      id: 'middle-east-africa',
      region: 'MIDDLE EAST & AFRICA',
      description:
        'A hub for honorary recognition and corporate learning among C-suite executives and entrepreneurs across GCC and Africa.',
      countries: ['UAE', 'Saudi Arabia', 'Kenya', 'Nigeria'],
    },
  ],
};

export const RECOGNITION_PATHWAYS = {
  eyebrow: 'RECOGNITION PATHWAYS',
  title: 'Three routes to academic distinction',
  subtitle:
    'HazelBridge Education guides professionals through three core recognition pathways — each suited to a different stage of career, professional background, and academic goal.',
  cards: [
    {
      id: 'doctoral-pathways',
      featured: true,
      icon: 'cap',
      title: 'Doctoral Pathways',
      description:
        'DBA, PhD, and Post-Doctoral Fellowship routes for leaders pursuing research authority and academic identity aligned with their professional record.',
      tags: ['DBA', 'PhD', 'Post-Doctoral Fellowship'],
      ctaLabel: 'Explore Pathway',
      targetPage: 'all-dba',
    },
    {
      id: 'honorary-recognition',
      icon: 'ribbon',
      title: 'Honorary Recognition',
      description:
        'Honorary Doctorate and Professorship for professionals whose contributions to their field merit formal academic distinction from a partner institution.',
      tags: ['Honorary Doctorate', 'Honorary Professorship'],
      ctaLabel: 'Explore Pathway',
      targetPage: 'honorary-overview',
    },
    {
      id: 'executive-certifications',
      icon: 'check',
      title: 'Executive Certifications',
      description:
        'Compact, credential-focused programs designed for career mobility, AI-era capability, and leadership depth — built for working professionals.',
      tags: ['Executive AI Certificate', 'Leadership Certificate', 'Corporate Learning'],
      ctaLabel: 'Explore Pathway',
      targetPage: 'agentic-ai',
    },
  ],
};

export const PARTNERSHIP_STANDARDS = {
  eyebrow: 'INSTITUTIONAL PARTNERSHIPS',
  title: 'A partnership that exists only on a website is not a partnership',
  paragraphs: [
    'Every institution in the HazelBridge Education network is reviewed for international standing, country-level academic registration, accreditation body affiliations, and the professional suitability of their awards. If a partnership cannot serve the professionals we guide, it is not maintained.',
    'Our institutional relationships are built on programme delivery, candidate welfare, and long-term recognition value — not on name recognition or logo visibility.',
  ],
  cards: [
    {
      id: 'beyond-marketing',
      title: 'Beyond Marketing Relationships',
      description:
        'Partnerships are structured around real programme delivery and candidate outcomes — not logo licensing or institutional name-dropping.',
    },
    {
      id: 'country-compatibility',
      title: 'Country-Level Compatibility',
      description:
        "Each institution's awards are reviewed against the recognition norms of the professional's home country and target professional market.",
    },
    {
      id: 'industry-signal',
      title: 'Industry Signal Value',
      description:
        'A credential is only as strong as how it is perceived by the industries, employers, and peers that matter to the professional holding it.',
    },
    {
      id: 'sustained-review',
      title: 'Sustained Suitability Review',
      description:
        'Institutional partnerships are maintained only when they continue to serve the professionals we guide. If the relationship no longer delivers, it is reassessed.',
    },
  ],
};

export const PARTNER_PROCESS = {
  eyebrow: 'PROCESS',
  title: 'How academic recognition works at HazelBridge Education',
  subtitle:
    'A structured, consultation-led process that ensures every professional is matched to the right institution and pathway before any commitment is made.',
  steps: [
    {
      step: 1,
      title: 'Initial Consultation',
      description:
        'A detailed conversation to understand your professional background, career goals, and eligibility for academic recognition pathways.',
    },
    {
      step: 2,
      title: 'Eligibility Assessment',
      description:
        'We review your academic history, professional record, and target outcomes against program criteria and partner institution requirements.',
    },
    {
      step: 3,
      title: 'Institution Matching',
      description:
        'Based on your profile, we identify the most appropriate partner institution and recognition pathway for your specific situation.',
    },
    {
      step: 4,
      title: 'Guided Enrollment',
      description:
        'Structured next steps, documentation guidance, and continued support through to program start and beyond enrollment.',
    },
  ],
};

export const CREDIBILITY_STANDARDS = {
  eyebrow: 'CREDIBILITY STANDARDS',
  title: 'Transparency before enrollment — always',
  subtitle:
    'HazelBridge Education does not recommend any institution or pathway until a thorough eligibility review has been completed. Every professional receives an honest assessment of what a credential will mean in their specific regional and professional context.',
  ctaLabel: 'Book Eligibility Review',
  cards: [
    {
      id: 'institution-review',
      title: 'Institution Review',
      description:
        'Every partner institution is assessed for international recognition and accreditation standing.',
    },
    {
      id: 'regional-guidance',
      title: 'Regional Guidance',
      description:
        'Recognition norms vary by country. We advise on what works where, before you commit.',
    },
    {
      id: 'eligibility-first',
      title: 'Eligibility First',
      description:
        'No program is recommended without reviewing your background, goals, and fit.',
    },
    {
      id: 'honest-assessment',
      title: 'Honest Assessment',
      description:
        'If a pathway is not suitable, we say so clearly — and help find a better fit.',
    },
  ],
};

export const PARTNER_UNIVERSITIES_FAQ = {
  eyebrow: 'FAQ',
  title: 'Questions about university partnerships and recognition',
  items: [
    {
      id: 'pu-faq-1',
      question: "Are HazelBridge Education's partner universities globally accredited?",
      answer:
        'Partner institutions hold jurisdiction-specific registrations, academic licences, or quality accreditations relevant to their country and programme model — such as WASC, HLC, EduQua, French Ministry registration, Florida CIE licensure, EAHEA, QAHE, AACSB, ACBSP, or IACBE affiliations. During consultation, we walk through the exact standing of each university for your target country and goals.',
    },
    {
      id: 'pu-faq-2',
      question: 'What is the difference between an honorary and an earned doctorate?',
      answer:
        'An earned doctorate (such as a DBA, PhD, DCS, or Ed.D.) requires formal academic admission, structured coursework or research milestones, and an original doctoral dissertation or capstone. An honorary doctorate or professorship is an institutional distinction conferred in recognition of significant professional, entrepreneurial, or societal achievement rather than a taught academic research degree.',
    },
    {
      id: 'pu-faq-3',
      question: 'How does HazelBridge Education verify the legitimacy of partner institutions?',
      answer:
        'Each partner university is evaluated against its regulatory registrations, accreditation bodies, degree-granting authority, programme delivery track record, and industry recognition value across our key regions before being recommended to candidates.',
    },
    {
      id: 'pu-faq-4',
      question: 'Will a credential from a partner university be recognised for employment?',
      answer:
        'Recognition depends on the country, sector, employer type, and specific credential selected. Before enrollment, our advisers review your target market — whether corporate leadership, consulting, board advisory, or academia — and provide transparent guidance on where and how each credential carries standing.',
    },
    {
      id: 'pu-faq-5',
      question: "Which countries do HazelBridge Education's university programs serve?",
      answer:
        'HazelBridge Education supports working professionals across 18+ countries spanning Europe, the Americas, Asia-Pacific, and the Middle East & Africa, connecting learners with partner institutions across the United States, Switzerland, the United Kingdom, France, Belgium, Canada, and India.',
    },
  ],
};
