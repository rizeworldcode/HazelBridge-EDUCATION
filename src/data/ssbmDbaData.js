import mentorErnest from '../assets/dcs-coach-ernest.jpg';
import mentorToni from '../assets/dcs-coach-toni.jpg';
import mentorBrenda from '../assets/edd-coach-brenda.jpg';
import mentorCharles from '../assets/edd-coach-charles.jpg';
import mentorWesley from '../assets/edd-coach-wesley.jpg';
import audienceLeaders from '../assets/dcs-career-team.jpg';
import audienceMentors from '../assets/dcs-research-collab.jpg';
import audienceVeterans from '../assets/edd-career.jpg';

export const SSBM_DBA_HERO = {
  badge: 'HAZELBRIDGE EDUCATION × UPGRAD',
  eyebrow: 'SSBM GENEVA · DOCTORATE · GLOBAL DBA',
  title: 'Global Doctor of Business Administration',
  subtitle:
    'Triple-accredited Swiss DBA designed for experienced leaders to produce original applied research, publish a book, and advance to boardroom and executive authority.',
  meta: [
    { label: 'DURATION', value: '36 Months' },
    { label: 'INSTITUTION', value: 'SSBM Geneva' },
    { icon: 'calendar', label: 'ADMISSION DEADLINE', value: '31 Jul 2026' },
  ],
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Enquire Now',
};

export const SSBM_DBA_HIGHLIGHTS = {
  eyebrow: 'WHY THIS PROGRAMME',
  title: 'Key Highlights',
  subtitle: 'What sets this dual-school executive programme apart.',
  cards: [
    {
      id: 'ssbm-book',
      icon: 'book',
      text: 'Release your Doctoral dissertation as a book',
    },
    {
      id: 'ssbm-ugc',
      icon: 'cap',
      text: 'Teach in UGC-recognised colleges in your free time',
    },
    {
      id: 'ssbm-nocode',
      icon: 'modules',
      text: 'Prototype and pilot your ideas with no-code platforms',
    },
    {
      id: 'ssbm-ip',
      icon: 'shield',
      text: 'Protect your ideas with solid IPs in 155 countries',
    },
    {
      id: 'ssbm-vc',
      icon: 'book',
      text: 'Pitch your ideas to real VCs with chequebooks',
    },
    {
      id: 'ssbm-pwc',
      icon: 'cap',
      text: 'Optional PwC Board Advisory Certification — board governance, ethics, finance, risk & stakeholder readiness',
    },
    {
      id: 'ssbm-accred',
      icon: 'users',
      text: 'Triple accreditation (EduQua, BAC, ACBSP) with 300+ graduates across a 75+ nationality network',
    },
  ],
};

export const SSBM_DBA_ACCREDITATION = {
  eyebrow: 'GLOBAL RECOGNITION',
  title: 'Accreditation & Global Recognition',
  subtitle: 'Independently recognised by leading accreditation bodies worldwide.',
  cards: [
    {
      id: 'ssbm-eduqua',
      badgeIcon: 'ribbon',
      title: 'Swiss Accreditation (EduQua)',
      description:
        "EduQua is Switzerland's official and premier accreditation body for continuing education.",
    },
    {
      id: 'ssbm-bac',
      badgeIcon: 'ribbon',
      title: 'British Accreditation (BAC)',
      description:
        "BAC is the UK's leading and official accreditation body for business education.",
    },
    {
      id: 'ssbm-acbsp',
      badgeIcon: 'ribbon',
      title: 'American Accreditation (ACBSP)',
      description:
        "ACBSP is America's premier accreditation body for business schools & programs worldwide.",
    },
    {
      id: 'ssbm-chea',
      badgeIcon: 'ribbon',
      title: 'CHEA Accredited',
      description:
        'The Council for Higher Education Accreditation (CHEA) is a United States organization of degree-granting colleges and universities.',
    },
    {
      id: 'ssbm-othm',
      badgeIcon: 'ribbon',
      title: 'OTHM Center',
      description:
        'SSBM Geneva is an authorized OTHM center — a UK-based Awarding Organisation approved and regulated by Ofqual.',
    },
    {
      id: 'ssbm-aacsb',
      badgeIcon: 'ribbon',
      title: 'AACSB Member',
      description:
        'Signifies a business school that has met the rigorous standards set by the Association to Advance Collegiate Schools of Business.',
    },
  ],
};

export const SSBM_DBA_AUDIENCE = {
  eyebrow: 'WHO IS THIS FOR',
  title: 'Designed For Rising & Established Leaders',
  subtitle:
    'Strategic, AI-ready, board-facing capabilities to accelerate enterprise impact.',
  cards: [
    {
      id: 'ssbm-unstoppable',
      photo: audienceLeaders,
      title: 'Unstoppable Leaders',
      description:
        'Those who go deeper to climb higher, and never stop creating business impact. A doctorate that equips executives with strategic depth and applied research expertise.',
    },
    {
      id: 'ssbm-mentors',
      photo: audienceMentors,
      title: 'Managerial Mentors',
      description:
        'Masters of their craft, eager to bring industry experience to classrooms — gaining both the expertise and doctoral credential to guide future leaders.',
    },
    {
      id: 'ssbm-veterans',
      photo: audienceVeterans,
      title: 'Independent Veterans',
      description:
        'Experienced professionals moving into independent & entrepreneurial roles, using the doctorate as a catalyst for advisory, consulting, and venture creation.',
    },
  ],
};

export const SSBM_DBA_CERTIFICATE = {
  eyebrow: 'CREDENTIAL',
  title: 'Your Dual-Institute Certificate',
  subtitle:
    'Receive the same world-class education and global recognition as on-campus doctorates without the need to relocate. Accredited by top Swiss, British and American agencies, plus an NSDC certification recognised by the Indian Ministry of Skill Development.',
  certificate: {
    kicker: 'CERTIFICATE OF COMPLETION',
    programName: 'Global Doctor of Business Administration',
    partners: 'SSBM Geneva',
    certificateImage: '/certificates/ssbm-global-dba.webp',
    certificateAlt:
      'SSBM Geneva Global Doctor of Business Administration sample certificate',
    singlePaper: true,
    paperVariant: 'ssbm',
    centerLogo: 'SSBM',
    centerSubLogo: 'SWISS SCHOOL OF BUSINESS AND MANAGEMENT GENEVA',
    recipientPlaceholder: 'John Wayne',
    completionLine: 'is awarded the degree of',
    shortProgram: 'GLOBAL DOCTOR OF BUSINESS ADMINISTRATION',
    jointText: 'in Cybersecurity Management · with Distinction',
    datePlaceholder: 'March, 2021',
    sealText: 'EDUQUA',
    signatories: [
      { name: 'Managing Director', role: 'SSBM Geneva' },
      { name: 'Academic Dean', role: 'Swiss School of Business & Management' },
    ],
  },
};

export const SSBM_DBA_CURRICULUM = {
  eyebrow: 'WHAT YOU WILL LEARN',
  title: 'Programme Curriculum',
  subtitle: 'Master the intersection of technology, AI, and business strategy.',
  modules: [
    {
      id: 'ssbm-m1',
      title: 'Research Methodology I',
      outcomes: [],
      deliverable: 'Deliverable · Concept Paper',
    },
    {
      id: 'ssbm-m2',
      title: 'Research Methodology II',
      outcomes: [
        'Quantitative and qualitative research designs for applied business problems',
        'Instrument design, statistical analysis, and scholarly literature critique',
      ],
      deliverable: 'Deliverable · Literature Review & Research Design',
    },
    {
      id: 'ssbm-m3',
      title: 'Research Proposal',
      outcomes: [
        'Refining methodology, data sources, and theoretical framework',
        'Presenting and defending the formal DBA research proposal',
      ],
      deliverable: 'Deliverable · Formal DBA Research Proposal',
    },
    {
      id: 'ssbm-m4',
      title: 'Thesis Writing',
      outcomes: [
        'Guided original dissertation research with SSBM doctoral faculty',
        'Empirical synthesis, book-publication option, and oral viva defence',
      ],
      deliverable: 'Deliverable · Final Doctoral Dissertation & Defence',
    },
  ],
};

export const SSBM_DBA_MENTORS = {
  eyebrow: 'MENTORS',
  title: 'Learn From the Best',
  subtitle: 'Faculty and academic leaders from IIIT-Bangalore and IIM Udaipur.',
  cards: [
    {
      id: 'hemant-palivela',
      photo: mentorErnest,
      name: 'Hemant Palivela',
      role: 'Instructor · PhD, Computer Engineering',
      institute: 'SSBM Geneva',
      bio: "Head of AI and Machine Learning at eClerx Services Ltd. Recognised among India's top 40 Data Scientists.",
    },
    {
      id: 'josip-burusic',
      photo: mentorCharles,
      name: 'Josip Burušić',
      role: 'Instructor · PhD',
      institute: 'SSBM Geneva',
      bio: 'A leading academic in education and human capital studies; Head of the Research Centre for Innovation and Knowledge Transfer.',
    },
    {
      id: 'hrvoje-volarevic',
      photo: mentorWesley,
      name: 'Hrvoje Volarević',
      role: 'Instructor · PhD, Faculty of Economics',
      institute: 'SSBM Geneva',
      bio: 'Over two decades of experience in finance and accounting. Senior Advisor at the Croatian National Bank.',
    },
    {
      id: 'derrald-stice',
      photo: mentorWesley,
      name: 'Derrald Stice',
      role: 'Instructor · PhD',
      institute: 'SSBM Geneva',
      bio: 'Associate Professor of Accounting at the University of Hong Kong (HKU), specialising in capital markets and financial reporting.',
    },
    {
      id: 'jaka-vadnjal',
      photo: mentorCharles,
      name: 'Jaka Vadnjal',
      role: 'Instructor · PhD',
      institute: 'SSBM Geneva',
      bio: 'Holds a Ph.D. from the University of Ljubljana and is an independent business consultant; served as senior advisor in entrepreneurship.',
    },
    {
      id: 'alex-asampong',
      photo: mentorErnest,
      name: 'Alex E. Asampong',
      role: 'Instructor · EDBA',
      institute: 'SSBM Geneva',
      bio: 'A seasoned educator and consultant based in the Netherlands, holding an Executive DBA and advising international leadership boards.',
    },
    {
      id: 'iva-buljubasic',
      photo: mentorToni,
      name: 'Iva Buljubašić',
      role: 'Instructor · PhD',
      institute: 'SSBM Geneva',
      bio: 'Assistant Professor at the Academy of Arts and Culture in Osijek, Department for Culture, Media, and Management.',
    },
    {
      id: 'david-annan',
      photo: mentorCharles,
      name: 'David Annan',
      role: 'Instructor · PhD, University of Fort Hare',
      institute: 'SSBM Geneva',
      bio: 'Holds a PhD in Development Studies (Economic Development) from the University of Fort Hare with deep research mentorship expertise.',
    },
    {
      id: 'anna-provodnikova',
      photo: mentorBrenda,
      name: 'Anna L. Provodnikova',
      role: 'Instructor · PhD',
      institute: 'SSBM Geneva',
      bio: 'A strategic management expert with a PhD and an MBA in Management from National Taiwan University of Science and Technology.',
    },
    {
      id: 'george-iatridis',
      photo: mentorErnest,
      name: 'George Iatridis',
      role: 'Instructor · PhD',
      institute: 'SSBM Geneva',
      bio: 'Professor of Accounting and Finance at the University of Thessaly, Greece, and a DBA thesis supervisor.',
    },
    {
      id: 'mario-silic',
      photo: mentorCharles,
      name: 'Mario Silic',
      role: 'Industry Expert · PhD, University of St Gallen, Switzerland',
      institute: 'SSBM Geneva',
      bio: 'A highly experienced global leader with 25+ years in IT management, project management, and systems innovation.',
    },
    {
      id: 'dario-silic',
      photo: mentorWesley,
      name: 'Dario Silic',
      role: 'Industry Expert · PhD, University of Lyon 2, France',
      institute: 'SSBM Geneva',
      bio: 'Chief Executive Officer of Bina-Istra d.d., a Croatian concessionaire within the French Bouygues Group.',
    },
    {
      id: 'andrea-patrucco',
      photo: mentorWesley,
      name: 'Andrea Patrucco',
      role: 'Industry Expert · PhD, Penn State, USA',
      institute: 'SSBM Geneva',
      bio: "Assistant Professor of Supply Chain Management at Florida International University's College of Business.",
    },
    {
      id: 'giacomo-marzi',
      photo: mentorErnest,
      name: 'Giacomo Marzi',
      role: 'Industry Expert · PhD, University of Lincoln, UK',
      institute: 'SSBM Geneva',
      bio: 'Associate Professor of Management at IMT School for Advanced Studies Lucca; advising applied innovation theses.',
    },
    {
      id: 'velimir-srica',
      photo: mentorCharles,
      name: 'Velimir Srića',
      role: 'Industry Expert · PhD, University of Zagreb',
      institute: 'SSBM Geneva',
      bio: 'Professor of Management at the University of Zagreb and a visiting professor at UCLA, holding a PhD in management.',
    },
  ],
};

export const SSBM_DBA_HOW_TO_APPLY = {
  eyebrow: 'GETTING STARTED',
  title: 'How to Apply',
  subtitle:
    "Bachelor's degree with minimum 5 years of experience, or a Master's degree.",
  steps: [
    {
      num: '1',
      tone: 'blue',
      title: 'Launch Your Application',
      description:
        'Fill out the application form, showcasing your work experience and educational background. Our admissions committee reviews your potential.',
    },
    {
      num: '2',
      tone: 'blue',
      title: 'Celebrate Your Offer',
      description:
        'If your application shines, you will receive an offer letter — the key to unlocking your doctoral journey.',
    },
    {
      num: '3',
      tone: 'blue',
      title: 'Secure Your Spot',
      description:
        'Reserve your doctoral seat with a deposit of INR 25,000 and begin your journey into research and innovation.',
    },
  ],
};

export const SSBM_DBA_DEEP_DIVE = {
  eyebrow: 'DEEP DIVE',
  title:
    'Why Global Doctor of Business Administration from SSBM Matters in 2026',
  items: [
    {
      id: 'ssbm-demand',
      icon: 'trend',
      title: 'Rising demand for research-driven business leaders',
      description:
        'In a world shaped by innovation, global markets, and data-driven decisions, senior leaders need more than experience to stay ahead. A Global DBA helps professionals build advanced business expertise that supports long-term growth and high-impact decisions.',
    },
    {
      id: 'ssbm-who',
      icon: 'users',
      title: 'Who should pursue this programme',
      description:
        'Experienced business leaders such as CEOs, CXOs, directors, senior managers, founders and professionals with 5–10+ years of experience in business, management, consulting, operations, finance, marketing, HR, technology or entrepreneurship, looking to advance into senior leadership roles.',
    },
    {
      id: 'ssbm-apart',
      icon: 'rocket',
      title: 'What sets this programme apart',
      description:
        'Triple accreditation from EduQua (Switzerland), BAC (UK) and ACBSP (USA), a fully online and flexible format built for working professionals, 19+ specializations, 1:1 thesis supervision, and an optional PwC Board Advisory Certification.',
    },
    {
      id: 'ssbm-impact',
      icon: 'briefcase',
      title: 'Career impact',
      description:
        'A globally accredited DBA opens doors to senior roles like CEO, CFO, Business Strategy Director, Senior Management Consultant and Professor, and can lead to opportunities beyond corporate roles — publishing your dissertation as a book, teaching, consulting independently, or pitching to investors.',
    },
  ],
};

export const SSBM_DBA_FAQS = [
  {
    id: 's-faq-1',
    question:
      'What specializations can I choose in the SSBM Doctor of Business Administration?',
    answer:
      'SSBM offers 19+ specialised tracks spanning Data Science, Cybersecurity Management, Finance, Healthcare Management, Human Resources, Global Business, Strategic Management, Technology Management, and Energy & Sustainability.',
  },
  {
    id: 's-faq-2',
    question:
      'Is the SSBM Doctor of Business Administration fully online and flexible?',
    answer:
      'Yes. Designed specifically for busy global executives, the programme is 100% online and self-paced with flexible live mentor check-ins and individualized thesis milestones.',
  },
  {
    id: 's-faq-3',
    question: 'What kind of faculty support and research resources do you get?',
    answer:
      'Scholars receive 1:1 thesis supervision from international SSBM doctoral mentors alongside structured research methodology courses, digital library databases, and peer concept-paper workshops.',
  },
  {
    id: 's-faq-4',
    question: 'What are the benefits of doing this DBA for my career?',
    answer:
      'Graduates qualify for executive roles such as CEO, CFO, Strategy Director, Board Advisor, Management Consultant, and University Faculty, while also gaining IP protection and book-publication opportunities.',
  },
  {
    id: 's-faq-5',
    question: 'How much do I pay to block my seat?',
    answer:
      'You can reserve your seat with a deposit of INR 25,000, adjusted directly against your tuition fee.',
  },
  {
    id: 's-faq-6',
    question: 'What is the programme fee?',
    answer:
      'Contact our HazelBridge Education admissions advisers for complete fee details, zero-cost EMI options, and corporate scholarship availability for the SSBM Global DBA.',
  },
  {
    id: 's-faq-7',
    question: 'What is the refund policy for this programme?',
    answer:
      'All tuition deposits and refund terms adhere to our transparent institutional cooling-off policy shared in writing within your official offer letter.',
  },
  {
    id: 's-faq-8',
    question: 'Who is this programme for?',
    answer:
      'Senior professionals, executives, founders, consultants, and aspiring academics with 5+ years of work experience seeking triple-accredited Swiss doctoral credentials.',
  },
  {
    id: 's-faq-9',
    question: 'What is the minimum eligibility for this programme?',
    answer:
      "A Bachelor's degree with a minimum of 5 years of experience, or a Master's degree.",
  },
  {
    id: 's-faq-10',
    question: 'What is the admission process?',
    answer:
      'Three quick steps: launch your application showcasing your education and work experience, receive your offer letter upon admissions committee review, and reserve your seat with an INR 25,000 deposit.',
  },
];
