import leaderErnest from '../assets/dcs-coach-ernest.jpg';
import leaderToni from '../assets/dcs-coach-toni.jpg';
import leaderBrenda from '../assets/edd-coach-brenda.jpg';
import leaderCharles from '../assets/edd-coach-charles.jpg';
import leaderWesley from '../assets/edd-coach-wesley.jpg';

export const IIITB_IIMU_CTO_DATA = {
  hero: {
    badge: 'HAZELBRIDGE EDUCATION × UPGRAD',
    eyebrow: 'IIIT-BANGALORE & IIM UDAIPUR · DEEP TECH + BUSINESS LEADERSHIP',
    title: 'Chief Technology Officer & AI Leadership Programme',
    subtitle:
      "India's only dual-school CTO programme combining deep-tech mastery, production AI, P&L ownership and boardroom leadership. Transform from engineering leader into an AI-first CTO.",
    meta: [
      { label: 'DURATION', value: '6 Months · Hybrid' },
      { label: 'PROGRAMME FEE', value: 'INR 3,65,000' },
      { label: 'RESERVE SEAT', value: '₹50,000' },
      { label: 'ADMISSION DEADLINE', value: '31 July 2026', icon: 'calendar' },
    ],
    primaryLabel: 'Apply Now',
    secondaryLabel: 'Download Syllabus',
  },
  highlights: {
    eyebrow: 'WHY THIS PROGRAMME',
    title: 'Key Highlights',
    subtitle: 'What sets this dual-school executive programme apart.',
    cards: [
      {
        id: 'hl-live',
        icon: 'live',
        text: 'Live sessions by faculty & practising CTOs',
      },
      {
        id: 'hl-alumni',
        icon: 'cap',
        text: 'Double executive alumni status: IIIT-B + IIM Udaipur',
      },
      {
        id: 'hl-campus',
        icon: 'campus',
        text: 'AI Success Planning workshop at IIIT-B campus',
      },
      {
        id: 'hl-dossier',
        icon: 'trophy',
        text: 'Strategic CTO Dossier — the only such programme in India',
      },
      {
        id: 'hl-modules',
        icon: 'modules',
        text: '8 modules across Tech + AI + Strategy + Leadership',
      },
      {
        id: 'hl-network',
        icon: 'users',
        text: 'Peer cohort networking & leadership strength assessments',
      },
    ],
  },
  audience: {
    eyebrow: 'WHO IS THIS FOR',
    title: 'Designed For Rising & Established Leaders',
    subtitle:
      'Strategic, AI-ready, board-facing capabilities to accelerate enterprise impact.',
    cards: [
      {
        id: 'vp-engineering',
        photo: leaderErnest,
        title: 'Technology Director / VP Engineering',
        description:
          'You lead strong teams and want to shape strategy — seeking P&L clarity, clear communication, and broader leadership.',
      },
      {
        id: 'senior-em',
        photo: leaderToni,
        title: 'Principal / Senior Engineering Manager',
        description:
          'You aim for VP or CTO roles and seek executive presence, deeper technical insight, and sharper decision-making.',
      },
      {
        id: 'first-time-cto',
        photo: leaderCharles,
        title: 'Early-Stage or First-Time CTO',
        description:
          'You hold the title and want stronger strategic impact — defining vision, guiding product direction, communicating decisions.',
      },
      {
        id: 'tech-entrepreneur',
        photo: leaderBrenda,
        title: 'Tech Entrepreneur / Founder',
        description:
          'You are building an AI-first company and want clarity on architecture, AI priorities, and how to scale.',
      },
    ],
  },
  learningPath: {
    eyebrow: 'LEARNING PATH',
    title: '4 Steps to Becoming an AI-First CTO',
    subtitle: 'From deep-tech mastery to boardroom-ready leadership.',
    steps: [
      {
        num: '1',
        title: 'Tech & AI Leadership — IIIT-Bangalore',
        description:
          'Cloud-native systems, cyber resilience, data foundations for GenAI/RAG, MLOps/LLMOps & Agentic AI.',
      },
      {
        num: '2',
        title: 'AI & Strategy Workshop at IIIT-B',
        description:
          '2-Day AI Success Planning workshop, CTO-level problem framing, enterprise AI governance frameworks.',
      },
      {
        num: '3',
        title: 'Business, Strategy & P&L Leadership — IIM Udaipur',
        description:
          'AI-led strategy roadmap, P&L ownership, boardroom communication, building AI-ready tech orgs.',
      },
      {
        num: '4',
        title: 'Capstone — Board-Ready CTO Dossier',
        description:
          'Full boardroom deck synthesising tech strategy, AI roadmap, investment logic and risk governance.',
      },
    ],
  },
  curriculum: {
    title: 'Programme Curriculum',
    subtitle: 'Master the intersection of technology, AI, and business strategy.',
    modules: [
      {
        id: 'c1',
        tag: 'C1 · IIIT-B',
        duration: '3 Weeks',
        title: 'Foundations of AI and Gen AI Landscape',
        outcomes: [
          'Design data strategies that create competitive moats',
          'Assess enterprise AI readiness using maturity models',
          'Architect responsible, scalable AI systems from classical ML to GenAI and agentic workflows',
        ],
        deliverable: 'Deliverable · Platform Architecture Blueprint',
      },
      {
        id: 'c2',
        tag: 'C2 · IIIT-B',
        duration: '3 Weeks',
        title: 'Scaling AI: MLOps, LLMOps, RAG Systems & Agentic AI',
        outcomes: [
          'Build production-grade RAG pipelines and enterprise vector architectures',
          'Operationalise LLMOps evaluation, guardrails, latency, and cost controls',
          'Deploy multi-step agentic AI workflows with human-in-the-loop governance',
        ],
        deliverable: 'Deliverable · Enterprise AI Production Playbook',
      },
      {
        id: 'c3',
        tag: 'C3 · IIIT-B',
        duration: '3 Weeks',
        title: 'Next-Gen Platform Engineering: Cloud, APIs & Distributed Systems',
        outcomes: [
          'Modernise core legacy platforms into modular, API-first cloud architectures',
          'Evaluate multi-cloud resilience, FinOps governance, and platform developer velocity',
          'Align platform capacity planning with AI workload scale',
        ],
        deliverable: 'Deliverable · Cloud & Platform Modernisation Plan',
      },
      {
        id: 'c4',
        tag: 'C4 · IIIT-B',
        duration: '3 Weeks',
        title: 'Cyber Resilience: Risk, Compliance & Trust Engineering',
        outcomes: [
          'Architect zero-trust enterprise security across AI models, data lakes, and APIs',
          'Navigate regulatory AI compliance, privacy laws, and third-party vendor risk',
          'Lead incident preparedness and board-level cyber risk reporting',
        ],
        deliverable: 'Deliverable · Enterprise AI Security & Risk Charter',
      },
      {
        id: 'c5',
        tag: 'C5 · IIMU',
        duration: '3 Weeks',
        title: 'Strategic Value Mapping: AI & Platform Ideas into Business Outcomes',
        outcomes: [
          'Translate AI initiatives into measurable P&L revenue, margin, and productivity gains',
          'Prioritise enterprise technology investments using portfolio ROI models',
          'Align product engineering roadmaps directly with CEO and CFO growth targets',
        ],
        deliverable: 'Deliverable · AI Business Case & Investment Model',
      },
      {
        id: 'c6',
        tag: 'C6 · IIMU',
        duration: '3 Weeks',
        title: 'Financial Leadership: Tech ROI, P&L Ownership & Value Creation',
        outcomes: [
          'Master CFO-ready technology budgeting, CapEx vs OpEx, and value realisation metrics',
          'Evaluate AI build-vs-buy economics, cloud unit costs, and portfolio ROI',
          'Link technology architecture directly to EBITDA and enterprise valuation drivers',
        ],
        deliverable: 'Deliverable · Tech P&L & ROI Business Case',
      },
      {
        id: 'c7',
        tag: 'C7 · IIMU',
        duration: '3 Weeks',
        title:
          'CTO Executive Presence: Storytelling, Influence & Decision Leadership',
        outcomes: [
          'Communicate technology risk and AI transformation bets compellingly to the Board',
          'Build C-suite coalition alignment across CEO, CFO, CHRO, and business units',
          'Navigate high-stakes executive negotiations and strategic trade-offs',
        ],
        deliverable: 'Deliverable · Boardroom Narrative & Executive Pitch',
      },
      {
        id: 'c8',
        tag: 'C8 · IIMU',
        duration: '3 Weeks',
        title:
          'Building AI-Ready Tech Organizations & High-Performance Teams',
        outcomes: [
          'Structure high-velocity engineering teams, pods, and AI Centre-of-Excellence hubs',
          'Lead culture transformation, talent upskilling, and cross-functional executive influence',
          'Manage organisational change during enterprise-wide AI automation waves',
        ],
        deliverable: 'Deliverable · Tech Org Design & Talent Strategy',
      },
      {
        id: 'immersion',
        title: 'Immersion & Integrated Capstone: CTO & AI Strategic Dossier',
        outcomes: [
          'Attend the 2-day AI Success Planning workshop at IIIT-Bangalore campus',
          'Synthesise enterprise architecture, GenAI roadmap, cyber governance, and financial ROI',
          'Present your Board-Ready Strategic CTO Dossier to faculty and industry CTO panel',
        ],
        deliverable: 'Deliverable · Final Board-Ready CTO Dossier',
      },
    ],
  },
  mentors: {
    eyebrow: 'MENTORS',
    title: 'Learn From the Best',
    subtitle: 'Faculty and academic leaders from IIIT-Bangalore and IIM Udaipur.',
    cards: [
      {
        id: 'prof-kunal',
        photo: leaderErnest,
        name: 'Prof. Kunal Kamal Kumar',
        role: 'Program Director',
        institute: 'IIM Udaipur',
        bio: 'Blends academic rigour with real-world experience, providing expert insights into leadership and organisational behaviour for senior technology executives.',
      },
      {
        id: 'prof-shankar',
        photo: leaderCharles,
        name: 'Prof. Shankar Prakash',
        role: 'Program Director',
        institute: 'IIM Udaipur',
        bio: 'Executive Fellow in Management and PGP alumnus from ISB Hyderabad. Led global strategy, digital transformation, and enterprise advisory programmes.',
      },
      {
        id: 'prof-ramanathan',
        photo: leaderWesley,
        name: 'Prof. C. Ramanathan',
        role: 'Dean (Academics)',
        institute: 'IIIT-Bangalore',
        bio: 'Ph.D. from MSU with 25+ years of Data & Software Engineering experience, ranked amongst the leading researchers in database systems and software architecture.',
      },
      {
        id: 'prof-gopalakrishnan',
        photo: leaderToni,
        name: 'Prof. Gopalakrishnan S.',
        role: 'Professor',
        institute: 'IIIT-Bangalore',
        bio: 'Partner at Performance Engineering Associates with a PhD in Computer Science from IIT, specialising in scalable distributed systems and enterprise engineering.',
      },
      {
        id: 'prof-sridhar',
        photo: leaderBrenda,
        name: 'Prof. V. Sridhar',
        role: 'Professor',
        institute: 'IIIT-Bangalore',
        bio: 'Professor at the Centre for IT and Public Policy, IIIT-Bangalore, and a leading authority on telecom, digital platform strategy, and technology policy.',
      },
    ],
  },
  credential: {
    eyebrow: 'CREDENTIAL',
    title: 'Your Dual-Institute Certificate',
    subtitle:
      'A jointly issued dual-institute certificate plus double executive alumni status on programme completion.',
    certificate: {
      kicker: 'CERTIFICATE OF COMPLETION',
      programName: 'Chief Technology Officer & AI Leadership Programme',
      partners: 'IIIT-Bangalore  ×  IIM Udaipur',
      certificateImage: '/certificates/iiitb-iimu-cto.webp',
      certificateAlt:
        'IIIT-Bangalore and IIM Udaipur CTO & AI Leadership Programme sample certificate',
      leftLogo: 'iiit-b',
      rightLogo: 'IIM UDAIPUR',
      recipientPlaceholder: "Participant's Name",
      shortProgram: 'CTO & AI Leadership Programme',
      jointText:
        'jointly conducted by the International Institute of Information Technology Bangalore and the Indian Institute of Management Udaipur',
      datePlaceholder: 'on <<Date* Month Year>>',
      signatories: [
        { name: 'Prof. Debabrata Das', role: 'Director, IIITB' },
        { name: 'Prof. Chandrashekar Ramanathan', role: 'Dean (Academics), IIITB' },
        { name: 'Prof. Shobhit Aggarwal', role: 'Executive Education, IIMU' },
        { name: 'Prof. Ashok Banerjee', role: 'Director, IIMU' },
      ],
    },
  },
  caseStudies: {
    eyebrow: 'ENTERPRISE IMPACT',
    title: 'Case Studies That Define AI-First Leadership',
    subtitle: 'Real challenges technology leaders are solving with AI at scale.',
    cards: [
      {
        id: 'cs-maersk',
        company: 'MAERSK',
        title: 'AI-Optimized Global Shipping',
        description:
          "How much can be saved when AI plans every voyage, fuel burn, and maintenance cycle across the world's largest shipping fleet?",
      },
      {
        id: 'cs-fmcg',
        company: 'FMCG ENTERPRISE',
        title: 'Demand Forecasting Weeks Before Weather Hits',
        description:
          'How does an FMCG giant prepare production when algorithms predict demand spikes?',
      },
      {
        id: 'cs-deutsche-bank',
        company: 'DEUTSCHE BANK',
        title: 'Lifting a Live FX Trading Platform onto Distributed Cloud',
        description:
          'What does it take to move a global trading system to distributed cloud without dropping a single trade or breaking compliance?',
      },
      {
        id: 'cs-retail-twins',
        company: 'RETAIL ENTERPRISE',
        title: 'Digital Twins for Every Store',
        description:
          'What kind of tech stack keeps every shelf, aisle, and product mirrored digitally, with algorithms directing micro-level inventory moves?',
      },
      {
        id: 'cs-fashion-brain',
        company: 'GLOBAL FASHION RETAILER',
        title: 'Fashion Powered by a Unified AI Brain',
        description:
          'What happens when design, demand forecasting, and omnichannel marketing are run from a single AI brain built on Google Cloud?',
      },
      {
        id: 'cs-marks-spencer',
        company: 'MARKS & SPENCER',
        title: 'Real-Time Personalisation at Scale',
        description:
          'How do you turn a legacy loyalty card into a real-time personalization engine that adapts offers for millions of shoppers instantly?',
      },
      {
        id: 'cs-nike',
        company: 'NIKE',
        title: 'Predicting What Sells Before It Exists',
        description:
          'How do sneaker launches get planned when models can predict which design, colorway, and size will sell out before production?',
      },
      {
        id: 'cs-amex',
        company: 'AMERICAN EXPRESS',
        title: 'Real-Time Fraud Detection at Billion-Transaction Scale',
        description:
          'How do you decide in milliseconds whether to approve or block a transaction when the cost of a wrong decision is enormous?',
      },
      {
        id: 'cs-jpmorgan',
        company: 'JPMORGAN CHASE',
        title: 'AI Watching Every Contract, Payment & Fraud Signal',
        description:
          'What happens when every transaction, contract, and anomaly is scanned continuously by models that never sleep?',
      },
    ],
  },
  howToApply: {
    eyebrow: 'GETTING STARTED',
    title: 'How to Apply',
    subtitle: "Bachelor's degree with a minimum of 8 years of work experience.",
    steps: [
      {
        num: '1',
        tone: 'blue',
        title: 'Submit Application',
        description:
          'Submit your application and our admissions committee will review your details.',
      },
      {
        num: '2',
        tone: 'blue',
        title: 'Receive Offer Letter',
        description: 'Once shortlisted, you will receive an offer letter.',
      },
      {
        num: '3',
        tone: 'blue',
        title: 'Reserve Your Seat',
        description:
          'Confirm your candidature by paying the block amount.',
      },
    ],
  },
  deepDive: {
    eyebrow: 'DEEP DIVE',
    title: 'Why a Chief Technology Officer Programme Matters in 2026',
    items: [
      {
        id: 'dive-demand',
        icon: 'trend',
        title: 'Skyrocketing demand for strategic tech leaders',
        description:
          'As digital transformation accelerates across every industry, the CTO role has evolved from a technical function into a strategic, business-shaping seat at the table. Organisations increasingly need leaders who can align technology with growth, not just keep the lights on.',
      },
      {
        id: 'dive-who',
        icon: 'users',
        title: 'Who should pursue this programme',
        description:
          'Technology leaders currently holding roles like CTO, VP Engineering, Director of Technology, or Co-Founder in tech-driven companies; professionals with 8+ years of experience in engineering, digital platforms, or enterprise architecture aiming for the C-suite; and strategic thinkers who want to align technology with business outcomes and communicate at board level.',
      },
      {
        id: 'dive-apart',
        icon: 'rocket',
        title: 'What sets this programme apart',
        description:
          "This is India's only dual-institute certification combining IIM Udaipur's strategic leadership expertise with IIIT-Bangalore's technology depth — built specifically for senior professionals bridging business and advanced technology leadership.",
      },
      {
        id: 'dive-impact',
        icon: 'briefcase',
        title: 'Career impact',
        description:
          'Graduates typically progress into roles like Chief Technology Officer, Head of Engineering, Chief Innovation Officer, or VP of Product & Technology — positions with significant leadership visibility, board access, and strategic influence over enterprise direction.',
      },
    ],
  },
  batchProfile: {
    eyebrow: 'COHORT COMPOSITION',
    title: 'Participant Batch Profile',
    subtitle: "Who you'll learn alongside in this cohort.",
    cards: [
      {
        id: 'batch-exp',
        title: 'Work Experience',
        rows: [
          { label: '20+ years', value: '~40%' },
          { label: '15–19 years', value: '~30%' },
          { label: '10–14 years', value: '~15%' },
          { label: 'Less than 10', value: '~15%' },
        ],
      },
      {
        id: 'batch-ind',
        title: 'Top Industries',
        rows: [
          { label: 'IT / Technology Services', value: '✓' },
          { label: 'BFSI & Financial Services', value: '✓' },
          { label: 'Telecom', value: '✓' },
          { label: 'Enterprise Software & SaaS', value: '✓' },
        ],
      },
      {
        id: 'batch-titles',
        title: 'Top Titles',
        rows: [
          { label: 'Directors & Associate Directors (Tech)', value: '✓' },
          { label: 'VPs — Technology / Engineering', value: '✓' },
          { label: 'Senior Architects & Platform Leaders', value: '✓' },
          { label: 'Product & Automation Leaders', value: '✓' },
        ],
      },
    ],
  },
  faqs: [
    {
      id: 'cto-faq-role',
      question: 'What is a Chief Technology Officer (CTO)?',
      answer:
        'A Chief Technology Officer is the highest technical executive responsible for technology strategy, AI and platform architecture, R&D investment, engineering org design, cyber resilience, and aligning technology with P&L growth at board level.',
    },
    {
      id: 'cto-faq-unique',
      question: 'What makes this CTO programme unique?',
      answer:
        "It is India's only dual-school CTO certification bringing together IIIT-Bangalore's deep-tech, GenAI, cloud, and cyber mastery with IIM Udaipur's executive strategy, P&L leadership, and boardroom communication — culminating in a Strategic CTO Dossier.",
    },
    {
      id: 'cto-faq-duration',
      question: 'What is the duration and format?',
      answer:
        'The programme runs for 6 months in a flexible hybrid format featuring live interactive sessions with faculty and practising CTOs alongside a 2-day on-campus AI Success Planning immersion workshop at IIIT-Bangalore.',
    },
    {
      id: 'cto-faq-fee',
      question: 'What is the fee?',
      answer:
        'The programme fee is INR 3,65,000, with seat reservation starting at ₹50,000. Our admissions advisers provide milestone payment schedules and financing options during your consultation.',
    },
    {
      id: 'cto-faq-who',
      question: 'Who should apply?',
      answer:
        'Senior Technology Directors, VPs of Engineering, Principal Engineering Managers, first-time CTOs, Enterprise Architects, and Tech Founders with a Bachelor’s degree and a minimum of 8 years of work experience.',
    },
    {
      id: 'cto-faq-tech-bg',
      question: 'Do I need a technical background?',
      answer:
        'Candidates generally come from engineering, software, cloud, data, or IT leadership roles with 8+ years of experience; however, modules bridge technical architecture with enterprise AI governance and P&L strategy for experienced technology leaders.',
    },
    {
      id: 'cto-faq-working',
      question: 'Can I study while working full-time?',
      answer:
        'Yes. The 6-month hybrid executive schedule is built specifically around working engineering executives and leaders with zero career interruption.',
    },
    {
      id: 'cto-faq-cert',
      question: 'What certification do I receive?',
      answer:
        'Graduates receive a jointly issued Certificate of Completion in Chief Technology Officer & AI Leadership from IIIT-Bangalore and IIM Udaipur, together with double executive alumni status from both institutes.',
    },
  ],
};
