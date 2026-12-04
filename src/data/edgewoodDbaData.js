import mentorToni from '../assets/dcs-coach-toni.jpg';
import mentorBrenda from '../assets/edd-coach-brenda.jpg';
import mentorErnest from '../assets/dcs-coach-ernest.jpg';
import mentorWesley from '../assets/edd-coach-wesley.jpg';
import audienceLeaders from '../assets/dcs-career-team.jpg';
import audienceMentors from '../assets/dcs-research-collab.jpg';
import audienceVeterans from '../assets/edd-career.jpg';

export const EDGEWOOD_DBA_HERO = {
  badge: 'HAZELBRIDGE EDUCATION × UPGRAD',
  eyebrow: 'EDGEWOOD UNIVERSITY · DOCTORATE',
  title: 'Doctorate of Business Administration',
  subtitle:
    'Designed for leaders with a clear business or industry problem in sight, this accelerated Doctorate program lets you dive straight into solutioning by developing a business plan as part of your thesis.',
  meta: [
    { label: 'DURATION', value: '24 Months' },
    { label: 'PROGRAMME FEE', value: 'INR 9,50,000 (INR 23,000/month)' },
    { icon: 'calendar', label: 'ADMISSION DEADLINE', value: '31 Jul 2026' },
  ],
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Download Syllabus',
};

export const EDGEWOOD_DBA_HIGHLIGHTS = {
  eyebrow: 'WHY THIS PROGRAMME',
  title: 'Key Highlights',
  subtitle: 'What sets this dual-school executive programme apart.',
  cards: [
    {
      id: 'edge-pwc',
      icon: 'cap',
      text: 'Earn a PwC Board Advisory Certification',
    },
    {
      id: 'edge-book',
      icon: 'book',
      text: 'Release your Doctoral dissertation as a book',
    },
    {
      id: 'edge-ugc',
      icon: 'cap',
      text: 'Teach in UGC-recognised colleges in your free time',
    },
    {
      id: 'edge-nocode',
      icon: 'modules',
      text: 'Prototype and pilot your ideas with no-code platforms',
    },
    {
      id: 'edge-ip',
      icon: 'shield',
      text: 'Protect your ideas with solid IPs in 155 countries',
    },
    {
      id: 'edge-vc',
      icon: 'book',
      text: 'Pitch your ideas to real VCs with chequebooks',
    },
    {
      id: 'edge-hlc',
      icon: 'ribbon',
      text: 'HLC accredited · 100% online format',
    },
  ],
};

export const EDGEWOOD_DBA_ACCREDITATION = {
  eyebrow: 'GLOBAL RECOGNITION',
  title: 'Accreditation & Global Recognition',
  subtitle: 'Independently recognised by leading accreditation bodies worldwide.',
  cards: [
    {
      id: 'edge-hlc-card',
      badgeIcon: 'ribbon',
      title: 'Higher Learning Commission (HLC)',
      description:
        'Edgewood University is accredited by the Higher Learning Commission, one of seven accrediting commissions recognized by CHEA, and by the US Department of Education.',
    },
    {
      id: 'edge-wes-card',
      badgeIcon: 'ribbon',
      title: 'WES Accreditation',
      description:
        'WES Accreditation is one of the most widely accepted and respected forms of recognition for a degree, easing credential evaluation abroad.',
    },
  ],
};

export const EDGEWOOD_DBA_CERTIFICATE = {
  eyebrow: 'CREDENTIAL',
  title: 'Your Dual-Institute Certificate',
  subtitle:
    'Same doctorate as on-campus, without needing to relocate. HLC-accredited, NSDC-recognised certification aligned with Indian Ministry of Skill Development standards.',
  certificate: {
    kicker: 'CERTIFICATE OF COMPLETION',
    programName: 'Doctorate of Business Administration',
    partners: 'Edgewood University',
    certificateImage: '/certificates/edgewood-dba.webp',
    certificateAlt:
      'Edgewood University Doctorate of Business Administration sample certificate',
    singlePaper: true,
    paperVariant: 'edgewood',
    centerLogo: 'Edgewood University',
    recipientPlaceholder: 'Logan Mathew Smith',
    completionLine: 'the degree of',
    shortProgram: 'Doctorate of Business Administration',
    sealText: 'EDGEWOOD',
    signatories: [
      { name: 'University President', role: 'Edgewood University' },
      { name: 'Dean of Academic Affairs', role: 'School of Business' },
    ],
  },
};

export const EDGEWOOD_DBA_AUDIENCE = {
  eyebrow: 'WHO IS THIS FOR',
  title: 'Designed For Rising & Established Leaders',
  subtitle:
    'Strategic, AI-ready, board-facing capabilities to accelerate enterprise impact.',
  cards: [
    {
      id: 'edge-unstoppable',
      photo: audienceLeaders,
      title: 'Unstoppable Leaders',
      description:
        'Those who go deeper to climb higher, and never stop creating business impact. A doctorate that equips executives with strategic depth and applied research expertise.',
    },
    {
      id: 'edge-mentors',
      photo: audienceMentors,
      title: 'Managerial Mentors',
      description:
        'Masters of their craft, eager to bring industry experience to classrooms — gaining both the expertise and doctoral credential to guide future leaders.',
    },
    {
      id: 'edge-veterans',
      photo: audienceVeterans,
      title: 'Independent Veterans',
      description:
        'Experienced professionals moving into independent & entrepreneurial roles, using the doctorate as a catalyst for advisory, consulting, and venture creation.',
    },
  ],
};

export const EDGEWOOD_DBA_LEARNING_PATH = {
  eyebrow: 'LEARNING PATH',
  title: '4 Steps to Becoming an AI-First CTO',
  subtitle: 'From deep-tech mastery to boardroom-ready leadership.',
  steps: [
    {
      num: '1',
      title: 'Develop Core Research Skills',
      description:
        'Gain expertise in advanced research methodologies and understand how to drive impactful business insights.',
    },
    {
      num: '2',
      title: 'Sharpen Your Expertise Through Specializations',
      description:
        'Grasp essential and in-depth insights through specialization courses — choose from 2 industry-relevant specializations.',
    },
    {
      num: '3',
      title: 'Master Advanced Business-Focused Courses',
      description:
        'Learn advanced business and management skills and apply management concepts to real-world business problems.',
    },
    {
      num: '4',
      title: 'Conduct Applied Doctoral Research',
      description:
        'Showcase your expertise by conducting industry-relevant academic research and defend it in front of an expert committee.',
    },
  ],
};

export const EDGEWOOD_DBA_CURRICULUM = {
  eyebrow: 'WHAT YOU WILL LEARN',
  title: 'Programme Curriculum',
  subtitle: 'Master the intersection of technology, AI, and business strategy.',
  defaultClosed: true,
  modules: [
    {
      id: 'edge-bus-801',
      tag: 'BUS 801',
      title: 'Academic Scholarship and Doctoral Studies',
      outcomes: [
        'Doctoral writing conventions, scholarly argumentation, and literature synthesis',
        'Structuring applied business research agendas and academic integrity standards',
      ],
    },
    {
      id: 'edge-bus-903',
      tag: 'BUS 903',
      title: 'Analyzing Behavior in Organizations',
      outcomes: [
        'Individual, team, and executive decision-making dynamics inside complex enterprises',
        'Organisational change, leadership culture, and high-performance systems',
      ],
    },
    {
      id: 'edge-bus-920',
      tag: 'BUS 920',
      title: 'Quantitative Analysis I: Quantitative Research and Analysis',
      outcomes: [
        'Statistical inference, hypothesis testing, and empirical variable design',
        'Evaluating quantitative business models and data validity',
      ],
    },
    {
      id: 'edge-bus-921',
      tag: 'BUS 921',
      title: 'Qualitative Research',
      outcomes: [
        'Case study design, executive interview protocols, and thematic coding',
        'Rigorous qualitative triangulation for complex organisational studies',
      ],
    },
    {
      id: 'edge-bus-922',
      tag: 'BUS 922',
      title: 'Quantitative Analysis II: Applied Regression Analysis',
      outcomes: [
        'Multivariate regression, predictive modelling, and econometric diagnostics',
        'Applying advanced empirical analytics directly to business dissertation datasets',
      ],
    },
    {
      id: 'edge-bus-902',
      tag: 'BUS 902',
      title: 'Business Ethics & Sustainability',
      outcomes: [
        'Corporate governance, stakeholder capitalism, and ESG accountability',
        'Ethical decision frameworks for senior boardroom and executive leadership',
      ],
    },
    {
      id: 'edge-bus-910',
      tag: 'BUS 910',
      title: 'Financial Decision-Making and Value Creation',
      outcomes: [
        'Corporate capital allocation, valuation drivers, and enterprise risk-return analysis',
        'Linking financial stewardship to sustainable shareholder value creation',
      ],
    },
    {
      id: 'edge-bus-904',
      tag: 'BUS 904',
      title: 'Executive Supply Chain Strategy and Negotiations',
      outcomes: [
        'Global supply network resilience, sourcing strategy, and multi-party negotiations',
        'Aligning operations architecture with competitive business strategy',
      ],
    },
    {
      id: 'edge-dbus-930',
      tag: 'DBUS 930',
      duration: '8 Weeks',
      title: 'Applied Doctoral Research Proposal I',
      outcomes: [
        'Defining an industry-grounded doctoral problem statement and scope',
        'Structuring foundational literature synthesis and conceptual hypotheses',
      ],
    },
    {
      id: 'edge-dbus-931',
      tag: 'DBUS 931',
      duration: '8 Weeks',
      title: 'Applied Doctoral Research Proposal II',
      outcomes: [
        'Finalising quantitative, qualitative, or mixed-methods empirical design',
        'Defending the complete research proposal methodology with faculty advisors',
      ],
    },
    {
      id: 'edge-dbus-932',
      tag: 'DBUS 932',
      duration: '8 Weeks',
      title: 'Applied Doctoral Research: Findings and Conclusions',
      outcomes: [
        'Executing field data collection, regression/thematic analysis, and business-plan integration',
        'Translating empirical insights into actionable executive recommendations',
      ],
    },
    {
      id: 'edge-dbus-933',
      tag: 'DBUS 933',
      duration: '8 Weeks',
      title: 'Applied Doctoral Research Defense and Completion',
      outcomes: [
        'Completing final doctoral manuscript revisions and executive defense preparation',
        'Presenting and defending your applied DBA research before the faculty committee',
      ],
    },
  ],
};

export const EDGEWOOD_DBA_MENTORS = {
  eyebrow: 'MENTORS',
  title: 'Learn From the Best',
  subtitle: 'Faculty and academic leaders from IIIT-Bangalore and IIM Udaipur.',
  cards: [
    {
      id: 'victoria-palmisano',
      photo: mentorToni,
      squarePhoto: true,
      name: 'Dr. Victoria Palmisano',
      role: 'Associate Dean of Business, Communication and Innovation',
      institute: 'Edgewood University',
      bio: 'PhD in Educational Leadership, MBA, and Masters in Legal Studies, specializing in small business innovation and applied organisational strategy.',
    },
    {
      id: 'leigh-maxwell',
      photo: mentorBrenda,
      squarePhoto: true,
      name: 'Dr. Leigh Maxwell',
      role: 'Professor · 17 Years of Experience',
      institute: 'Edgewood University',
      bio: 'PhD from Ohio State; associate professor teaching Communication Studies, with a research focus on executive leadership communication.',
    },
    {
      id: 'chris-albert',
      photo: mentorWesley,
      squarePhoto: true,
      name: 'Dr. Chris Albert',
      role: 'Accounting Faculty',
      institute: 'Edgewood University',
      bio: 'Accounting executive turned lecturer with broad financial experience — after years as a senior financial controller and corporate advisor.',
    },
    {
      id: 'raj-kamal',
      photo: mentorErnest,
      squarePhoto: true,
      name: 'Dr. Raj Kamal',
      role: 'Senior Lecturer, Business and Health Sciences',
      institute: 'Edgewood University',
      bio: '25+ years of teaching and consulting experience as a recognized and awarded educator across strategy and health sciences.',
    },
  ],
};

export const EDGEWOOD_DBA_HOW_TO_APPLY = {
  eyebrow: 'GETTING STARTED',
  title: 'How to Apply',
  subtitle: "Valid Master's degree. No GRE/GMAT required.",
  steps: [
    {
      num: '1',
      tone: 'blue',
      title: 'Complete Application',
      description:
        'Complete your application on the upGrad platform, including your education and work experience.',
    },
    {
      num: '2',
      tone: 'blue',
      title: 'Submit your SOP',
      description:
        'Email your Statement of Purpose to onlineadmissions@edgewood.edu on why Edgewood University.',
    },
    {
      num: '3',
      tone: 'blue',
      title: 'Admissions Review and Acceptance',
      description:
        'The EC Admissions committee will review your candidacy — if admitted, you will be notified.',
    },
  ],
};

export const EDGEWOOD_DBA_DEEP_DIVE = {
  eyebrow: 'DEEP DIVE',
  title:
    'Why Choose a Doctorate of Business Administration from Edgewood University',
  items: [
    {
      id: 'edge-demand',
      icon: 'trend',
      title: 'Rising demand for accelerated, career-ready doctorates',
      description:
        "Executive and strategic roles are expected to grow by 6% by 2033 (U.S. Bureau of Labor Statistics). Graduates of Edgewood's DBA programme often advance to C-suite positions within a year, moving into roles like Strategy Director, VP of Operations, or Management Consultant.",
    },
    {
      id: 'edge-who',
      icon: 'users',
      title: 'Who should pursue this programme',
      description:
        'Working professionals with a clear business or industry problem in sight, who want to dive straight into solutioning by developing a business plan as part of their thesis — typically at least 10 years into their career.',
    },
    {
      id: 'edge-apart',
      icon: 'rocket',
      title: 'What sets this programme apart',
      description:
        '100% online with no GRE/GMAT required, 2 industry-relevant specializations (Leadership and Finance), 1:1 thesis supervision, and accreditation from HLC, ACBSP and WES.',
    },
    {
      id: 'edge-impact',
      icon: 'briefcase',
      title: 'Career impact',
      description:
        'Graduates move into roles such as Chief Executive Officer (INR 29 LPA), Strategic Business Advisor (INR 25 LPA), Management Consultant (INR 22 LPA), and Business Research Analyst (INR 9 LPA).',
    },
  ],
};

export const EDGEWOOD_DBA_FAQS = [
  {
    id: 'edge-faq-1',
    question: 'What is a Doctorate of Business Administration (DBA)?',
    answer:
      'A Doctorate of Business Administration (DBA) is the highest academic credential in applied business leadership, designed for senior executives who apply rigorous research to solve real-world strategic and organisational problems.',
  },
  {
    id: 'edge-faq-2',
    question:
      'What skills will I gain in the DBA program from Edgewood University?',
    answer:
      'You build advanced expertise in quantitative regression analytics, qualitative methodology, financial value creation, supply chain strategy, corporate ethics, and executive business-plan thesis execution.',
  },
  {
    id: 'edge-faq-3',
    question:
      'What is the cost of the Doctorate of Business Administration from Edgewood University?',
    answer:
      'The accelerated 24-month Edgewood University DBA tuition fee is INR 9,50,000, with flexible monthly financing plans starting around INR 23,000/month.',
  },
  {
    id: 'edge-faq-4',
    question: 'What are the eligibility requirements?',
    answer:
      "Applicants must hold a valid Master's degree and demonstrate established leadership or management experience in an industry or business setting.",
  },
  {
    id: 'edge-faq-5',
    question: 'Do I need to take the GRE or GMAT to apply?',
    answer:
      'No. Admission to Edgewood University’s online DBA does not require GRE or GMAT scores.',
  },
  {
    id: 'edge-faq-6',
    question: "What is Edgewood University's reputation and accreditation?",
    answer:
      'Founded in Madison, Wisconsin, Edgewood University is accredited by the Higher Learning Commission (HLC — recognized by CHEA and the US Department of Education), with WES degree evaluation equivalency support.',
  },
  {
    id: 'edge-faq-7',
    question: 'Is the DBA program accredited?',
    answer:
      'Yes. The programme carries regional accreditation from the Higher Learning Commission (HLC), ACBSP business alignment, and global WES credential recognition.',
  },
  {
    id: 'edge-faq-8',
    question: 'How long does it take to complete the DBA program?',
    answer:
      'The accelerated DBA programme is structured for completion in 24 months while working full-time.',
  },
  {
    id: 'edge-faq-9',
    question: 'Can I specialize in a specific area in the DBA program?',
    answer:
      'Yes. Candidates can focus their specialization coursework and applied doctoral thesis across key industry pillars such as Leadership and Finance.',
  },
  {
    id: 'edge-faq-10',
    question: 'What are the career outcomes of completing the DBA program?',
    answer:
      'Graduates transition into Chief Executive Officer, Strategy Director, VP of Operations, Strategic Business Advisor, Management Consultant, and university faculty roles.',
  },
  {
    id: 'edge-faq-11',
    question: 'What is the refund policy for this programme?',
    answer:
      'Tuition deposits and refunds follow upGrad and Edgewood University’s transparent refund and cooling-off policy documented in your offer letter.',
  },
];
