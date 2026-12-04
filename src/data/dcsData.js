import dcsHeroImage from '../assets/dcs-hero-ai.jpg';
import dcsAboutImage from '../assets/dcs-research-collab.jpg';
import dcsCareerImage from '../assets/dcs-career-team.jpg';
import dcsCoachErnest from '../assets/dcs-coach-ernest.jpg';
import dcsCoachToni from '../assets/dcs-coach-toni.jpg';

export const DCS_BASE_HERO = {
  universityName: 'FLORIDA COASTAL UNIVERSITY',
  universityShort: 'FCU',
  universityAccent: '#0f172a',
  programmeBadge: 'Online Computer Science Doctorate',
  eyebrow: 'Florida Coastal University',
  specialisationLabel: 'Choose your specialisation',
  primaryLabel: 'Check Eligibility',
  secondaryLabel: 'Download Brochure',
  thirdLabel: 'Book Consultation',
  bannerImage: dcsHeroImage,
  bannerAlt: 'Executive researcher reviewing neural network analytics panels',
  meta: [
    { label: 'Country', value: 'United States' },
    { label: 'Delivery', value: '100% Online' },
    { label: 'Credits', value: '60 Credit Hours' },
    { label: 'Programme Length', value: '3 Years' },
    { label: 'Intakes', value: 'Jan, May, Sep' },
    { label: 'Admissions', value: 'Rolling' },
    { label: 'Per Credit', value: 'USD 108 (approx.)' },
    { label: 'Total Tuition', value: 'USD 6,500 (approx.)' },
  ],
};

export const DCS_KEY_HIGHLIGHTS = {
  eyebrow: 'Programme advantages',
  title: 'Key Highlights',
  subtitle:
    'A practice-based online research doctorate for senior IT professionals, technology founders and academic innovators.',
  cards: [
    {
      id: 'length',
      icon: 'bolt',
      title: '3-Year Programme',
      description: '60 credit hours.',
    },
    {
      id: 'online',
      icon: 'globe',
      title: '100% Online',
      description: 'Study from anywhere, with research supervision.',
    },
    {
      id: 'specialisations',
      icon: 'target',
      title: 'Domain-Focused Specialisations',
      description: 'AI, Cybersecurity, Data Science or Internet of Things.',
    },
    {
      id: 'applied-dissertation',
      icon: 'book',
      title: 'Applied Dissertation',
      description: 'Research with direct industry relevance.',
    },
    {
      id: 'global-networks',
      icon: 'globe',
      title: 'Global Research Networks',
      description: 'Access research communities beyond your own organisation.',
    },
    {
      id: 'personalised-mentorship',
      icon: 'users',
      title: 'Personalised Mentorship',
      description: 'Guidance from research faculty.',
    },
    {
      id: 'real-world-leadership',
      icon: 'users',
      title: 'Real-World Leadership Challenges',
      description: 'Curriculum grounded in the problems technology leaders face.',
    },
    {
      id: 'flexible-scheduling',
      icon: 'bolt',
      title: 'Flexible Scheduling',
      description: 'Fit doctoral study around your work.',
    },
  ],
};

export const DCS_SPECIALISATIONS = [
  {
    id: 'artificial-intelligence',
    label: 'Artificial Intelligence',
    heroTitle: 'Doctor of Computer Science – Artificial Intelligence',
    heroSubtitle:
      'Earn your AI doctorate online. Build expertise in machine learning, deep learning, language processing and AI systems with faculty mentorship.',
    aboutEyebrow: 'About the Artificial Intelligence programme',
    aboutTitle: 'Research That Moves Technology Forward',
    aboutParagraphs: [
      'A 60-credit, fully online, research-driven terminal degree for AI researchers, senior executives and innovators who want to connect advanced AI research with high-impact real-world applications.',
      'The Artificial Intelligence route centres on deep learning, neural networks, reinforcement learning and human-centred AI, so that you can develop new models, influence AI policy and lead global work in automation and intelligent systems.',
    ],
    aboutImage: dcsAboutImage,
    aboutImageAlt: 'Computer science doctoral researchers collaborating with laptops',
    whyChooseTitle: 'Why choose the DCS in Artificial Intelligence',
    whyChooseItems: [
      'Applied technology research focus',
      '100% online for working professionals',
      'Mentorship from research-oriented faculty',
      'Dissertation relevant to real-world technology challenges',
      'High-impact curriculum with global relevance',
    ],
    outcomesTitle: 'Programme learning outcomes',
    outcomesItems: [
      'Conduct independent, original research in high-demand technology areas',
      'Apply AI, data science and IoT methods to real-world problems',
      'Publish in peer-reviewed journals or present at global conferences',
      'Lead strategic digital transformation initiatives',
      'Align ethical leadership with innovation and social impact',
      'Design secure, scalable technology solutions in fast-moving industries',
    ],
    curriculumTitle: 'Artificial Intelligence Curriculum',
    specialisationCreditsLabel: 'Artificial Intelligence Courses',
    careerEyebrow: 'Career pathways',
    careerTitle: 'Where The Artificial Intelligence DCS Can Lead',
    careerSubtitle:
      'Advanced research expertise and AI leadership for senior roles across AI research labs, technology firms, robotics companies and academia.',
    careerImage: dcsCareerImage,
    careerImageAlt: 'AI strategy leaders collaborating around laptops',
    careerRoles: [
      'AI Research Scientist / AI Systems Architect',
      'Chief AI Officer / VP of AI Strategy',
      'Business School Faculty or Academic Researcher in AI',
      'Corporate AI Ethics and Policy Advisor',
      'Director of Machine Learning, Robotics or Cognitive Computing',
    ],
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    heroTitle: 'Doctor of Computer Science – Cybersecurity',
    heroSubtitle:
      'Earn your cybersecurity doctorate online. Master threat intelligence, cloud defence architectures, cryptography and resilient enterprise governance.',
    aboutEyebrow: 'About the Cybersecurity programme',
    aboutTitle: 'Research That Secures Critical Systems',
    aboutParagraphs: [
      'A 60-credit, fully online, research-driven terminal degree for CISOs, security architects, and infrastructure leaders safeguarding global digital ecosystems.',
      'The Cybersecurity route focuses on zero-trust security, AI-assisted threat detection, cyber resilience policy, and cryptographic engineering.',
    ],
    aboutImage: dcsAboutImage,
    aboutImageAlt: 'Cybersecurity doctoral team reviewing security architecture',
    whyChooseTitle: 'Why choose the DCS in Cybersecurity',
    whyChooseItems: [
      'Applied cybersecurity research focus',
      '100% online for working security leaders',
      'Mentorship from research-oriented faculty',
      'Dissertation relevant to live threat & compliance challenges',
      'High-impact curriculum with global relevance',
    ],
    outcomesTitle: 'Programme learning outcomes',
    outcomesItems: [
      'Conduct independent, original research in enterprise cybersecurity domains',
      'Apply cryptographic, zero-trust and AI defence models to critical infrastructure',
      'Publish in peer-reviewed journals or present at security conferences',
      'Lead strategic cyber resilience transformation initiatives',
      'Align security ethics with privacy regulation and societal protection',
      'Design verifiable, fault-tolerant architectures across multi-cloud environments',
    ],
    curriculumTitle: 'Cybersecurity Curriculum',
    specialisationCreditsLabel: 'Cybersecurity Courses',
    careerEyebrow: 'Career pathways',
    careerTitle: 'Where The Cybersecurity DCS Can Lead',
    careerSubtitle:
      'Executive security research credentials for enterprise CISO leadership, critical infrastructure defence, and academia.',
    careerImage: dcsCareerImage,
    careerImageAlt: 'Security leaders discussing enterprise risk strategy',
    careerRoles: [
      'Chief Information Security Officer (CISO)',
      'Principal Security & Cryptography Systems Architect',
      'Cybersecurity Policy & Critical Infrastructure Advisor',
      'Computer Science Faculty or Security Lab Director',
      'VP of Cloud Trust, Threat Intelligence & Cyber Resilience',
    ],
  },
  {
    id: 'data-science',
    label: 'Data Science',
    heroTitle: 'Doctor of Computer Science – Data Science',
    heroSubtitle:
      'Earn your data science doctorate online. Advance statistical modelling, big data engineering, predictive intelligence and scalable analytics systems.',
    aboutEyebrow: 'About the Data Science programme',
    aboutTitle: 'Research That Turns Data Into Discovery',
    aboutParagraphs: [
      'A 60-credit, fully online, research-driven terminal degree for principal data scientists, analytics heads, and quantitative strategists.',
      'The Data Science route blends Bayesian inference, distributed data pipelines, causal analysis, and applied machine learning.',
    ],
    aboutImage: dcsAboutImage,
    aboutImageAlt: 'Data science researchers analysing enterprise data models',
    whyChooseTitle: 'Why choose the DCS in Data Science',
    whyChooseItems: [
      'Applied quantitative & statistical research focus',
      '100% online for working data leaders',
      'Mentorship from research-oriented faculty',
      'Dissertation relevant to enterprise data scale challenges',
      'High-impact curriculum with global relevance',
    ],
    outcomesTitle: 'Programme learning outcomes',
    outcomesItems: [
      'Conduct independent, original research in computational data science',
      'Apply statistical modelling and machine learning pipelines to complex datasets',
      'Publish empirical findings in peer-reviewed scientific venues',
      'Lead enterprise-wide data platform modernisation initiatives',
      'Align data governance and algorithmic fairness with ethical standards',
      'Design high-throughput analytics solutions across cloud-native stacks',
    ],
    curriculumTitle: 'Data Science Curriculum',
    specialisationCreditsLabel: 'Data Science Courses',
    careerEyebrow: 'Career pathways',
    careerTitle: 'Where The Data Science DCS Can Lead',
    careerSubtitle:
      'Advanced doctoral authority across data engineering leadership, quantitative advisory, and applied research.',
    careerImage: dcsCareerImage,
    careerImageAlt: 'Data leadership executives reviewing analytics insights',
    careerRoles: [
      'Chief Data Officer / VP of Enterprise Data Science',
      'Distinguished Data Scientist / Quantitative Architect',
      'Academic Researcher or Faculty in Applied Data Science',
      'Data Governance & Algorithmic Risk Policy Advisor',
      'Director of Predictive Analytics & Decision Intelligence',
    ],
  },
  {
    id: 'iot',
    label: 'Internet of Things (IoT)',
    heroTitle: 'Doctor of Computer Science – Internet of Things (IoT)',
    heroSubtitle:
      'Earn your IoT doctorate online. Architect connected edge intelligence, embedded sensor networks, digital twins and industrial automation.',
    aboutEyebrow: 'About the Internet of Things (IoT) programme',
    aboutTitle: 'Research That Connects Physical & Digital Worlds',
    aboutParagraphs: [
      'A 60-credit, fully online, research-driven terminal degree for hardware-software architects, industrial IoT directors, and embedded systems researchers.',
      'The Internet of Things route explores edge computing, low-power protocols, autonomous telemetry, and secure cyber-physical infrastructure.',
    ],
    aboutImage: dcsAboutImage,
    aboutImageAlt: 'Engineers designing edge computing and IoT architectures',
    whyChooseTitle: 'Why choose the DCS in Internet of Things (IoT)',
    whyChooseItems: [
      'Applied edge & cyber-physical systems research focus',
      '100% online for working engineering leaders',
      'Mentorship from research-oriented faculty',
      'Dissertation relevant to industrial and smart-infrastructure IoT',
      'High-impact curriculum with global relevance',
    ],
    outcomesTitle: 'Programme learning outcomes',
    outcomesItems: [
      'Conduct independent, original research in distributed edge and IoT systems',
      'Integrate real-time telemetry, AI inference and hardware protocols at scale',
      'Publish in peer-reviewed engineering journals or global symposia',
      'Lead strategic smart-manufacturing and connected-device transformations',
      'Align edge device security with industrial safety standards',
      'Design resilient cyber-physical architectures across global networks',
    ],
    curriculumTitle: 'Internet of Things (IoT) Curriculum',
    specialisationCreditsLabel: 'IoT Specialisation Courses',
    careerEyebrow: 'Career pathways',
    careerTitle: 'Where The IoT DCS Can Lead',
    careerSubtitle:
      'Senior engineering and research leadership across connected hardware, smart cities, robotics, and R&D centres.',
    careerImage: dcsCareerImage,
    careerImageAlt: 'IoT engineering leaders reviewing connected systems strategy',
    careerRoles: [
      'VP of IoT & Connected Systems Architecture',
      'Principal Cyber-Physical & Edge Systems Researcher',
      'Smart Infrastructure & Industrial Automation Director',
      'Computer Engineering Faculty or Connected Labs Director',
      'Director of Robotics Telemetry & Digital Twin Platforms',
    ],
  },
];

export const DCS_ADMISSIONS_AND_FEES = {
  eyebrow: 'Admissions',
  title: 'Entry Requirements',
  subtitle: 'What you need to apply for the DCS.',
  criteria: [
    {
      id: 'academic',
      label: 'Academic',
      text: "A Master's degree from an accredited institution. Computer Science or a related field is preferred; other disciplines are accepted.",
    },
    {
      id: 'gpa',
      label: 'GPA',
      text: 'Typically 3.0 on a 4.0 scale. A lower GPA may be considered where the rest of the profile is strong.',
    },
    {
      id: 'experience',
      label: 'Experience',
      text: 'At least 3 years of full-time professional experience, with a preference for 7 years in a managerial or leadership role.',
    },
    {
      id: 'english',
      label: 'English',
      text: 'TOEFL iBT 80, IELTS 6.5 or Duolingo 100. A letter confirming English-medium study or a university interview may be accepted instead.',
    },
  ],
  submitTitle: 'What to submit',
  submitItems: [
    'Online application form',
    'Official transcripts (degrees from outside the US need a credential evaluation)',
    'Personal statement or essay',
    'Two to three letters of recommendation',
    'Up-to-date résumé',
    'Interview, if requested',
    'Non-refundable application fee (waivers may be available)',
  ],
  directEntryTitle: "No Master's degree?",
  directEntryText:
    "Applicants without a Master's may be considered for direct admission with a recognised Bachelor's degree, all other doctoral requirements and proof of graduate-level ability, such as professional certifications, senior experience, published work, graduate coursework or a portfolio.",
  howToApplyTitle: 'How to apply',
  applySteps: [
    {
      step: '1',
      title: 'Admissions follow-up',
      description:
        'An admissions officer answers questions and guides you through the first requirements.',
    },
    {
      step: '2',
      title: 'Submit application',
      description:
        'Send the application form, transcripts and proof of English proficiency.',
    },
    {
      step: '3',
      title: 'Eligibility review',
      description:
        'The committee checks qualifications, experience and supporting documents.',
    },
    {
      step: '4',
      title: 'Academic decision',
      description:
        'The academic team approves, waitlists or declines. Declined applicants may appeal.',
    },
    {
      step: '5',
      title: 'Notification',
      description: 'You receive the decision by email, with next steps if accepted.',
    },
    {
      step: '6',
      title: 'Enrolment',
      description:
        'Sign the enrolment agreement and pay the deposit, typically applied to first-semester tuition.',
    },
  ],
  fees: {
    eyebrow: 'Fees',
    title: 'DCS Tuition',
    subtitle:
      'Estimate based on 60 credit hours. Final cost may vary with dissertation duration. A non-refundable application fee also applies.',
    totalLabel: 'Total estimated tuition',
    totalValue: 'USD 6,500 (approx.)',
    perCreditLabel: 'Per credit hour',
    perCreditValue: 'USD 108 (approx.)',
    supportTitle: 'Scholarships & payment support',
    supportItems: [
      'Merit scholarships',
      'Instalment plans',
      'Employer support',
    ],
  },
};

export const DCS_CAPABILITIES = {
  eyebrow: 'Capabilities',
  title: 'Skills & Tools',
  subtitle: 'What you build and work with during the programme.',
  skills: [
    'Applied AI & Deep Learning',
    'Cybersecurity Risk & Governance',
    'IoT & Smart System Design',
    'Quantum & Cognitive Computing',
    'Scholarly Publishing & Technical Writing',
    'Data-Driven Institutional Leadership',
    'Research & Technical Communication',
    'Innovation & Design Thinking',
  ],
  tools: [
    'TensorFlow',
    'PyTorch',
    'Python',
    'MATLAB',
    'Docker',
    'Kubernetes',
    'NVivo',
    'SIEM tools',
    'Blockchain frameworks',
  ],
};

export const DCS_UNIVERSITY_DARK = {
  eyebrow: 'The university',
  title: 'Why Florida Coastal University',
  subtitle: 'An online university based in Jacksonville, Florida.',
  cards: [
    {
      id: 'state-licensed',
      icon: 'target',
      title: 'State Licensed',
      description:
        'Provisionally licensed by the Florida Commission for Independent Education. Licensure does not constitute institutional accreditation.',
    },
    {
      id: 'affordable-tuition',
      icon: 'bolt',
      title: 'Affordable Tuition',
      description:
        'Designed for ambitious professionals. Merit scholarships, instalment plans and employer support available.',
    },
    {
      id: 'work-life-balance',
      icon: 'users',
      title: 'Work-Life-Study Balance',
      description: 'Learn at your own pace from anywhere in the world.',
    },
    {
      id: 'job-aligned',
      icon: 'book',
      title: 'Job-Aligned Curriculum',
      description: 'Built for practical impact and career transformation.',
    },
    {
      id: 'global-network',
      icon: 'globe',
      title: 'Global Network Access',
      description: 'Connect with peers, alumni and faculty across industries.',
    },
  ],
};

export const DCS_FAQS = [
  {
    id: 'dcs-ideal-for',
    question: 'Who is the DCS programme ideal for?',
    answer:
      'The Doctor of Computer Science (DCS) is designed for senior IT professionals, enterprise architects, technology founders, cybersecurity leaders, data scientists, and aspiring academic researchers seeking an applied terminal doctorate.',
  },
  {
    id: 'dcs-full-time-work',
    question: 'Can I work full-time while studying?',
    answer:
      'Yes. The 60-credit DCS is delivered 100% online with flexible synchronous and asynchronous scheduling built for working professionals.',
  },
  {
    id: 'dcs-standardised-test',
    question: 'Is a standardised test required?',
    answer:
      "No GRE or GMAT is required. Admissions evaluates your Master's degree (or qualifying Bachelor's pathway with senior technical experience), recommendations, statement of purpose, and English proficiency.",
  },
  {
    id: 'dcs-dissertation-support',
    question: 'Will I be supported in my dissertation?',
    answer:
      'Yes. You receive personalised faculty mentorship, seminar series feedback, proposal development guidance, and structured committee review from topic selection through defence.',
  },
  {
    id: 'dcs-international',
    question: 'Can international learners apply?',
    answer:
      'Yes. Working technology leaders worldwide are welcome to apply. Transcripts issued outside the US require a standard credential evaluation alongside TOEFL iBT 80, IELTS 6.5, Duolingo 100, or an equivalent English-medium verification.',
  },
];

export const DCS_FACULTY_COACHES = {
  eyebrow: 'Faculty',
  title: 'Meet the Academic Coaches',
  subtitle:
    'The programme is led by researchers and scholars in computing and emerging technologies.',
  leaders: [
    {
      initials: 'EB',
      photo: dcsCoachErnest,
      name: 'Dr. Ernest Bonat',
      role: 'PhD, Computer Software Engineering · AI & Data Science',
      bio: '28+ years in software engineering and education. A leader in AI, machine learning and programming, currently leading Data Science at George Fox University and running Python communities in Oregon.',
    },
    {
      initials: 'TF',
      photo: dcsCoachToni,
      name: 'Dr. Toni Farley',
      role: 'PhD, Computer Science · AI & Big Data',
      bio: 'AI and language processing expert with 20+ years in academia and industry. With a PhD and postdoctoral work in molecular medicine, leads innovation in cloud systems, cybersecurity and research mentorship.',
    },
  ],
};
