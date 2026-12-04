import eddHeroImage from '../assets/edd-hero.jpg';
import eddAboutImage from '../assets/edd-about.jpg';
import eddCareerImage from '../assets/edd-career.jpg';
import eddCoachCharles from '../assets/edd-coach-charles.jpg';
import eddCoachWesley from '../assets/edd-coach-wesley.jpg';
import eddCoachBrenda from '../assets/edd-coach-brenda.jpg';

export const EDD_HERO_DATA = {
  universityName: 'FLORIDA COASTAL UNIVERSITY',
  universityShort: 'FCU',
  universityAccent: '#0f172a',
  programmeBadge: 'Online Education Leadership Doctorate',
  eyebrow: 'Florida Coastal University',
  title: 'Doctor of Education Leadership (Ed.D.)',
  subtitle:
    'Empowering educators to lead change. Transform higher education through research-informed leadership.',
  primaryLabel: 'Check Eligibility',
  secondaryLabel: 'Download Brochure',
  thirdLabel: 'Book Consultation',
  bannerImage: eddHeroImage,
  bannerAlt: 'Higher education academic leader in modern university library',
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

export const EDD_KEY_HIGHLIGHTS = {
  eyebrow: 'Programme advantages',
  title: 'Key Highlights',
  subtitle:
    'A practice-focused online doctorate for higher education leaders, policymakers and scholars.',
  cards: [
    {
      id: 'fully-online',
      icon: 'globe',
      title: 'Fully Online',
      description: 'Global access, full-time or part-time.',
    },
    {
      id: 'education-leaders',
      icon: 'users',
      title: 'For Education Leaders',
      description: 'Built for higher education leaders, policymakers and scholars.',
    },
    {
      id: 'mentorship',
      icon: 'users',
      title: '1:1 Dissertation Mentorship',
      description: 'Guidance from U.S. faculty.',
    },
    {
      id: 'applied-research',
      icon: 'book',
      title: 'Applied Research',
      description: 'Focused on practical inquiry rather than theory alone.',
    },
    {
      id: 'electives',
      icon: 'target',
      title: 'Relevant Electives',
      description: 'Choose electives that match your leadership area.',
    },
    {
      id: 'flexible-programme',
      icon: 'bolt',
      title: '3-Year Flexible Programme',
      description: 'Work full-time while you complete it.',
    },
  ],
};

export const EDD_ABOUT_DUAL = {
  eyebrow: 'About the Ed.D. programme',
  title: 'Lead Change In Education',
  paragraphs: [
    'A 60-credit, 100% online terminal degree that develops transformative leadership in higher education, for academic administrators, policy advocates and institutional change agents.',
    'Focus areas include organisational leadership, higher education policy, curriculum innovation, data-informed decision-making and the ethics of academic leadership.',
  ],
  image: eddAboutImage,
  imageAlt: 'University leadership team collaborating on academic strategy',
  leftCard: {
    title: 'Why choose the Ed.D.',
    items: [
      'Focused on higher education leadership',
      '100% online and designed for working professionals',
      'Personalised research mentorship',
      'Aligned with real-world educational challenges',
      'Practical curriculum covering policy, leadership and innovation',
    ],
  },
  rightCard: {
    title: 'Programme learning outcomes',
    items: [
      'Lead transformational change in higher education systems',
      'Conduct and apply data-driven, evidence-based research',
      'Develop ethical and inclusive institutional leadership practices',
      'Shape policy and strategy for learner success and innovation',
      'Present and publish findings in academic and practitioner venues',
      'Design and lead strategic initiatives that improve higher education outcomes',
    ],
  },
};

export const EDD_CREDIT_BLOCKS = [
  { value: '30', unit: 'Credits', label: 'Core Courses' },
  { value: '18', unit: 'Credits', label: 'Elective Courses' },
  { value: '12', unit: 'Credits', label: 'Dissertation Research' },
];

export const EDD_DISSERTATION_PHASES = [
  {
    step: 1,
    tone: 'blue',
    eyebrow: 'STAGE 01',
    title: 'Proposal Development',
    description: 'Identify a pressing issue in higher education.',
  },
  {
    step: 2,
    tone: 'purple',
    eyebrow: 'STAGE 02',
    title: 'Seminar Series',
    description: 'Peer feedback and expert mentorship.',
  },
  {
    step: 3,
    tone: 'cyan',
    eyebrow: 'STAGE 03',
    title: 'Dissertation',
    description:
      'Carry out original, applied research, recommend evidence-based solutions and defend your work before a committee of academic leaders.',
  },
  {
    step: 4,
    tone: 'gold',
    eyebrow: 'STAGE 04',
    badge: 'Scholarly Impact',
    featured: true,
    title: 'Publication',
    description: 'Submit to a peer-reviewed academic or professional journal.',
  },
];

export const EDD_FACULTY = {
  eyebrow: 'Faculty',
  title: 'Meet the Academic Coaches',
  subtitle:
    'The programme is led by faculty with decades of experience in education and leadership.',
  leaders: [
    {
      initials: 'CM',
      photo: eddCoachCharles,
      name: 'Dr. Charles Massimo',
      role: 'PhD, Public Administration · Higher Education & Leadership',
      bio: 'Public administration scholar and university instructor with over 15 years in higher education, public policy, governance, research and institutional leadership.',
    },
    {
      initials: 'WR',
      photo: eddCoachWesley,
      name: 'Dr. Wesley Rangel',
      role: 'EdD, Organisational Change & Leadership · PMP',
      bio: 'USC graduate and PMP-certified educator with 10+ years of experience. A U.S. Marine veteran who designs leadership and HR courses with a focus on ethics, workforce planning and learner-centred teaching.',
    },
    {
      initials: 'BJ',
      photo: eddCoachBrenda,
      name: 'Dr. Brenda Jack',
      role: 'PhD, Leadership · Law & Human Resource Development',
      bio: 'Legal and HR expert with a PhD in Leadership, a former Crown Counsel and legislative drafter who brings legal precision, advocacy and a passion for justice to teaching.',
    },
  ],
};

export const EDD_CAREER_SPLIT = {
  eyebrow: 'Career pathways',
  title: 'Where The Ed.D. Can Lead',
  subtitle:
    'Advanced academic knowledge, research expertise and executive leadership skills for roles such as these.',
  image: eddCareerImage,
  imageAlt: 'University provosts and academic leaders planning institutional strategy',
  listTitle: 'Roles you can pursue',
  roles: [
    'Institutional Leadership: Provost, Dean, Department Chair',
    'Educational Policy: Director of Academic Affairs, Policy Analyst',
    'Curriculum Innovation: Director of Academic Programmes, Instructional Leader',
    'Research & Strategy: Institutional Research Director, Assessment Coordinator',
    'Learner Services: Director of Learner Success, VP of Enrolment Management',
    'Higher Education Consulting: Accreditation Specialist, Strategy Consultant',
  ],
};

export const EDD_ADMISSIONS_AND_FEES = {
  eyebrow: 'Admissions',
  title: 'Entry Requirements',
  subtitle: 'What you need to apply for the Ed.D.',
  criteria: [
    {
      id: 'academic',
      label: 'Academic',
      text: "A Master's degree from an accredited institution. Education, leadership or a closely related field is preferred; other disciplines are accepted.",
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
    title: 'Ed.D. Tuition',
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

export const EDD_CAPABILITIES = {
  eyebrow: 'Capabilities',
  title: 'Skills & Tools',
  subtitle: 'What you build and work with during the programme.',
  skills: [
    'Academic Governance & Policy Strategy',
    'Data-Driven Institutional Decision-Making',
    'Educational Innovation & Change Management',
    'Strategic Planning & Institutional Effectiveness',
    'Research Ethics & Dissemination',
    'Data-Driven Institutional Leadership',
    'Research & Technical Communication',
    'Innovation & Design Thinking',
  ],
  tools: [
    'NVivo / SPSS / Excel for data analysis',
    'Learning analytics dashboards',
    'Survey and assessment tools',
    'Research publication databases',
    'Project management systems',
  ],
};

export const EDD_FAQS = [
  {
    id: 'edd-online',
    question: 'Is this Ed.D. programme 100% online?',
    answer:
      'Yes. The 60-credit Doctor of Education Leadership (Ed.D.) is delivered 100% online with full-time and part-time study options tailored for working education executives and administrators.',
  },
  {
    id: 'edd-specialisations',
    question: 'Are specialisations available?',
    answer:
      'Alongside the 30-credit core leadership curriculum and 12-credit dissertation research, you complete 18 credits of relevant electives aligned with your institutional goals in policy, curriculum innovation, governance, or higher education strategy.',
  },
  {
    id: 'edd-teaching-exp',
    question: 'Is prior teaching experience required?',
    answer:
      'Prior classroom teaching experience is not mandatory. The programme welcomes academic administrators, policy analysts, institutional directors, student success leaders, and organisational change practitioners.',
  },
  {
    id: 'edd-gre-gmat',
    question: 'Do I need a GRE or GMAT?',
    answer:
      'No GRE or GMAT is required. Admissions evaluates your prior academic record, leadership experience, letters of recommendation, and personal statement holistically.',
  },
  {
    id: 'edd-dissertation-support',
    question: 'Will I receive support for my dissertation?',
    answer:
      'Yes. You receive 1:1 dissertation mentorship from U.S. faculty alongside a structured seminar series covering proposal development, peer feedback, research methodology, and defence preparation.',
  },
];
