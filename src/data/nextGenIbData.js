export const IB_DEFAULT_TITLE =
  'HazelBridge EDUCATION — Executive Doctoral & AI Learning Platform';

export const IB_SEO_TITLES = {
  'investment-banking': 'Investment Banking Course with AI | HazelBridge',
  'ib-program': 'NextGen Investment Banking Program | HazelBridge',
  'ib-curriculum': 'IB Curriculum: Valuation, Python & AI | HazelBridge',
  'ib-careers': 'Investment Banking Careers & Internship | HazelBridge',
  'ib-admissions': 'Admissions, Fees & FAQs — Investment Banking | HazelBridge',
};

export const IB_SUBNAV_LINKS = [
  { label: 'Overview', page: 'investment-banking', href: '/programs/investment-banking' },
  { label: 'Program', page: 'ib-program', href: '/investment-banking/program' },
  { label: 'Curriculum', page: 'ib-curriculum', href: '/investment-banking/curriculum' },
  { label: 'Internship & Careers', page: 'ib-careers', href: '/investment-banking/careers' },
  { label: 'Admissions, Fees & FAQs', page: 'ib-admissions', href: '/investment-banking/admissions' },
];

export const IB_HOME_DATA = {
  hero: {
    eyebrow: 'NEXTGEN INVESTMENT BANKING',
    title: 'Learn the deal. Command the AI. Walk in ready.',
    subtitle:
      'NextGen Investment Banking by HazelBridge: valuation, AI and global compliance in one career-focused program.',
    chips: [
      '9-month program',
      '3-month UBS internship track',
      '4 portfolio projects',
      'Weekend batches',
    ],
    primaryLabel: 'Explore the Program',
    secondaryLabel: 'Get the Brochure',
    thirdLabel: 'Free Career Consultation',
  },
  enquiryForm: {
    eyebrow: 'CALLBACK & BROCHURE',
    title: 'Plan your next step',
    subtitle:
      'Share your details to receive the program brochure, track guidance and weekend batch information.',
    fields: {
      nameLabel: 'Name',
      namePlaceholder: 'Enter your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'Phone',
      phonePlaceholder: '+91 98XXX XXXXX',
      trackLabel: 'Preferred track',
      tracks: [
        'Front Office',
        'Middle Office',
        'Operations',
        'Not sure yet — guide me',
      ],
      consentLabel: 'Consent to be contacted by call or WhatsApp',
    },
    submitLabel: 'Request a Callback',
    successMessage:
      'Thank you! Your callback request has been received. A HazelBridge advisor will reach out via call or WhatsApp shortly.',
  },
  tracksBanner: {
    eyebrow: 'CAREER TRACKS',
    title: 'Front Office. Middle Office. Operations.',
    lead: 'The opportunity is endless.',
    tagline: 'Know your interest. Hustle for it. Earn.',
    ctaLabel: 'Find My Track',
    cards: [
      {
        id: 'front-office',
        name: 'Front Office',
        focus: 'Advisory, Valuation & Capital Markets',
        description:
          'Build financial models, run DCF and LBO valuations, prepare M&A pitchbooks and analyse equity and debt deals.',
        roles: [
          'Investment banking analyst',
          'Equity research associate',
          'Valuation and modelling analyst',
          'M&A advisory associate',
        ],
      },
      {
        id: 'middle-office',
        name: 'Middle Office',
        focus: 'Risk, Compliance & AI-RegTech',
        description:
          'Apply KYC, AML, Basel III and RegTech workflows to monitor credit risk, earnings sentiment and financial crime flags.',
        roles: [
          'Risk analyst',
          'AI-RegTech analyst',
          'AML compliance associate',
        ],
      },
      {
        id: 'operations',
        name: 'Operations',
        focus: 'Trade Lifecycle & Process Automation',
        description:
          'Manage trade execution to T+1 settlement, corporate actions, data controls and Power Automate reporting workflows.',
        roles: [
          'Trade lifecycle specialist',
          'IB operations associate',
          'Process automation specialist',
        ],
      },
    ],
  },
  advantages: {
    eyebrow: 'THE HAZELBRIDGE ADVANTAGE',
    title: 'Built for Modern Banking Desks',
    subtitle:
      'Every part of the 9-month journey connects foundational finance, AI deal workflows and verified proof of work.',
    cards: [
      {
        id: 'ubs-track',
        icon: 'briefcase',
        title: 'UBS internship track',
        description: 'Three months closer to the desk',
      },
      {
        id: 'ai-stage',
        icon: 'bot',
        title: 'AI at every stage',
        description: 'Model, research and check deals the new way',
      },
      {
        id: 'proof-of-work',
        icon: 'folder',
        title: 'Proof of work',
        description: 'Show what you built, not only what you studied',
      },
      {
        id: 'global-standards',
        icon: 'globe',
        title: 'Global standards',
        description: 'Indian rules and international frameworks',
      },
      {
        id: 'weekend-batches',
        icon: 'calendar',
        title: 'Weekend batches',
        description: 'Learn without pausing college or work',
      },
      {
        id: 'career-support',
        icon: 'rocket',
        title: 'Career support',
        description: 'Lifetime access to the placement portal',
      },
    ],
  },
  skills: {
    eyebrow: 'WHAT YOU WILL LEARN',
    title: 'Core Finance, Data & AI Capabilities',
    subtitle:
      'Master technical valuation, deal execution, global compliance and modern AI tools in one integrated syllabus.',
    cards: [
      {
        id: 'excel-modelling',
        icon: 'chart',
        title: 'Excel and financial modelling',
        description: 'Build models that hold up to questions',
      },
      {
        id: 'valuation',
        icon: 'trend',
        title: 'Valuation',
        description: 'Know what a business is worth and why',
      },
      {
        id: 'ma-ecm-dcm',
        icon: 'building',
        title: 'M&A, ECM and DCM',
        description: 'Follow a deal from idea to close',
      },
      {
        id: 'risk-compliance',
        icon: 'shield',
        title: 'Risk and compliance',
        description: 'KYC, AML, Basel III and RegTech',
      },
      {
        id: 'python-sql-bi',
        icon: 'cpu',
        title: 'Python, SQL and Power BI',
        description: 'Turn market data into insight',
      },
      {
        id: 'ai-deal-work',
        icon: 'brain',
        title: 'AI for deal work',
        description: 'Faster research and sharper due diligence',
      },
    ],
  },
  projects: {
    eyebrow: 'REAL-WORLD PROJECTS',
    title: 'Four Portfolio Deliverables Employers Can Review',
    subtitle:
      'Graduate with tangible work across financial reporting, cross-border M&A, AI due diligence and RegTech analytics.',
    ctaLabel: 'Discuss the Program',
    cards: [
      {
        id: 'proj-health',
        num: '01',
        title: 'Financial health and earnings quality',
        description: 'Put an Indian company beside a global rival using structured statement analysis and earnings quality checks.',
        tags: ['Excel', 'IFRS and Ind AS'],
      },
      {
        id: 'proj-pitch',
        num: '02',
        title: 'Cross-border acquisition pitch',
        description: 'Value the target company with live models and pitch the transaction in a 15-slide investment banking deck.',
        tags: ['DCF', 'M&A', 'Pitchbook'],
      },
      {
        id: 'proj-diligence',
        num: '03',
        title: 'AI due diligence memo',
        description: 'Turn long filings and data-room disclosures into a clear, decision-ready two-page memo flagging key risks.',
        tags: ['Data room', 'Red flags'],
      },
      {
        id: 'proj-regtech',
        num: '04',
        title: 'Sentiment and RegTech dashboard',
        description: 'Bring company financials, management earnings-call tone and compliance risk flags together in one dashboard.',
        tags: ['Python', 'SQL', 'Power BI'],
      },
    ],
  },
  closingCta: {
    eyebrow: 'YOUR NEXT MOVE',
    title: 'Your move. Pick your interest, put in the work and start building your finance career.',
    subtitle:
      'Speak with a HazelBridge advisor to explore Front Office, Middle Office and Operations pathways and reserve your weekend batch seat.',
    primaryLabel: 'Talk to a Career Advisor',
    primaryTarget: { page: 'contact', hash: '#consultation-form' },
    secondaryLabel: 'Explore Curriculum',
    secondaryTarget: { page: 'ib-curriculum' },
  },
};

export const IB_PROGRAM_DATA = {
  hero: {
    eyebrow: 'NEXTGEN INVESTMENT BANKING · PROGRAM OVERVIEW',
    title: 'A 9-Month Journey From Foundations to Industry Desk',
    subtitle:
      'Combine 6 months of live, weekend-friendly immersive learning with a 3-month UBS industry internship track and graduate with a verified hiring portfolio.',
    chips: [
      '6 months live learning + 3 months internship track',
      'Front Office · Middle Office · Operations',
      'Global Standards + Indian Frameworks',
    ],
    primaryLabel: 'View Full Curriculum',
    primaryTarget: 'ib-curriculum',
    secondaryLabel: 'Admissions & Fees',
    secondaryTarget: 'ib-admissions',
  },
  brief: {
    eyebrow: 'YOUR PROGRAM IN BRIEF',
    title: 'Key Facts at a Glance',
    subtitle:
      'Everything you need to know about duration, eligibility, career destinations and what you take away.',
    rows: [
      {
        question: 'How long is it?',
        answer:
          '9 months: 6 of live, immersive learning and 3 in an industry internship track',
      },
      {
        question: 'Who is it for?',
        answer:
          'Commerce and management students, MBA, CA and CFA aspirants, and finance or operations professionals ready to move up',
      },
      {
        question: 'Where can it lead?',
        answer:
          'Indian GCCs, domestic investment banks and global banking desks serving EMEA, APAC and the UK',
      },
      {
        question: 'Which paths are open?',
        answer:
          'Front Office, Middle Office and Operations. The opportunity is endless',
      },
      {
        question: 'What will you take away?',
        answer: 'A verified hiring portfolio built from your own work',
      },
    ],
  },
  comparison: {
    eyebrow: 'WHAT SETS HAZELBRIDGE APART',
    title: 'How NextGen Investment Banking Compares',
    subtitle:
      'See how a structured 9-month program with embedded AI workflows and an industry internship track compares with short standalone courses.',
    columns: {
      matter: 'What matters to you',
      shortCourse: 'What you may find in a short course',
      hazelBridge: 'What HazelBridge gives you',
    },
    rows: [
      {
        matter: 'Time to build real skill',
        shortCourse: 'A few months of training',
        hazelBridge: 'A 9-month journey from foundations to internship',
      },
      {
        matter: 'Using AI at work',
        shortCourse: 'A separate AI module',
        hazelBridge: 'AI woven through modelling, research, diligence and risk',
      },
      {
        matter: 'Practical experience',
        shortCourse: 'Classroom assignments',
        hazelBridge: 'A 3-month UBS industry internship track',
      },
      {
        matter: 'Interview evidence',
        shortCourse: 'A course certificate',
        hazelBridge: 'A portfolio an employer can open and question',
      },
      {
        matter: 'Career direction',
        shortCourse: 'One syllabus for everyone',
        hazelBridge: 'Front Office, Middle Office and Operations',
      },
      {
        matter: 'Global readiness',
        shortCourse: 'Mainly domestic rules',
        hazelBridge: 'Prepare you as per Global Standards',
      },
      {
        matter: 'Fitting study around life',
        shortCourse: 'Schedules that vary',
        hazelBridge: 'Weekend batches for students and professionals',
      },
    ],
  },
  closingCta: {
    eyebrow: 'NEXT STEP',
    title: 'Ready to Explore the 6-Month Syllabus & Case Studies?',
    subtitle:
      'See the month-by-month breakdown covering financial statements, valuation, M&A, Python, Power BI and AI due diligence.',
    primaryLabel: 'Explore Curriculum',
    primaryTarget: { page: 'ib-curriculum' },
    secondaryLabel: 'Book Career Consultation',
    secondaryTarget: { page: 'contact', hash: '#consultation-form' },
  },
};

export const IB_CURRICULUM_DATA = {
  hero: {
    eyebrow: 'CURRICULUM · MONTHS 1–6',
    title: 'Start with the numbers. Finish deal-ready.',
    subtitle:
      'Progress step by step from three-statement accounting and bank workflows to live valuation pitchbooks, Python/Power BI dashboards and AI-powered due diligence.',
    chips: [
      '3 Structured Phases (Months 1–6)',
      '4 Portfolio Projects',
      '6 Real Business Case Studies',
      'Finance & AI Toolkit',
    ],
    primaryLabel: 'Explore Internship & Careers',
    primaryTarget: 'ib-careers',
    secondaryLabel: 'Admissions & Fees',
    secondaryTarget: 'ib-admissions',
  },
  roadmap: {
    eyebrow: '6-MONTH SYLLABUS',
    title: 'Month-by-Month Learning Roadmap',
    subtitle:
      'Each two-month stage ends with a concrete deliverable built for your verified hiring portfolio.',
    phases: [
      {
        id: 'months-1-2',
        period: 'Months 1–2',
        title: 'Build your foundation',
        bullets: [
          {
            lead: 'Read a business',
            text: 'connect the three financial statements, assess earnings quality and compare IFRS with Ind AS.',
          },
          {
            lead: 'Understand the bank',
            text: 'follow deals from fundraising to M&A, and trades from execution to settlement.',
          },
          {
            lead: 'Work faster',
            text: 'use Excel, Copilot, Power Query and Power Automate on finance tasks.',
          },
        ],
        outcomeLabel: 'You produce',
        outcome: 'a financial health report on a listed multinational.',
      },
      {
        id: 'months-3-4',
        period: 'Months 3–4',
        title: 'Value companies and pitch deals',
        bullets: [
          {
            lead: 'Put a price on it',
            text: 'DCF, comparable companies, past transactions, LBO and merger analysis.',
          },
          {
            lead: 'Tell the deal story',
            text: 'prepare teasers, information memorandums, board notes and research reports.',
          },
          {
            lead: 'Research with AI',
            text: 'question filings, test models and search data rooms for red flags.',
          },
        ],
        outcomeLabel: 'You produce',
        outcome: 'an M&A pitchbook backed by a live valuation model.',
      },
      {
        id: 'months-5-6',
        period: 'Months 5–6',
        title: 'Add data skills and prepare to be hired',
        bullets: [
          {
            lead: 'Code for finance',
            text: 'use Python, SQL and Power BI to turn market data into dashboards.',
          },
          {
            lead: 'Spot risk early',
            text: 'study earnings call sentiment, credit scoring and money-laundering alerts.',
          },
        ],
        outcomeLabel: 'You produce',
        outcome: 'a dashboard that tracks what company managements are saying.',
      },
    ],
  },
  projects: {
    eyebrow: 'PORTFOLIO PROOF OF WORK',
    title: '4 projects that show what you can do',
    subtitle:
      'Build real deliverables that hiring managers can open, inspect and question during interviews.',
    cards: [
      {
        id: 'c-proj-1',
        num: '01',
        title: 'Financial health and earnings quality',
        description: 'put an Indian company beside a global rival.',
        tags: ['Excel', 'IFRS and Ind AS'],
      },
      {
        id: 'c-proj-2',
        num: '02',
        title: 'Cross-border acquisition',
        description: 'value the target and pitch the deal in 15 slides.',
        tags: ['DCF', 'M&A', 'Pitchbook'],
      },
      {
        id: 'c-proj-3',
        num: '03',
        title: 'AI due diligence',
        description: 'turn long filings into a clear two-page decision memo.',
        tags: ['Data room', 'Red flags'],
      },
      {
        id: 'c-proj-4',
        num: '04',
        title: 'Sentiment and RegTech dashboard',
        description: 'bring financials, management tone and risk flags together.',
        tags: ['Python', 'SQL', 'Power BI'],
      },
    ],
  },
  caseStudies: {
    eyebrow: 'APPLIED CASE STUDIES',
    title: '6 case studies from real business events',
    subtitle:
      'Examine landmark mergers, buyouts, listings, corporate governance failures, market settlement and AML controls.',
    cards: [
      {
        id: 'cs-1',
        num: '01',
        title: 'Big mergers',
        description: 'HDFC with HDFC Bank, and Microsoft with Activision Blizzard',
      },
      {
        id: 'cs-2',
        num: '02',
        title: 'Debt and buyouts',
        description: 'Tata Steel with Corus, or Dell going private',
      },
      {
        id: 'cs-3',
        num: '03',
        title: 'Going public',
        description: 'Zomato or Hyundai India beside a global listing',
      },
      {
        id: 'cs-4',
        num: '04',
        title: 'Warning signs',
        description: "lessons from Byju's or Wirecard",
      },
      {
        id: 'cs-5',
        num: '05',
        title: 'Settlement under pressure',
        description: 'T+1 and corporate actions',
      },
      {
        id: 'cs-6',
        num: '06',
        title: 'Financial crime controls',
        description: 'AML lessons from global banks such as HSBC and TD Bank',
      },
    ],
  },
  toolkit: {
    eyebrow: 'YOUR FINANCE AND AI TOOLKIT',
    title: 'Tools You Practise With & Platforms You Gain Exposure To',
    subtitle:
      'Learn the spreadsheets, BI stacks and AI research assistants transforming modern investment banking workflows.',
    practiseTitle: 'You practise with',
    practiseTools: [
      'Excel',
      'PowerPoint',
      'Power BI with Copilot',
      'Power Query',
      'Power Automate',
      'ChatGPT Enterprise',
      'Claude in Excel',
      'Python',
      'SQL',
      'FinChat',
    ],
    exposureTitle: 'You get exposure to',
    exposureTools: [
      'Bloomberg Terminal',
      'AlphaSense',
      'Hebbia',
      'V7 Go',
      'Shortcut',
    ],
  },
  closingCta: {
    eyebrow: 'MONTHS 7–9 & BEYOND',
    title: 'See How Your Learning Connects to the UBS Internship Track',
    subtitle:
      'Explore Months 7–9 across Mumbai, Pune and Hyderabad, target banking roles and lifetime placement support.',
    primaryLabel: 'Explore Internship & Careers',
    primaryTarget: { page: 'ib-careers' },
    secondaryLabel: 'Talk to an Advisor',
    secondaryTarget: { page: 'contact', hash: '#consultation-form' },
  },
};

export const IB_CAREERS_DATA = {
  hero: {
    eyebrow: 'INTERNSHIP & CAREERS · MONTHS 7–9',
    title: 'Step Onto the Desk. Build Towards Global Finance Roles.',
    subtitle:
      'Connect 6 months of deal modelling, AI workflows and compliance training to a 3-month UBS industry internship track and lifetime placement support.',
    chips: [
      'UBS centres: Mumbai, Pune & Hyderabad',
      'Front Office · Middle Office · Operations',
      'Global Banks, Big 4 & Specialists',
    ],
    primaryLabel: 'Check Admissions & Fees',
    primaryTarget: 'ib-admissions',
    secondaryLabel: 'Book Career Consultation',
    secondaryTarget: 'contact',
  },
  ubsInternship: {
    eyebrow: 'INTERNSHIP TRACK · MONTHS 7–9',
    title: 'Months 7–9: Step onto the desk with UBS',
    subtitle:
      'Your internship track connects what you learned to daily banking work, across UBS centres in Mumbai, Pune and Hyderabad and their global operations teams.',
    locations: ['Mumbai', 'Pune', 'Hyderabad', 'Global Operations Teams'],
    pillars: [
      {
        id: 'live-work',
        icon: 'briefcase',
        title: 'Support live work',
        description:
          'Help with pitch materials, valuation updates and transaction records.',
      },
      {
        id: 'improve-work',
        icon: 'gear',
        title: 'Improve how work gets done',
        description:
          'Assist with reporting adjustments, data controls and automation.',
      },
      {
        id: 'mentors',
        icon: 'users',
        title: 'Learn from mentors',
        description:
          'Get one-to-one guidance and see the routes to graduate and analyst roles.',
      },
    ],
    eligibilityTitle: 'Eligibility',
    eligibilityText:
      "To join the internship or be placed, you must pass every earlier stage of the program, meet UBS's own hiring requirements and clear its standard Aon assessment.",
  },
  careerPaths: {
    eyebrow: 'WHERE YOUR SKILLS CAN TAKE YOU',
    title: 'The opportunity is endless.',
    tagline: 'Know your interest. Hustle for it. Earn.',
    tracks: [
      {
        id: 'roles-front',
        badge: 'Front Office',
        description: 'Deal execution, research, valuation and corporate advisory roles.',
        roles: [
          'Investment banking analyst',
          'Equity research associate',
          'Valuation and modelling analyst',
          'M&A advisory associate',
        ],
      },
      {
        id: 'roles-middle',
        badge: 'Middle Office',
        description: 'Risk intelligence, regulatory technology and financial crime roles.',
        roles: [
          'Risk analyst',
          'AI-RegTech analyst',
          'AML compliance associate',
        ],
      },
      {
        id: 'roles-ops',
        badge: 'Operations',
        description: 'Trade lifecycle management, banking operations and workflow automation.',
        roles: [
          'Trade lifecycle specialist',
          'IB operations associate',
          'Process automation specialist',
        ],
      },
    ],
  },
  employers: {
    eyebrow: 'EMPLOYERS TO AIM FOR',
    title: 'Target Global Banks, Big 4 Firms & Specialist Desks',
    subtitle:
      'Prepare for opportunities across international investment banks, global capability centres (GCCs), Big 4 advisory teams and specialist valuation firms.',
    groups: [
      {
        id: 'global-banks',
        title: 'Global banks',
        companies: [
          'UBS',
          'JPMorgan Chase',
          'Goldman Sachs',
          'Morgan Stanley',
          'Barclays',
          'Citi',
          'Deutsche Bank',
          'HSBC',
          'BNP Paribas',
        ],
      },
      {
        id: 'big-4',
        title: 'Big 4',
        companies: ['EY', 'Deloitte', 'PwC', 'KPMG'],
      },
      {
        id: 'specialists',
        title: 'Specialists',
        companies: [
          'Indian mid-market banks',
          'Global finance centres',
          'Valuation boutiques',
        ],
      },
    ],
  },
  careerSupport: {
    eyebrow: 'CAREER SUPPORT',
    title: 'With you from first mock test to final interview',
    description:
      'Sharpen your resume, rehearse technical and HR rounds, access employer interview opportunities and keep your placement portal access for life.',
    highlights: [
      'Resume & hiring portfolio sharpening',
      'Technical valuation & HR mock interviews',
      'Employer interview opportunities',
      'Lifetime access to the placement portal',
    ],
  },
  closingCta: {
    eyebrow: 'ADMISSIONS & ENROLMENT',
    title: 'Ready to Apply or Check Your Track Eligibility?',
    subtitle:
      'Review the 4-step admission route, ₹1,50,000 program fee and answers to common student questions.',
    primaryLabel: 'View Admissions & Fees',
    primaryTarget: { page: 'ib-admissions' },
    secondaryLabel: 'Book Free Consultation',
    secondaryTarget: { page: 'contact', hash: '#consultation-form' },
  },
};

export const IB_ADMISSIONS_DATA = {
  hero: {
    eyebrow: 'ADMISSIONS, FEES & FAQS',
    title: 'Your Route Into NextGen Investment Banking',
    subtitle:
      'A clear four-step admissions process designed for students, finance aspirants and working professionals joining weekend batches.',
    chips: [
      'Program Fee: ₹1,50,000',
      '9-Month Program',
      'Weekend Batches',
    ],
    primaryLabel: 'Apply / Request Callback',
    primaryTarget: 'contact',
    secondaryLabel: 'Review Curriculum',
    secondaryTarget: 'ib-curriculum',
  },
  routeSteps: {
    eyebrow: 'YOUR ROUTE IN',
    title: 'Four Steps From Enquiry to Weekend Batch',
    subtitle:
      'Connect with our academic counselling team to check your eligibility and match your goals to the right track.',
    steps: [
      {
        step: 1,
        title: 'Enquire Online',
        description: 'Tell us about yourself through the enquiry form.',
      },
      {
        step: 2,
        title: 'Counsellor Discussion',
        description: 'Meet a counsellor and find the track that interests you.',
      },
      {
        step: 3,
        title: 'Eligibility & Batch Selection',
        description: 'Check your eligibility and choose a weekend batch.',
      },
      {
        step: 4,
        title: 'Reserve & Begin',
        description: 'Reserve your seat and start learning.',
      },
    ],
  },
  investment: {
    eyebrow: 'YOUR INVESTMENT',
    title: 'Program Fee',
    amount: '₹1,50,000',
    period: 'for the 9-month program',
    description:
      'Includes 6 months of live weekend classes, 4 verified portfolio projects, 6 real-world case studies, AI & finance toolkit training, 3-month UBS internship track eligibility and lifetime placement portal access.',
    highlights: [
      '6 months live weekend classes + 3-month internship track',
      '4 verified hiring portfolio projects & 6 case studies',
      'Mock technical/HR interviews & lifetime placement portal access',
      'Speak with our team for upcoming batch dates & payment options',
    ],
    primaryLabel: 'Reserve Your Seat / Enquire',
    secondaryLabel: 'Chat on WhatsApp',
  },
  faqsMeta: {
    eyebrow: 'QUESTIONS STUDENTS ASK',
    title: 'Frequently Asked Questions',
    subtitle:
      'Clear answers about eligibility, coding background, weekend schedules, internship requirements and placement support.',
  },
  faqs: [
    {
      id: 'ib-faq-college',
      question: "I'm still in college. Can I apply?",
      answer:
        'Commerce and management students are welcome to talk to us about eligibility.',
    },
    {
      id: 'ib-faq-coding',
      question: "I've never coded. Is that a problem?",
      answer:
        'Python and SQL are taught with finance examples in Months 5–6.',
    },
    {
      id: 'ib-faq-job',
      question: 'I have a job. Can I manage this?',
      answer: 'The taught classes run in weekend batches.',
    },
    {
      id: 'ib-faq-track',
      question: 'Which track is right for me?',
      answer:
        'Front Office, Middle Office or Operations: the opportunity is endless. Know your interest, hustle for it and earn.',
    },
    {
      id: 'ib-faq-internship',
      question: 'Does everyone get the internship?',
      answer:
        "Entry depends on passing the program stages, meeting UBS's hiring requirements and clearing the Aon assessment.",
    },
    {
      id: 'ib-faq-job-guarantee',
      question: 'Is a job guaranteed?',
      answer:
        'We back your search with dedicated placement support. Employers make the final hiring decision.',
    },
  ],
  closingCta: {
    eyebrow: 'READY TO START?',
    title: 'Speak With a HazelBridge Advisor About Your Track & Next Batch',
    subtitle:
      'Have questions about eligibility, the UBS internship assessment or weekend class timings? Our team is here to help.',
    primaryLabel: 'Book Your Eligibility Review',
    primaryTarget: { page: 'contact', hash: '#consultation-form' },
    secondaryLabel: 'Explore Program Overview',
    secondaryTarget: { page: 'ib-program' },
  },
};
