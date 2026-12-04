import leaderBrenda from '../assets/edd-coach-brenda.jpg';
import leaderCharles from '../assets/edd-coach-charles.jpg';
import leaderErnest from '../assets/dcs-coach-ernest.jpg';
import leaderToni from '../assets/dcs-coach-toni.jpg';
import leaderWesley from '../assets/edd-coach-wesley.jpg';
import audienceLeaders from '../assets/dcs-research-collab.jpg';
import audienceMentors from '../assets/dcs-career-team.jpg';
import audienceVeterans from '../assets/edd-career.jpg';

export const ESGCI_DBA_HERO = {
  badge: 'HAZELBRIDGE EDUCATION × UPGRAD',
  eyebrow: 'ESGCI, PARIS · DOCTORATE · LEADERSHIP & AI STRATEGY',
  title: 'Doctorate of Business Administration (DBA)',
  subtitle:
    'Shaping strategic leadership in an AI-driven world. Built for senior leaders, with a specialisation in Leadership & AI Strategy — completed in 24 months, internationally aligned and professionally timed.',
  meta: [
    { label: 'DURATION', value: '24 Months' },
    {
      label: 'PROGRAMME FEE',
      value: 'INR 7,15,000 (without immersion) · INR 9,00,000 (with immersion)',
    },
    { label: 'RESERVE SEAT', value: 'INR 35,000' },
    { icon: 'calendar', label: 'ADMISSION DEADLINE', value: '31 Jul 2026' },
  ],
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Enquire Now',
};

export const ESGCI_DBA_HIGHLIGHTS = {
  eyebrow: 'WHY THIS PROGRAMME',
  title: 'Key Highlights',
  subtitle: 'What sets this dual-school executive programme apart.',
  cards: [
    {
      id: 'esgci-vc',
      icon: 'book',
      text: 'Pitch your ideas to real VCs with chequebooks',
    },
    {
      id: 'esgci-book',
      icon: 'book',
      text: 'Release your Doctoral dissertation as a book',
    },
    {
      id: 'esgci-ugc',
      icon: 'cap',
      text: 'Teach in UGC-recognised colleges in your free time',
    },
    {
      id: 'esgci-nocode',
      icon: 'modules',
      text: 'Prototype and pilot your ideas with no-code platforms',
    },
    {
      id: 'esgci-ip',
      icon: 'shield',
      text: 'Protect your ideas with solid IPs in 155 countries',
    },
    {
      id: 'esgci-pwc',
      icon: 'cap',
      text: 'Optional PwC Board Advisory Certification and NSDC-recognised certification',
    },
    {
      id: 'esgci-rncp',
      icon: 'ribbon',
      text: 'RNCP-accredited, QUALIOPI-certified French doctorate with ACBSP recognition',
    },
  ],
};

export const ESGCI_DBA_ACCREDITATION = {
  eyebrow: 'GLOBAL RECOGNITION',
  title: 'Accreditation & Global Recognition',
  subtitle: 'Independently recognised by leading accreditation bodies worldwide.',
  cards: [
    {
      id: 'french-ministry',
      badgeCode: 'FR',
      title: 'French Ministry of Higher Education',
      description:
        'The French Ministry of Higher Education has assessed and recognised ESGCI for imparting high-quality business education.',
    },
    {
      id: 'qualiopi',
      badgeCode: 'QUALIOPI',
      title: 'QUALIOPI',
      description:
        'Qualiopi certification is a quality mark for training organisations registered with the Institute of Industrial Property (INPI) in France.',
    },
    {
      id: 'acbsp',
      badgeCode: 'ACBSP',
      title: 'ACBSP',
      description:
        "ACBSP is America's premier accreditation body for business schools and programs worldwide.",
    },
    {
      id: 'iacbe',
      badgeCode: 'IACBE',
      title: 'IACBE',
      description:
        'IACBE is an international accreditation body recognising excellence in business education programmes.',
    },
  ],
};

export const ESGCI_DBA_AUDIENCE = {
  eyebrow: 'WHO IS THIS FOR',
  title: 'Designed For Rising & Established Leaders',
  subtitle:
    'Strategic, AI-ready, board-facing capabilities to accelerate enterprise impact.',
  cards: [
    {
      id: 'unstoppable-leaders',
      photo: audienceLeaders,
      title: 'Unstoppable Leaders',
      description:
        'Those who go deeper to climb higher, and never stop creating business impact. A doctorate that equips executives with strategic depth and applied research expertise.',
    },
    {
      id: 'managerial-mentors',
      photo: audienceMentors,
      title: 'Managerial Mentors',
      description:
        'Masters of their craft, eager to bring industry experience to classrooms — gaining both the expertise and doctoral credential to guide future leaders.',
    },
    {
      id: 'independent-veterans',
      photo: audienceVeterans,
      title: 'Independent Veterans',
      description:
        'Experienced professionals moving into independent & entrepreneurial roles, using the doctorate as a catalyst for advisory, consulting, and venture creation.',
    },
  ],
};

export const ESGCI_DBA_CURRICULUM = {
  eyebrow: 'WHAT YOU WILL LEARN',
  title: 'Programme Curriculum',
  subtitle: 'Master the intersection of technology, AI, and business strategy.',
  defaultClosed: true,
  modules: [
    {
      id: 'esgci-m1',
      title: 'Introduction to Doctoral Research',
      outcomes: [
        'Foundations of doctoral epistemology and executive business research',
        'Structuring high-impact applied research questions for enterprise challenges',
        'Ethics, rigor, and academic writing standards in a French DBA',
      ],
    },
    {
      id: 'esgci-m2',
      title: 'Formulating a Research Topic and Reviewing Literature',
      outcomes: [
        'Systematic literature reviews across peer-reviewed management journals',
        'Identifying theoretical and practical research gaps',
        'Constructing a defensible conceptual framework',
      ],
    },
    {
      id: 'esgci-m3',
      title: 'Data Collection (Optional)',
      outcomes: [
        'Designing enterprise survey instruments and structured field protocols',
        'Sampling strategies for executive and industry datasets',
        'Ensuring validity, reliability, and GDPR-aligned research governance',
      ],
    },
    {
      id: 'esgci-m4',
      title: 'Quantitative Methods',
      outcomes: [
        'Multivariate statistical modelling and hypothesis testing',
        'Causal inference, regression, and empirical validation for business decisions',
        'Interpreting quantitative findings for academic and board audiences',
      ],
    },
    {
      id: 'esgci-m5',
      title: 'Qualitative Methods',
      outcomes: [
        'Case study methodology, grounded theory, and phenomenology',
        'Conducting semi-structured C-suite and stakeholder interviews',
        'Coding, thematic synthesis, and qualitative rigor',
      ],
    },
    {
      id: 'esgci-m6',
      title: 'Access to Data (Optional)',
      outcomes: [
        'Securing proprietary, public, and archival industry datasets',
        'Negotiating organisational data access and confidentiality agreements',
        'Evaluating secondary data quality and bias',
      ],
    },
    {
      id: 'esgci-m7',
      tag: 'AI Strategy',
      title: 'Leadership Judgment in an AI-Driven World',
      outcomes: [
        'Reframing executive decision-making under algorithmic uncertainty',
        'Governance, ethical AI accountability, and risk oversight',
        'Aligning human leadership judgment with autonomous AI capabilities',
      ],
    },
    {
      id: 'esgci-m8',
      tag: 'AI Strategy',
      title: 'AI-Enabled Strategic Foresight and Opportunity Framing',
      outcomes: [
        'Identifying defensible AI value pools and competitive moats',
        'Scenario planning and capital allocation for AI-first initiatives',
        'Translating technological disruption into strategic growth roadmaps',
      ],
    },
    {
      id: 'esgci-m9',
      tag: 'AI Strategy',
      title: 'AI-Augmented Executive Judgment and Influence',
      outcomes: [
        'Driving boardroom and cross-functional consensus for AI transformation',
        'Managing organisational resistance and capability building at scale',
        'Communicating evidence-backed strategy to investors and boards',
      ],
    },
    {
      id: 'esgci-m10',
      title: 'Dissertation Phase',
      outcomes: [
        'One-on-one supervision with an assigned ESGCI thesis guide',
        'Original empirical doctoral dissertation writing and peer review',
        'Final viva voce defence before the international doctoral jury',
      ],
      deliverable:
        'Deliverable - Doctoral Dissertation & Oral Defence (Option to Publish as a Book)',
    },
  ],
};

export const ESGCI_DBA_CERTIFICATE = {
  eyebrow: 'CREDENTIAL',
  title: 'Your Dual-Institute Certificate',
  subtitle:
    'Same doctorate as on-campus, without needing to relocate. RNCP-accredited (levels 6 and 7, recognised by the French State), QUALIOPI-certified, plus an optional PwC Board Advisory Certification on completion.',
  certificate: {
    kicker: 'CERTIFICATE OF COMPLETION',
    programName: 'Doctorate of Business Administration (DBA)',
    partners: 'ESGCI, Paris',
    certificateImage: '/certificates/esgci-paris-dba.webp',
    certificateAlt:
      'ESGCI Paris Doctorate of Business Administration sample certificate',
    singlePaper: true,
    paperVariant: 'esgci',
    cornerRibbon: true,
    centerLogo: 'ESGCI',
    centerSubLogo: 'ÉCOLE SUPÉRIEURE DE GESTION ET COMMERCE INTERNATIONAL',
    recipientPlaceholder: 'Name',
    completionLine: 'for the degree of',
    shortProgram: 'DOCTORATE OF BUSINESS ADMINISTRATION',
    jointText: 'in Specialisation',
    signatories: [
      { name: 'Dean of Faculty', role: 'ESGCI, Paris' },
      { name: 'Academic Director', role: 'Groupe ESG' },
    ],
  },
};

export const ESGCI_DBA_MENTORS = {
  eyebrow: 'INSTRUCTORS',
  title: 'Meet Your Thesis Guides',
  subtitle: 'Your DBA instructors.',
  cards: [
    {
      id: 'josse-roussel',
      photo: leaderCharles,
      name: 'Dr. Josse Roussel',
      role: 'Director — DBA, ESGCI',
      institute: 'ESGCI, Paris',
      bio: 'Full Professor at Paris School of Business and Head of the DBA programme. Holds a Ph.D. in Management Sciences with extensive doctoral supervision experience.',
    },
    {
      id: 'sonia-bendimerad',
      photo: leaderToni,
      name: 'Dr. Sonia Bendimerad',
      role: 'Associate Professor, ESGCI',
      institute: 'ESLI Paris',
      bio: 'Senior Lecturer in Management at ESLI Paris, specialising in social entrepreneurship, and social and solidarity economy research.',
    },
    {
      id: 'jana-badran',
      photo: leaderBrenda,
      name: 'Dr. Jana Badran',
      role: 'Associate Professor, Lebanese University',
      institute: 'Lebanese University',
      bio: 'Associate Professor at Lebanese University, specialising in Strategic Management, Business Ethics and organisational governance.',
    },
    {
      id: 'jean-sebastien-klein',
      iconAvatar: true,
      name: 'Jean-Sébastien Klein',
      role: 'AI Expert & Digital Transformation Leader, Founder of Tout Se Transforme',
      institute: 'Tout Se Transforme',
      bio: 'Advises organisations on digital transformation, AI, and management strategy, with over two decades leading enterprise innovation.',
    },
    {
      id: 'raveendran-iyengar',
      photo: leaderErnest,
      name: 'Dr. Raveendran Iyengar',
      role: 'Professor, ESGCI',
      institute: 'ESGCI, Paris',
      bio: 'Seasoned insurance executive with extensive experience in risk management, legal liability, and executive corporate advisory.',
    },
  ],
};

export const ESGCI_DBA_SUPERVISORS = {
  eyebrow: 'THESIS SUPERVISORS',
  title: 'Meet Your Thesis Guides',
  subtitle: 'Guiding your doctoral research.',
  cards: [
    {
      id: 'finn-majlergaard',
      photo: leaderCharles,
      name: 'Dr. Finn Majlergaard',
      role: 'Founder and CEO, Gugin',
      institute: 'Gugin',
      bio: 'Founder and CEO of Gugin, a global consulting firm specialising in cross-cultural leadership and international executive strategy.',
    },
    {
      id: 'aparajit-parthasarathy',
      photo: leaderErnest,
      name: 'Dr. Aparajit Parthasarathy',
      role: 'Professor, ESGCI',
      institute: 'ESGCI, Paris',
      bio: 'Accomplished marketing professional and educator with over 15 years of international corporate and academic leadership experience.',
    },
    {
      id: 'alexandre-eyries',
      photo: leaderWesley,
      name: 'Dr. Alexandre Eyries',
      role: 'Academic Advisor, ESGCI',
      institute: 'ESGCI, Paris',
      bio: 'Holds a Ph.D. from Université de Nice Sophia-Antipolis and an HDR from Université de Bourgogne, advising applied doctoral research.',
    },
    {
      id: 'augusta-ndzana',
      photo: leaderToni,
      name: 'Dr. Augusta Ndzana',
      role: 'Academic Advisor, ESGCI',
      institute: 'ESGCI, Paris',
      bio: 'Expert in Strategic and International Marketing, holding a Ph.D. in Strategic Marketing, with deep focus on global market expansion.',
    },
    {
      id: 'mohammed-talal',
      photo: leaderCharles,
      name: 'Dr. Mohammed Talal',
      role: 'Chief Supply Chain Officer, Al Zahra Pvt. Hospital',
      institute: 'Al Zahra Private Hospital',
      bio: 'Seasoned expert in supply chain management, currently serving as the Chief Supply Chain Officer at Al Zahra Private Hospital.',
    },
    {
      id: 'axel-berard',
      photo: leaderWesley,
      name: 'Dr. Axel Berard',
      role: 'Founding Member, AREFE',
      institute: 'AREFE',
      bio: 'Independent researcher and educator specialising in esports, team dynamics, and organisational leadership systems.',
    },
    {
      id: 'pierre-lecomte-sup',
      photo: leaderErnest,
      name: 'Dr. Pierre-Marie Lecomte',
      role: 'Thesis Advisor, ESGCI',
      institute: 'ESGCI, Paris',
      bio: 'Advises executive doctoral candidates on AI strategy, applied econometrics, and empirical enterprise validation.',
    },
    {
      id: 'camille-deschamps-sup',
      photo: leaderBrenda,
      name: 'Dr. Camille Deschamps',
      role: 'Research Supervisor, ESGCI',
      institute: 'ESGCI, Paris',
      bio: 'Guides DBA scholars through qualitative research design, literature synthesis, and final viva voce preparation.',
    },
  ],
};

export const ESGCI_DBA_EXPERTS = {
  eyebrow: 'LEADERSHIP EXPERTS',
  title: 'Meet Your Thesis Guides',
  subtitle: 'Leadership experts shaping the programme.',
  cards: [
    {
      id: 'nitin-manoharan',
      photo: leaderErnest,
      name: 'Dr. Nitin Manoharan',
      role: 'Executive Director, Strategy&',
      institute: 'Strategy&',
      bio: 'Executive Director and Advisor at Strategy&, specialising in business strategy, technology, and digital enterprise operating models.',
    },
    {
      id: 'kenneth-paul-lewis',
      photo: leaderWesley,
      name: 'Dr. Kenneth Paul Lewis',
      role: 'OKR Coach, Adjunct Faculty',
      institute: 'ESGCI, Paris',
      bio: 'Seasoned leadership transformation consultant with over 22 years of experience guiding global organisations on OKRs and strategy execution.',
    },
    {
      id: 'shibani-belwalkar',
      photo: leaderBrenda,
      name: 'Dr. Shibani Belwalkar',
      role: 'Leadership Coach, Adjunct Faculty',
      institute: 'SDA Bocconi Asia Center',
      bio: 'Distinguished leadership coach, author, and faculty member at SDA Bocconi Asia Center, where she advises senior leaders on executive effectiveness.',
    },
  ],
};

export const ESGCI_DBA_HOW_TO_APPLY = {
  eyebrow: 'GETTING STARTED',
  title: 'How to Apply',
  subtitle:
    "Master's Degree (or equivalent), or Bachelor's Degree with 3+ years of work experience. Diploma holders considered case-by-case with a minimum of 8 years of work experience.",
  steps: [
    {
      num: '1',
      tone: 'blue',
      title: 'Submit Application',
      description:
        'Submit your application to meet the eligibility criteria for the DBA from ESGCI, Paris.',
    },
    {
      num: '2',
      tone: 'blue',
      title: 'Receive Offer Letter',
      description:
        'Upon submitting the application, you will receive an offer letter if you are shortlisted.',
    },
    {
      num: '3',
      tone: 'blue',
      title: 'Reserve Your Seat',
      description:
        'Reserve your programme spot by paying the block amount of INR 35,000 and start your course.',
    },
  ],
};

export const ESGCI_DBA_DEEP_DIVE = {
  eyebrow: 'DEEP DIVE',
  title: 'Why a Doctorate of Business Administration Programme Matters in 2026',
  items: [
    {
      id: 'esgci-demand',
      icon: 'trend',
      title: 'Rising demand for research-driven leaders',
      description:
        'As organisations embed AI into strategy, operations and governance, senior leaders are expected to think more rigorously, move faster and make decisions that hold up to scrutiny. The ESGCI DBA is built for this moment.',
    },
    {
      id: 'esgci-who',
      icon: 'users',
      title: 'Who should pursue this programme',
      description:
        'C-suite and senior executives (CEO, COO, CFO, VP, Director) seeking a globally recognised doctorate; seasoned professionals with 10+ years in business, consulting, finance, technology, marketing or operations; strategists, consultants, entrepreneurs and aspiring academics building research-backed authority.',
    },
    {
      id: 'esgci-apart',
      icon: 'rocket',
      title: 'What sets this programme apart',
      description:
        '24 months — structured for completion, not just enrolment, with Year 1 assignments feeding directly into thesis selection. A built-in Leadership & AI Strategy specialisation applies AI to strategic foresight, decision-making and executive communication, no technical complexity required.',
    },
    {
      id: 'esgci-career',
      icon: 'briefcase',
      title: 'Career impact',
      description:
        'Graduates move into roles such as Strategy Director, VP, COO and senior consultant, with greater visibility, influence and board-level authority — backed by RNCP accreditation, QUALIOPI certification and an optional PwC Board Advisory Certification.',
    },
  ],
};

export const ESGCI_DBA_LEARNERS = {
  eyebrow: 'LEARNER PROFILES',
  title: 'Join the A-List of the C-Suite',
  subtitle: 'Real leaders, real impact.',
  cards: [
    {
      id: 'sumeet-bhat',
      photo: leaderErnest,
      name: 'Sumeet Bhat',
      role: 'Director of Engineering, Whirlpool',
      bio: 'Former President, Scientific Affairs - Trivitron | Former Director - Philips | Certified Six Sigma Black Belt',
      hideShowMore: true,
    },
    {
      id: 'raja-gnanam',
      photo: leaderCharles,
      name: 'Raja Gnanam',
      role: 'Manufacturing Head, Ola Electric',
      bio: 'Former DGM - Hero Moto Corp | Former AGM - Piaggio Vehicle Pvt Ltd | Former Deputy Manager - Toyota Kirloskar Motor',
      hideShowMore: true,
    },
    {
      id: 'pratik-kulkarni',
      photo: leaderWesley,
      name: 'Pratik Kulkarni',
      role: 'Former Director, CSI 3000',
      bio: 'CEO - Thought Consulting Services | Former Associate Consultant - GreenCube Global | Former System Engineer - TCS',
      hideShowMore: true,
      hideLinkedin: true,
    },
  ],
};

export const ESGCI_DBA_FAQS = [
  {
    id: 'e-faq-1',
    question: 'Who is the DBA programme from ESGCI for?',
    answer:
      'It is designed for senior leaders, C-suite executives, experienced consultants, entrepreneurs, and aspiring academics with a Master’s degree (or Bachelor’s degree with 3+ years of work experience; diploma holders with 8+ years considered case-by-case).',
  },
  {
    id: 'e-faq-2',
    question: 'What is the duration of the programme?',
    answer:
      'The ESGCI DBA is structured for completion in 24 months, combining doctoral research coursework, the Leadership & AI Strategy concentration, and your guided thesis and viva voce defence.',
  },
  {
    id: 'e-faq-3',
    question:
      'Will I get an extension if I am unable to complete the programme within the stipulated time?',
    answer:
      'Yes, extension provisions may be granted on a case-by-case academic review basis in accordance with ESGCI doctoral policies.',
  },
  {
    id: 'e-faq-4',
    question: 'Is a DBA equivalent to a PhD?',
    answer:
      'Both a DBA and a PhD are terminal doctoral degrees at EQF/RNCP Level 8/7 executive standing. While a PhD centres on purely theoretical academic research, a DBA applies rigorous doctoral research directly to real-world leadership and enterprise strategy.',
  },
  {
    id: 'e-faq-5',
    question: 'Is a DBA higher than an MBA?',
    answer:
      'Yes. An MBA is a Master’s-level postgraduate degree, whereas a DBA (Doctorate of Business Administration) is the highest terminal degree in business and management.',
  },
  {
    id: 'e-faq-6',
    question: 'Is the DBA valid in India and recognised if I move abroad?',
    answer:
      'ESGCI, Paris is recognised by the French Ministry of Higher Education, QUALIOPI-certified, and holds ACBSP and IACBE international accreditations, providing strong global recognition across Europe, India, the US, and international markets.',
  },
  {
    id: 'e-faq-7',
    question: 'Can DBA graduates use "Dr."?',
    answer:
      'Yes, upon successfully defending your dissertation and receiving the Doctorate of Business Administration from ESGCI, Paris, graduates may use the title "Dr." in professional and academic contexts as permitted by local regulations.',
  },
  {
    id: 'e-faq-8',
    question: 'Can I pursue this DBA without an MBA?',
    answer:
      "Yes. Applicants with a Master's degree in any discipline, or a Bachelor's degree with 3+ years of work experience, are eligible to apply directly.",
  },
  {
    id: 'e-faq-9',
    question: 'What is the refund policy?',
    answer:
      'Programme fees and the INR 35,000 seat-reservation block amount are governed by HazelBridge Education and upGrad’s transparent refund and cooling-off terms shared in your formal offer letter.',
  },
  {
    id: 'e-faq-10',
    question: 'Which banks allow 0% Credit card EMI?',
    answer:
      'Zero-cost and flexible EMI options are available across major Indian credit card issuers and partner NBFCs. Our HazelBridge Education admissions advisers can share eligible bank lists and tenure breakdowns.',
  },
];
