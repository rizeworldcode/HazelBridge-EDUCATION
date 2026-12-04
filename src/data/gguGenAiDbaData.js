import architectToni from '../assets/dcs-coach-toni.jpg';
import architectBrenda from '../assets/edd-coach-brenda.jpg';
import architectErnest from '../assets/dcs-coach-ernest.jpg';
import architectCharles from '../assets/edd-coach-charles.jpg';
import architectWesley from '../assets/edd-coach-wesley.jpg';

export const GGU_DBA_HERO = {
  badge: 'HAZELBRIDGE EDUCATION × UPGRAD',
  eyebrow: 'GOLDEN GATE UNIVERSITY · DOCTORATE · GENERATIVE AI',
  title: 'DBA in Emerging Technologies with Concentration in Generative AI',
  subtitle:
    'The Doctor of Business Administration in Generative AI from GGU teaches AI, emerging tech, leadership, and decision-making skills to solve real-world business challenges and drive innovation.',
  meta: [
    { label: 'DURATION', value: '27 Months' },
    {
      label: 'PROGRAMME FEE',
      value: 'INR 14,00,000 (without immersion) · INR 18,00,000 (with immersion)',
    },
    { label: 'RESERVE SEAT', value: 'INR 44,999' },
    { icon: 'calendar', label: 'ADMISSION DEADLINE', value: '31 Jul 2026' },
  ],
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Enquire Now',
};

export const GGU_DBA_HIGHLIGHTS = {
  eyebrow: 'WHY THIS PROGRAMME',
  title: 'Key Highlights',
  subtitle: 'What sets this dual-school executive programme apart.',
  cards: [
    {
      id: 'ggu-book',
      icon: 'book',
      text: 'Release your Doctoral dissertation as a book',
    },
    {
      id: 'ggu-ugc',
      icon: 'cap',
      text: 'Teach in UGC-recognised colleges in your free time',
    },
    {
      id: 'ggu-nocode',
      icon: 'modules',
      text: 'Prototype and pilot your ideas with no-code platforms',
    },
    {
      id: 'ggu-ip',
      icon: 'shield',
      text: 'Protect your ideas with solid IPs in 155 countries',
    },
    {
      id: 'ggu-vc',
      icon: 'book',
      text: 'Pitch your ideas to real VCs with chequebooks',
    },
    {
      id: 'ggu-pwc',
      icon: 'cap',
      text: 'PwC Certification — optional add-on offering',
    },
    {
      id: 'ggu-immersion',
      icon: 'check',
      text: '500 hours of live learning across two global AI immersions — Singapore and San Francisco',
    },
    {
      id: 'ggu-patents',
      icon: 'live',
      text: 'Faculty with 75+ patents and 300+ publications; learn alongside students from 15+ countries',
    },
  ],
};

export const GGU_DBA_ACCREDITATION = {
  eyebrow: 'GLOBAL RECOGNITION',
  title: 'Accreditation & Global Recognition',
  subtitle: 'Independently recognised by leading accreditation bodies worldwide.',
  cards: [
    {
      id: 'ggu-aiu',
      badgeCode: 'AIU',
      title: 'Association of Indian Universities',
      description:
        'GGU is associated with membership in AIU, registered under the Societies Registration Act, 1860, that enables universities to collaborate & discuss common academic matters.',
    },
    {
      id: 'ggu-wasc',
      badgeCode: 'WASC',
      title: 'WASC',
      description:
        'GGU is accredited by the WASC Senior College and University Commission (WSCUC), which also accredits top universities ensuring high educational standards.',
    },
    {
      id: 'ggu-wes',
      badgeCode: 'WES',
      title: 'WES Accreditation',
      description:
        'WES Accreditation is one of the most widely accepted and respected forms of recognition for a degree.',
    },
    {
      id: 'ggu-aacsb',
      badgeCode: 'AACSB',
      title: 'AACSB International Member',
      description:
        'AACSB is renowned as one of the oldest standard-setting bodies for business education worldwide.',
    },
    {
      id: 'ggu-legacy',
      badgeCode: 'GGU',
      title: 'Golden Gate University',
      description:
        'Golden Gate University has been helping working professionals advance their careers for over 120 years.',
    },
  ],
};

export const GGU_DBA_LEARNING_PATH = {
  eyebrow: 'LEARNING PATH',
  title: '5 Steps to Becoming an AI-First CTO',
  subtitle: 'From deep-tech mastery to boardroom-ready leadership.',
  steps: [
    {
      num: '1',
      title: 'Start Your DBA Journey',
      description: 'Begin your transformative path to leadership.',
    },
    {
      num: '2',
      title: 'Research Foundation Courses',
      description:
        'Doctoral Research Methods and Analysis, and Emerging Digital Technologies.',
    },
    {
      num: '3',
      title: 'Concentration Courses',
      description:
        'Fundamentals of Machine Learning & AI, Deep Learning & Its Variants, Deploying Generative AI Using Pre-trained Models, AI Project Design and Execution, and Using AI Ethically & Responsibly.',
    },
    {
      num: '4',
      title: 'Dissertation Phase',
      description:
        'Research topic selection, literature review, research design, data collection & analysis, and draft dissertation.',
    },
    {
      num: '5',
      title: 'Collect Your Doctorate Degree',
      description:
        'Present and defend your dissertation, achieve your DBA title, and make a global impact.',
    },
  ],
};

export const GGU_DBA_CURRICULUM = {
  eyebrow: 'WHAT YOU WILL LEARN',
  title: 'Programme Curriculum',
  subtitle: 'Master the intersection of technology, AI, and business strategy.',
  modules: [
    {
      id: 'ggu-m1',
      tag: 'Technical',
      duration: 'Technical Courses',
      title: 'Foundations of Machine Learning and AI',
      outcomes: [
        'Data-driven strategy through statistical modeling and regression',
        'Business applications of classification and segmentation models',
        'Rule-based pattern mining for strategic insight',
        'Enhancing competitive edge through ensemble techniques',
        'Platform-based implementation, data visualization and storytelling',
      ],
      deliverable:
        'Deliverable - A comprehensive introduction to core AI/ML concepts for strategic business applications, from regression to ensemble models, classification, clustering and rule mining, plus data-driven decision-making with visualization, storytelling and no-code AI tools.',
    },
    {
      id: 'ggu-m2',
      tag: 'Technical',
      duration: 'Technical Courses',
      title: 'Deep Learning',
      outcomes: [
        'Neural network architectures, representation learning, and backpropagation',
        'Convolutional, sequence, and transformer models for enterprise data',
        'Evaluating deep learning trade-offs for computer vision and NLP use cases',
      ],
    },
    {
      id: 'ggu-m3',
      tag: 'Technical',
      duration: 'Technical Courses',
      title: 'Generative AI for Leaders',
      outcomes: [
        'Deploying Generative AI using pre-trained foundation models and RAG',
        'Evaluating fine-tuning vs. prompt engineering and enterprise LLM economics',
        'Architecting secure, scalable Generative AI workflows',
      ],
    },
    {
      id: 'ggu-m4',
      tag: 'Business & Strategy',
      duration: 'Business and Strategy-Oriented Courses',
      title: 'AI Project Design and Execution',
      outcomes: [
        'Framing AI initiatives around measurable business ROI and strategic fit',
        'Cross-functional AI delivery, MLOps lifecycle, and risk mitigation',
        'Scaling pilots into production enterprise capabilities',
      ],
    },
    {
      id: 'ggu-m5',
      tag: 'Business & Strategy',
      duration: 'Business and Strategy-Oriented Courses',
      title: 'Responsible AI',
      outcomes: [
        'Fairness, explainability, privacy, and global AI regulatory compliance',
        'Enterprise AI governance frameworks and algorithmic risk auditing',
        'Leading ethical AI adoption at board and executive levels',
      ],
    },
    {
      id: 'ggu-m6',
      tag: 'Business & Strategy',
      duration: 'Business and Strategy-Oriented Courses',
      title: 'Emerging Digital Technologies',
      outcomes: [
        'Cloud-native platforms, edge intelligence, Web3, and automation ecosystems',
        'Technology convergence strategies across regulated industries',
        'Building adaptive, future-ready enterprise architectures',
      ],
    },
    {
      id: 'ggu-m7',
      tag: 'Research',
      duration: 'Research and Dissertation Course',
      title: 'Doctoral Research Methods and Analysis',
      outcomes: [
        'Formulating publishable doctoral research problems and hypotheses',
        'Quantitative, qualitative, and mixed-methods empirical design',
        'Systematic literature review and academic defence preparation',
      ],
    },
    {
      id: 'ggu-m8',
      tag: 'Dissertation',
      duration: 'Dissertation Phase',
      title: 'Topic Exploration & Initial Presentation',
      outcomes: [
        'Selecting an original AI or emerging-technology research topic',
        'Initial faculty feedback on scope, novelty, and data feasibility',
      ],
    },
    {
      id: 'ggu-m9',
      tag: 'Dissertation',
      duration: 'Dissertation Phase',
      title: 'Topic Proposal Submission',
      outcomes: [
        'Formalising problem statement, literature foundation, and research methodology',
        'Approval of structured doctoral dissertation roadmap',
      ],
    },
    {
      id: 'ggu-m10',
      tag: 'Dissertation',
      duration: 'Dissertation Phase',
      title: 'Research Proposal Defense',
      outcomes: [
        'Oral defence of research methodology before the GGU doctoral committee',
        'Incorporating panel refinements prior to data collection and analysis',
      ],
    },
    {
      id: 'ggu-m11',
      tag: 'Dissertation',
      duration: 'Dissertation Phase',
      title: 'Final Dissertation Defense',
      outcomes: [
        'Completing empirical findings, analysis, and final written doctoral thesis',
        'Defending your DBA dissertation before the GGU faculty panel',
      ],
    },
    {
      id: 'ggu-m12',
      tag: 'Immersions',
      duration: '3 In-Person Immersions',
      title: 'Industry Immersions',
      outcomes: [
        'Global AI immersions spanning Singapore and San Francisco',
        'Live VC pitching, practitioner workshops, and cohort networking',
      ],
    },
  ],
};

export const GGU_DBA_CERTIFICATE = {
  eyebrow: 'CREDENTIAL',
  title: 'Your Dual-Institute Certificate',
  subtitle:
    'Same Doctorate As On Campus: receive the same world-class education and global recognition as on-campus doctorates without needing to relocate. Nationally Accredited US Degree: since 1959, GGU has been accredited by the prestigious WASC Senior College and University Commission, recognized by the US Department of Education. Shorter Time to Completion: an innovative curriculum design, inspired by global standards, helps you earn your Doctorate faster.',
  certificate: {
    kicker: 'CERTIFICATE OF COMPLETION',
    programName:
      'DBA in Emerging Technologies with Concentration in Generative AI',
    partners: 'Golden Gate University',
    certificateImage: '/certificates/ggu-genai-dba.webp',
    certificateAlt:
      'Golden Gate University DBA in Emerging Technologies with Concentration in Generative AI sample certificate',
    singlePaper: true,
    paperVariant: 'ggu',
    watermark: 'SAMPLE',
    centerLogo: 'Golden Gate University',
    recipientPlaceholder: 'Griffin G. Gate',
    completionLine: 'the degree of',
    shortProgram: 'Doctor of Business Administration',
    jointText:
      'in Emerging Technologies with a Concentration in Generative AI',
    sealText: 'GGU',
    signatories: [
      { name: 'University President', role: 'Golden Gate University' },
      { name: 'Academic Dean', role: 'Ageno School of Business' },
    ],
  },
};

export const GGU_DBA_ARCHITECTS = {
  eyebrow: 'PROGRAM ARCHITECTS',
  title: 'GGU DBA in Emerging Technologies — Program Architects',
  subtitle: 'The professors who designed the curriculum.',
  cards: [
    {
      id: 'dakshinamurthy-kolluru',
      photo: architectErnest,
      name: 'Dr. Dakshinamurthy V Kolluru',
      role: 'Professor of Practice · Program Architect',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'upGrad', tone: 'red' },
        { label: 'Golden Gate Univ.', tone: 'navy' },
        { label: 'Carnegie Mellon', tone: 'red' },
        { label: 'NIT Trichy', tone: 'navy' },
      ],
      bio: 'B.E. from NIT Trichy, and M.S. and Ph.D. from Carnegie Mellon University, with over 20 years of leadership in AI and data science education.',
    },
    {
      id: 'venkatesh-sunkad',
      photo: architectCharles,
      name: 'Dr. Venkatesh Sunkad',
      role: 'Professor of Practice, GGU · Program Architect',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'Univ. of Colorado', tone: 'navy' },
        { label: 'TEXAS', tone: 'orange' },
        { label: 'Univ. of Denver', tone: 'red' },
        { label: 'UT Arlington', tone: 'navy' },
      ],
      bio: 'Ph.D. from the University of Colorado, USA, and an M.S. from the University of Texas at Arlington, mentoring enterprise technology executives.',
    },
    {
      id: 'sridhar-pappu',
      photo: architectWesley,
      name: 'Dr. Sridhar Pappu',
      role: 'Professor of Practice · Program Architect',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'upGrad', tone: 'red' },
        { label: 'Golden Gate Univ.', tone: 'navy' },
        { label: 'UT El Paso', tone: 'orange' },
        { label: 'NIT Trichy', tone: 'navy' },
      ],
      bio: 'PhD from The University of Texas at El Paso, BE from NIT Tiruchirappalli. 24+ years of industry, research, and executive academia experience.',
    },
    {
      id: 'sumitra-padmanabhan',
      photo: architectToni,
      name: 'Dr. Sumitra Padmanabhan',
      role: 'Professor of Practice · Program Architect',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'upGrad', tone: 'red' },
        { label: 'Golden Gate Univ.', tone: 'navy' },
        { label: 'LJMU UK', tone: 'navy' },
        { label: 'Nirma Univ.', tone: 'orange' },
      ],
      bio: 'PhD from Nirma University, Ahmedabad; MS Data Science from LJMU, UK; MTech from BIT, specialising in applied AI and analytics.',
    },
  ],
};

export const GGU_DBA_FACULTY = {
  eyebrow: '',
  title: 'GGU DBA in Emerging Technologies — Faculty',
  subtitle: 'The faculty who deliver the curriculum.',
  cards: [
    {
      id: 'manish-gupta',
      photo: architectWesley,
      name: 'Dr. Manish Gupta',
      role: 'Faculty',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'upGrad', tone: 'red' },
        { label: 'Golden Gate Univ.', tone: 'navy' },
        { label: 'Illinois UIUC', tone: 'orange' },
        { label: 'IIT Bombay', tone: 'navy' },
      ],
      bio: 'PhD from Univ of Illinois at Urbana-Champaign, MTech from IIT Bombay, BE from Mumbai University with deep expertise in AI & machine learning.',
    },
    {
      id: 'srinivasa-varadharajan',
      photo: architectCharles,
      name: 'Dr. L. Srinivasa Varadharajan',
      role: 'Faculty',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'upGrad', tone: 'red' },
        { label: 'Golden Gate Univ.', tone: 'navy' },
        { label: 'IIT Madras', tone: 'navy' },
        { label: 'UMSL', tone: 'red' },
      ],
      bio: 'PhD from University of Missouri-Saint Louis, MSc from IIT Madras. 23+ years of experience in early-stage technology and predictive analytics.',
    },
    {
      id: 'shonraj-ganeshrao',
      photo: architectErnest,
      name: 'Dr. Shonraj Ballae Ganeshrao',
      role: 'Faculty',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'upGrad', tone: 'red' },
        { label: 'Golden Gate Univ.', tone: 'navy' },
        { label: 'Melbourne', tone: 'navy' },
        { label: 'BITS Pilani', tone: 'red' },
      ],
      bio: 'PhD from University of Melbourne, MPhil from Birla Institute of Technology and Science. 12+ years of global academic and applied AI research.',
    },
    {
      id: 'kishore-reddy-konda',
      photo: architectCharles,
      name: 'Dr. Kishore Reddy Konda',
      role: 'Faculty',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'upGrad', tone: 'red' },
        { label: 'Golden Gate Univ.', tone: 'navy' },
        { label: 'Goethe Univ.', tone: 'navy' },
        { label: 'UT Dallas', tone: 'orange' },
      ],
      bio: 'PhD from Goethe University Frankfurt, Masters in Computer Science from The University of Texas at Dallas, advising on deep learning systems.',
    },
    {
      id: 'sunil-kumar-vuppala',
      photo: architectBrenda,
      name: 'Dr. Sunil Kumar Vuppala',
      role: 'Faculty',
      institute: 'Golden Gate University',
      affiliations: [
        { label: 'upGrad', tone: 'red' },
        { label: 'Golden Gate Univ.', tone: 'navy' },
        { label: 'IIT Roorkee', tone: 'navy' },
        { label: 'IIIT-B', tone: 'navy' },
      ],
      bio: 'PhD from IIIT Bangalore, M.Tech from IIT Roorkee. 20 years of experience in Machine Learning, Generative AI, and industrial data platforms.',
    },
  ],
};

export const GGU_DBA_HOW_TO_APPLY = {
  eyebrow: 'GETTING STARTED',
  title: 'How to Apply',
  subtitle:
    "A Bachelor's degree with a minimum of 55% marks and 10 years of full-time work experience after graduation. If below 55%, a Master's degree (55%+ marks) or an equivalent two-year Post Graduate Diploma with equivalency verification (AIU, WES, ICAS, etc.), plus 10 years of full-time work experience, is required.",
  steps: [
    {
      num: '1',
      tone: 'blue',
      title: 'Complete Application',
      description:
        'Fill in details of your education and work experience, and submit your Statement of Purpose.',
    },
    {
      num: '2',
      tone: 'blue',
      title: 'Application Review',
      description:
        'The admission panel reviews the SOP and candidate profile to assess fitment.',
    },
    {
      num: '3',
      tone: 'blue',
      title: 'Receive the Offer Letter',
      description: 'Shortlisted candidates are sent the Offer Letter.',
    },
  ],
};

export const GGU_DBA_FAQS = [
  {
    id: 'g-faq-1',
    question: 'What is the DBA program at GGU?',
    answer:
      'Golden Gate University’s DBA in Emerging Technologies with Concentration in Generative AI is a 27-month accredited US doctoral programme designed for senior technology and business leaders to master Generative AI strategy, applied ML, and executive research.',
  },
  {
    id: 'g-faq-2',
    question: 'What global learning opportunities does this DBA offer?',
    answer:
      'The programme provides 500 hours of live learning across two optional global AI immersions in Singapore and San Francisco alongside learners from 15+ countries.',
  },
  {
    id: 'g-faq-3',
    question:
      'Why should you choose Golden Gate University for a DBA in Generative AI?',
    answer:
      'Founded over 120 years ago in San Francisco, GGU is WASC-accredited since 1959, recognised by the US Department of Education, an AACSB International Member, and backed by AIU and WES recognition, with faculty holding 75+ patents and 300+ publications.',
  },
  {
    id: 'g-faq-4',
    question:
      'For how long can I access live session recordings on the platform?',
    answer:
      'Learners retain continuous online platform access to recorded sessions, study resources, and programme materials throughout their active candidature and post-completion window per upGrad & GGU policy.',
  },
  {
    id: 'g-faq-5',
    question:
      'Who is eligible for the DBA in Emerging Technologies and Generative AI?',
    answer:
      "A Bachelor's degree with a minimum of 55% marks and 10 years of full-time work experience after graduation (or if below 55%, a Master's degree with 55%+ marks or equivalent two-year PG Diploma with AIU/WES/ICAS equivalency, plus 10 years of experience).",
  },
  {
    id: 'g-faq-6',
    question: 'Which is better, MBA or DBA?',
    answer:
      'An MBA develops general management foundations, whereas a DBA is the highest terminal doctoral degree in business, equipping senior professionals to produce original applied research, publish books, advise boards, and lead enterprise AI strategy.',
  },
  {
    id: 'g-faq-7',
    question: 'How much do I pay to block my seat?',
    answer:
      'The seat-reservation block amount is INR 44,999, adjusted toward your overall programme fee.',
  },
  {
    id: 'g-faq-8',
    question: 'What additional costs does a learner bear for the immersions?',
    answer:
      'International travel, visa fees, personal accommodation/meals not explicitly covered under the immersion tier, and incidentals are borne by the learner.',
  },
  {
    id: 'g-faq-9',
    question: 'What is included in the program fee?',
    answer:
      'The tuition fee (INR 14,00,000 without immersion or INR 18,00,000 with immersion) covers GGU faculty-led sessions, learning platform access, dissertation supervision, and doctoral degree conferral upon completion.',
  },
  {
    id: 'g-faq-10',
    question: 'Which banks allow 0% Credit Card EMI?',
    answer:
      'Multiple leading Indian banks and financing partners support 0% Credit Card EMI and flexible tenure loans; HazelBridge Education’s admissions team provides the current eligible bank list during counselling.',
  },
  {
    id: 'g-faq-11',
    question: 'What is the refund and deferral policy for this program?',
    answer:
      'All refunds, cooling-off windows, and cohort deferrals follow Golden Gate University and upGrad’s documented institutional policy outlined in your offer letter.',
  },
  {
    id: 'g-faq-12',
    question:
      'Will I get an extension if I am unable to complete the program within the stipulated time?',
    answer:
      'Yes, structured dissertation extension requests may be reviewed and approved by the GGU doctoral committee under applicable academic extension rules.',
  },
  {
    id: 'g-faq-13',
    question: 'How can a DBA in Generative AI boost your C-Suite career prospects?',
    answer:
      'It credentials executives with an accredited US Doctorate alongside hands-on GenAI strategy expertise, enabling transitions to CTO, CAIO, Board Advisor, and academic leadership roles.',
  },
  {
    id: 'g-faq-14',
    question:
      'What are the inclusions and exclusions of the immersion part of the program?',
    answer:
      'Immersions include campus/industry visits, academic workshops, and networking summits in Singapore and San Francisco; airfare, visa charges, and personal travel expenses are excluded.',
  },
];
