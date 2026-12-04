import mentorErnest from '../assets/dcs-coach-ernest.jpg';
import mentorCharles from '../assets/edd-coach-charles.jpg';
import mentorWesley from '../assets/edd-coach-wesley.jpg';
import mentorToni from '../assets/dcs-coach-toni.jpg';
import mentorBrenda from '../assets/edd-coach-brenda.jpg';
import audienceVeterans from '../assets/edd-career.jpg';
import audienceMentors from '../assets/dcs-career-team.jpg';
import audienceLeaders from '../assets/dcs-research-collab.jpg';

export const GGU_SF_HERO = {
  badge: 'HAZELBRIDGE EDUCATION × UPGRAD',
  eyebrow: 'GOLDEN GATE UNIVERSITY · DOCTORATE',
  title: 'Doctor of Business Administration',
  subtitle:
    'Our innovative 27-month DBA is inspired by international standards and designed for senior professionals — accelerating careers, advancing strategic knowledge, and setting new standards in management practice.',
  meta: [
    { label: 'DURATION', value: '27 Months' },
    {
      label: 'PROGRAMME FEE',
      value: 'INR 10,65,000 (without immersion) · INR 12,15,000 (with immersion)',
    },
    { label: 'RESERVE SEAT', value: 'INR 50,000' },
    { icon: 'calendar', label: 'ADMISSION DEADLINE', value: '31 Jul 2026' },
  ],
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Download Syllabus',
};

export const GGU_SF_HIGHLIGHTS = {
  eyebrow: 'WHY THIS PROGRAMME',
  title: 'Key Highlights',
  subtitle: 'What sets this dual-school executive programme apart.',
  cards: [
    {
      id: 'ggu-sf-vc',
      icon: 'book',
      text: 'Pitch your ideas to real VCs with chequebooks',
    },
    {
      id: 'ggu-sf-book',
      icon: 'book',
      text: 'Write a dissertation, publish a book or build a business plan',
    },
    {
      id: 'ggu-sf-ugc',
      icon: 'cap',
      text: 'Teach in UGC-recognised colleges in your free time',
    },
    {
      id: 'ggu-sf-nocode',
      icon: 'modules',
      text: 'Prototype and pilot your ideas with no-code platforms',
    },
    {
      id: 'ggu-sf-ip',
      icon: 'shield',
      text: 'Protect your ideas with solid IPs in 155 countries',
    },
    {
      id: 'ggu-sf-pwc',
      icon: 'cap',
      text: 'Optional PwC Directorship & Board Advisory Certification add-on',
    },
    {
      id: 'ggu-sf-wasc',
      icon: 'ribbon',
      text: 'WASC-accredited US doctorate since 1959, ranked in the top 10% of U.S. schools',
    },
  ],
};

export const GGU_SF_ACCREDITATION = {
  eyebrow: 'GLOBAL RECOGNITION',
  title: 'Accreditation & Global Recognition',
  subtitle: 'Independently recognised by leading accreditation bodies worldwide.',
  cards: [
    {
      id: 'ggu-sf-aiu',
      badgeIcon: 'ribbon',
      title: 'Association of Indian Universities (AIU)',
      description:
        'GGU holds membership in AIU, registered under the Societies Registration Act, 1860, enabling universities to collaborate and discuss common academic matters.',
    },
    {
      id: 'ggu-sf-wasc-card',
      badgeIcon: 'ribbon',
      title: 'WASC',
      description:
        'GGU is accredited by the WASC Senior College and University Commission (WSCUC), which also accredits top universities, ensuring high educational standards.',
    },
    {
      id: 'ggu-sf-wes',
      badgeIcon: 'ribbon',
      title: 'WES Accreditation',
      description:
        'WES Accreditation is one of the most widely accepted and respected forms of recognition for a degree.',
    },
    {
      id: 'ggu-sf-aacsb',
      badgeIcon: 'ribbon',
      title: 'AACSB',
      description:
        'AACSB is renowned as one of the oldest standard-setting bodies for business education worldwide.',
    },
  ],
};

export const GGU_SF_CERTIFICATE = {
  eyebrow: 'CREDENTIAL',
  title: 'Your Dual-Institute Certificate',
  subtitle:
    'Same doctorate as on-campus, without needing to relocate. WASC-accredited since 1959, recognized by the US Department of Education, plus an optional PwC Directorship & Board Advisory Certificate.',
  certificate: {
    kicker: 'CERTIFICATE OF COMPLETION',
    programName: 'Doctor of Business Administration',
    partners: 'Golden Gate University',
    certificateImage: '/certificates/ggu-sf-dba.webp',
    certificateAlt:
      'Golden Gate University San Francisco Doctor of Business Administration sample certificate',
    singlePaper: true,
    paperVariant: 'ggu',
    watermark: 'SAMPLE',
    centerLogo: 'Golden Gate University',
    recipientPlaceholder: 'Griffin G. Gate',
    completionLine: 'the degree of',
    shortProgram: 'Doctor of Business Administration',
    jointText: 'With a concentration in Business and Data Analytics',
    sealText: 'GGU',
    signatories: [
      { name: 'President of the University', role: 'Golden Gate University' },
      { name: 'Dean of the School of Business', role: 'Ageno School of Business' },
    ],
  },
};

export const GGU_SF_AUDIENCE = {
  eyebrow: 'WHO IS THIS FOR',
  title: 'Designed For Rising & Established Leaders',
  subtitle:
    'Strategic, AI-ready, board-facing capabilities to accelerate enterprise impact.',
  cards: [
    {
      id: 'ggu-sf-unstoppable',
      photo: audienceVeterans,
      title: 'Unstoppable Leaders',
      description:
        'Those who go deeper to climb higher, and never stop creating business impact. A doctorate that equips executives with strategic depth and applied research expertise.',
    },
    {
      id: 'ggu-sf-mentors',
      photo: audienceMentors,
      title: 'Managerial Mentors',
      description:
        'Masters of their craft, eager to bring industry experience to classrooms — gaining both the expertise and doctoral credential to guide future leaders.',
    },
    {
      id: 'ggu-sf-veterans',
      photo: audienceLeaders,
      title: 'Independent Veterans',
      description:
        'Experienced professionals moving into independent & entrepreneurial roles, using the doctorate as a catalyst for advisory, consulting, and venture creation.',
    },
  ],
};

export const GGU_SF_CURRICULUM = {
  eyebrow: 'WHAT YOU WILL LEARN',
  title: 'Programme Curriculum',
  subtitle: 'Master the intersection of technology, AI, and business strategy.',
  defaultClosed: true,
  modules: [
    {
      id: 'ggu-sf-dba800',
      tag: 'DBA 800',
      title: 'Doctoral Writing and Research Methods',
      outcomes: [
        'Foundations of scholarly writing, APA academic standards, and literature synthesis',
        'Structuring research questions and conceptual doctoral arguments',
      ],
    },
    {
      id: 'ggu-sf-dba801',
      tag: 'DBA 801',
      title: 'Quantitative Research Methods',
      outcomes: [
        'Statistical modelling, hypothesis testing, and empirical data evaluation',
        'Multivariate regression and validity checks for applied business theses',
      ],
    },
    {
      id: 'ggu-sf-dba802',
      tag: 'DBA 802',
      title: 'Qualitative Research Methods',
      outcomes: [
        'Case study architecture, field interview design, and coding strategies',
        'Triangulation and qualitative rigor in organisational studies',
      ],
    },
    {
      id: 'ggu-sf-dba820',
      tag: 'DBA 820',
      title: 'Corporate Finance',
      outcomes: [
        'Capital structure strategy, valuation frameworks, and corporate governance',
        'Executive investment allocation across global business units',
      ],
    },
    {
      id: 'ggu-sf-dba821',
      tag: 'DBA 821',
      title: 'Financial Theory and Applications',
      outcomes: [
        'Asset pricing, risk management models, and financial market efficiency',
        'Translating financial theory into enterprise treasury and board decisions',
      ],
    },
    {
      id: 'ggu-sf-dba822',
      tag: 'DBA 822',
      title: 'International Finance',
      outcomes: [
        'Cross-border capital flows, FX risk mitigation, and multinational valuation',
        'Managing geopolitical and macroeconomic risk in global expansion',
      ],
    },
    {
      id: 'ggu-sf-data-asset',
      title: 'Data as an Asset',
      outcomes: [
        'Enterprise data monetization, governance architecture, and analytical maturity',
        'Treating proprietary datasets as defensible strategic moats',
      ],
    },
    {
      id: 'ggu-sf-ops-perf',
      title: 'Operational Performance Management',
      outcomes: [
        'KPI alignment, operational resilience, and continuous capability improvement',
        'Linking throughput metrics directly to margin and customer value',
      ],
    },
    {
      id: 'ggu-sf-ai-problems',
      title: 'Application of AI in Solving Business Problems',
      outcomes: [
        'Identifying high-ROI machine learning and automation workflows',
        'Deploying applied AI solutions across enterprise functions responsibly',
      ],
    },
    {
      id: 'ggu-sf-mktg-mgmt',
      title: 'Marketing Management',
      outcomes: [
        'Brand positioning, omni-channel growth strategy, and pricing architecture',
        'Measuring commercial ROI across enterprise customer segments',
      ],
    },
    {
      id: 'ggu-sf-consumer-beh',
      title: 'Consumer Behavior',
      outcomes: [
        'Behavioural economics, purchase psychology, and decision heuristics',
        'Turning qualitative customer insights into product and GTM strategy',
      ],
    },
    {
      id: 'ggu-sf-dig-mktg',
      title: 'Digital Marketing and New Media',
      outcomes: [
        'Platform ecosystems, attribution modelling, and creator-led distribution',
        'Scaling digital acquisition channels efficiently',
      ],
    },
    {
      id: 'ggu-sf-lead-theory',
      title: 'Leadership Theory, Research, and Application',
      outcomes: [
        'Comparative leadership models examined through empirical doctoral studies',
        'Applying transformational and authentic leadership frameworks at C-suite scale',
      ],
    },
    {
      id: 'ggu-sf-complex-change',
      title: 'Leadership Complex Change',
      outcomes: [
        'Leading enterprise restructurings, post-merger integrations, and digital shifts',
        'Aligning executive coalitions and overcoming organisational inertia',
      ],
    },
    {
      id: 'ggu-sf-strategic-lead',
      title: 'Strategic Leadership',
      outcomes: [
        'Long-horizon competitive strategy, boardroom alignment, and capital allocation',
        'Synthesising finance, data, marketing, and leadership into dissertation impact',
      ],
    },
  ],
};

export const GGU_SF_MENTORS = {
  eyebrow: 'MENTORS',
  title: 'Learn From the Best',
  subtitle: 'Faculty and academic leaders from IIIT-Bangalore and IIM Udaipur.',
  cards: [
    {
      id: 'geoffrey-ngene',
      photo: mentorErnest,
      name: 'Prof. Geoffrey Ngene',
      role: 'Associate Professor, Finance · 26 Years of Experience',
      institute: 'Golden Gate University',
      bio: "Associate Professor of Finance at Mercer University's Stetson School of Business and Economics, guiding quantitative finance dissertations.",
    },
    {
      id: 'tommy-moreno',
      photo: mentorCharles,
      name: 'Prof. Tommy Moreno',
      role: 'Adjunct Professor, GGU · 20+ Years of Experience',
      institute: 'Golden Gate University',
      bio: 'A seasoned talent development leader with extensive experience in Fortune 500 companies across organisational transformation.',
    },
    {
      id: 'anthony-de-leon',
      photo: mentorWesley,
      name: 'Prof. Anthony De Leon',
      role: 'Former Partner, Accenture · 18+ Years of Experience',
      institute: 'Golden Gate University',
      bio: "Senior Adjunct Professor of Marketing at Golden Gate University's Ageno School of Business advising enterprise growth strategies.",
    },
    {
      id: 'judy-lee-sf',
      photo: mentorToni,
      name: 'Dr. Judy Lee',
      role: 'Professor & Director, GGU · 35+ Years of Experience',
      institute: 'Golden Gate University',
      bio: 'Tenured professor and Department Chair of Business Innovation & Technology at Golden Gate University.',
    },
    {
      id: 'marion-moreno',
      photo: mentorBrenda,
      name: 'Prof. Marion Moreno',
      role: 'Adjunct Professor, GGU · 40 Years of Experience',
      institute: 'Golden Gate University',
      bio: 'Senior Talent Management Leader with extensive experience in executive leadership and organisational development.',
    },
    {
      id: 'anitha-manohar',
      photo: mentorToni,
      name: 'Dr. Anitha Manohar',
      role: 'Dept. Chair, Finance, GGU · 24 Years of Experience',
      institute: 'Golden Gate University',
      bio: 'Professor and Chair of the Finance and Economics Department at Golden Gate University, holding extensive empirical research credentials.',
    },
    {
      id: 'mick-mcgee',
      photo: mentorCharles,
      name: 'Dr. Mick McGee',
      role: 'Director, DBA Program · 15+ Years of Experience',
      institute: 'Golden Gate University',
      bio: 'Professor and Director of the Doctor of Business Administration (DBA) programme at Golden Gate University.',
    },
  ],
};

export const GGU_SF_ALUMNI = {
  eyebrow: 'ALUMNI VOICES',
  title: 'Hear From Our Learners',
  subtitle: 'Real professionals, real outcomes.',
  cards: [
    {
      id: 'nisha-agarwal',
      photo: mentorToni,
      name: 'Nisha Agarwal',
      role: 'Vice President',
      bio: 'Former VP - ANZ | Former Associate VP - Royal Bank of Scotland | Experienced in Credit Risk, Regulatory & Basel Implementation',
      hideShowMore: true,
    },
    {
      id: 'nunna-veerabhadra',
      photo: mentorErnest,
      name: 'Nunna Veerabhadra Rao',
      role: 'Director',
      bio: 'Former Director - Ripple Construction Products Pvt. Ltd | Former CEO - Pranav Construction Systems | Former Sales Director - Hilti India',
      hideShowMore: true,
    },
    {
      id: 'gaurav-bhatii',
      photo: mentorCharles,
      name: 'Gaurav Bhatii',
      role: 'Former GM and Head of HR',
      bio: 'CEO - Paatshala Learning Solutions | Former Sr. Director (Organisation & Talent Development) - Sabre Corporation | Former VP (L&D) - Everise',
      hideShowMore: true,
    },
    {
      id: 'runav-desai',
      photo: mentorWesley,
      name: 'Runav Desai',
      role: 'Senior Executive (Analytics)',
      bio: 'Former Sr. Executive - Naukri.com | MBA in Marketing | Experienced in Data Science & Business Analytics',
      hideShowMore: true,
    },
    {
      id: 'shruti-chugh',
      photo: mentorBrenda,
      name: 'Shruti Chugh',
      role: 'Associate Project Director',
      bio: 'Former Senior Delivery Manager - Fujitsu | Former Program Head - Coforge | Experienced in IT Delivery & Program Management',
      hideShowMore: true,
    },
    {
      id: 'suhani-jaiswal',
      photo: mentorToni,
      name: 'Suhani Jaiswal',
      role: 'Data Scientist',
      bio: 'Former Data Scientist - Accenture | Former ML Engineer - TCS',
      hideShowMore: true,
    },
    {
      id: 'kanon-clifford',
      photo: mentorErnest,
      name: 'Kanon Clifford',
      role: 'Litigation Lawyer | Ottawa, Canada',
      bio: 'A dedicated personal injury lawyer and lifelong learner.',
      hideShowMore: true,
      hideLinkedin: true,
    },
    {
      id: 'kevyn-eng',
      photo: mentorWesley,
      name: 'Kevyn Eng',
      role: 'Head of Growth & Marketing',
      bio: 'A seasoned marketing leader, constantly pushing boundaries to lead with impact.',
      hideShowMore: true,
      hideLinkedin: true,
    },
    {
      id: 'thanh-tam-dang',
      photo: mentorBrenda,
      name: 'Thanh Tam Dang',
      role: 'Senior Retail Business Manager',
      bio: "An inspiring retail leader, driving growth in Vietnam's ever-evolving market.",
      hideShowMore: true,
      hideLinkedin: true,
    },
  ],
};

export const GGU_SF_HOW_TO_APPLY = {
  eyebrow: 'GETTING STARTED',
  title: 'How to Apply',
  subtitle:
    "Bachelor's degree with 55%+ marks and 5 years' full-time work experience, or a Master's degree/PG Diploma with 55%+ marks (no work experience required).",
  steps: [
    {
      num: '1',
      tone: 'blue',
      title: 'Complete Application',
      description:
        'Fill in details of your education, work experience and submit your Statement of Purpose (SOP).',
    },
    {
      num: '2',
      tone: 'blue',
      title: 'Application Review',
      description:
        'Admission panel reviews the SOP and candidate profile to assess fitment.',
    },
    {
      num: '3',
      tone: 'blue',
      title: 'Receive the Offer Letter',
      description: 'Shortlisted candidates are sent the Offer Letter.',
    },
  ],
};

export const GGU_SF_DEEP_DIVE = {
  eyebrow: 'DEEP DIVE',
  title:
    'Why a Doctorate of Business Administration from Golden Gate University Matters in 2026',
  items: [
    {
      id: 'ggu-sf-demand',
      icon: 'trend',
      title: 'Rising demand for research-driven, AI-ready leaders',
      description:
        'With generative AI, automation, real-time analytics, and global digital ecosystems reshaping industries, organizations need leaders who can navigate complexity through research-backed insight, combine strategy with applied research, and lead transformation in dynamic environments.',
    },
    {
      id: 'ggu-sf-who',
      icon: 'users',
      title: 'Who should pursue this programme',
      description:
        'Senior leaders and executives (CEOs, COOs, CFOs, Directors, VPs); experienced professionals with 10+ years in business, finance, consulting, technology, HR, marketing, supply chain, operations or entrepreneurship; managers and strategy professionals; aspiring academics and corporate trainers; and consultants, entrepreneurs and independent practitioners.',
    },
    {
      id: 'ggu-sf-apart',
      icon: 'rocket',
      title: 'What sets this programme apart',
      description:
        'A reimagined, time-optimized 27-month pathway (versus a traditional 36-month timeline) that feeds early academic work directly into thesis development, backed by WASC accreditation and an optional PwC Directorship & Board Advisory Certification.',
    },
    {
      id: 'ggu-sf-impact',
      icon: 'briefcase',
      title: 'Career impact',
      description:
        'Graduates move into roles such as Business Unit Head (INR 40L), Strategy Director (INR 36L), Strategy Lead (INR 33L), and Senior Management Consultant (INR 28L), unlocking CXO-track and enterprise leadership opportunities.',
    },
  ],
};

export const GGU_SF_FAQS = [
  {
    id: 'ggu-sf-faq-1',
    question: 'What is the DBA program at Golden Gate University?',
    answer:
      "Golden Gate University's Doctor of Business Administration (San Francisco) is a 27-month accredited US doctoral programme built for experienced executives to master corporate finance, data/AI strategy, leadership, and applied dissertation research.",
  },
  {
    id: 'ggu-sf-faq-2',
    question: 'Why choose GGU for a DBA?',
    answer:
      'Founded in San Francisco, GGU is WASC-accredited since 1959, recognized by the US Department of Education, an AACSB standard-aligned university ranked in the top 10% of U.S. schools, and includes AIU & WES credential acceptance.',
  },
  {
    id: 'ggu-sf-faq-3',
    question: 'Who is the DBA program designed for?',
    answer:
      'CEOs, COOs, CFOs, Directors, VPs, experienced practitioners with 10+ years across business disciplines, consultants, entrepreneurs, and aspiring academics.',
  },
  {
    id: 'ggu-sf-faq-4',
    question: 'Do I need prior research experience to join the DBA program?',
    answer:
      'No prior formal academic research experience is required. Core methodology courses (`DBA 800`, `DBA 801`, `DBA 802`) train you step-by-step from research writing to thesis defence.',
  },
  {
    id: 'ggu-sf-faq-5',
    question: 'Is this DBA program recognized internationally?',
    answer:
      'Yes. Backed by WASC Senior College and University Commission (WSCUC) accreditation, WES credential evaluation recognition, AACSB membership, and AIU association, the degree carries global recognition.',
  },
  {
    id: 'ggu-sf-faq-6',
    question: 'What is the program fee for the DBA?',
    answer:
      'The tuition fee is INR 10,65,000 (without immersion) or INR 12,15,000 (with immersion), with flexible monthly financing plans.',
  },
  {
    id: 'ggu-sf-faq-7',
    question: 'How much do I pay to block my seat?',
    answer:
      'The seat-reservation block amount is INR 50,000, adjusted against your total tuition.',
  },
  {
    id: 'ggu-sf-faq-8',
    question: 'What is the eligibility for the GGU DBA course?',
    answer:
      "A Bachelor's degree with 55%+ marks and 5 years' full-time work experience, or a Master's degree / PG Diploma with 55%+ marks (no work experience required).",
  },
  {
    id: 'ggu-sf-faq-9',
    question:
      'Will I get an extension if I am unable to complete the program within the stipulated time?',
    answer:
      'Structured extension requests may be reviewed and approved by the GGU doctoral committee under standard university extension policies.',
  },
  {
    id: 'ggu-sf-faq-10',
    question: 'What is the refund policy for this programme?',
    answer:
      'All fee deposits and refunds follow GGU and upGrad’s transparent refund and cooling-off terms detailed in your official offer letter.',
  },
  {
    id: 'ggu-sf-faq-11',
    question:
      'What career opportunities are available after completing a DBA from GGU?',
    answer:
      'Graduates step into leadership roles such as Business Unit Head, Strategy Director, Strategy Lead, Senior Management Consultant, C-suite executive, Board Advisor, and academic faculty.',
  },
];
