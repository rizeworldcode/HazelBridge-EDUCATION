import mentorCharles from '../assets/edd-coach-charles.jpg';
import mentorErnest from '../assets/dcs-coach-ernest.jpg';
import mentorWesley from '../assets/edd-coach-wesley.jpg';
import mentorToni from '../assets/dcs-coach-toni.jpg';
import mentorBrenda from '../assets/edd-coach-brenda.jpg';
import audienceLeaders from '../assets/dcs-research-collab.jpg';
import audienceMentors from '../assets/edd-career.jpg';
import audienceVeterans from '../assets/dcs-career-team.jpg';

export const RUSHFORD_DBA_HERO = {
  badge: 'HAZELBRIDGE EDUCATION × UPGRAD',
  eyebrow: 'RUSHFORD BUSINESS SCHOOL, SWITZERLAND · DOCTORATE · TOP SELLING',
  title: 'Doctor of Business Administration (DBA)',
  subtitle:
    "Designed for professionals looking to elevate. It's a Doctorate that focuses on building strong business fundamentals and leadership skills, giving you a solid foundation before you begin your dissertation journey.",
  meta: [
    { label: 'DURATION', value: '36 Months' },
    {
      label: 'PROGRAMME FEE',
      value:
        'INR 4,50,000 (without immersion) · INR 6,50,000 (with immersion, INR 19,688/month)',
    },
    { label: 'RESERVE SEAT', value: 'INR 25,000' },
    { icon: 'calendar', label: 'ADMISSION DEADLINE', value: '31 Jul 2026' },
  ],
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Download Syllabus',
};

export const RUSHFORD_DBA_HIGHLIGHTS = {
  eyebrow: 'WHY THIS PROGRAMME',
  title: 'Key Highlights',
  subtitle: 'What sets this dual-school executive programme apart.',
  cards: [
    {
      id: 'rush-book',
      icon: 'book',
      text: 'Release your Doctoral dissertation as a book',
    },
    {
      id: 'rush-ugc',
      icon: 'cap',
      text: 'Teach in UGC-recognised colleges in your free time',
    },
    {
      id: 'rush-nocode',
      icon: 'modules',
      text: 'Prototype and pilot your ideas with no-code platforms',
    },
    {
      id: 'rush-ip',
      icon: 'shield',
      text: 'Protect your ideas with solid IPs in 155 countries',
    },
    {
      id: 'rush-vc',
      icon: 'book',
      text: 'Pitch your ideas to real VCs with chequebooks',
    },
    {
      id: 'rush-pwc',
      icon: 'cap',
      text: 'Optional PwC Board Advisory Certification add-on',
    },
    {
      id: 'rush-accred',
      icon: 'ribbon',
      text: 'Accredited by AACSB, EduQua & ACBSP — recognised by top agencies worldwide',
    },
  ],
};

export const RUSHFORD_DBA_ACCREDITATION = {
  eyebrow: 'GLOBAL RECOGNITION',
  title: 'Accreditation & Global Recognition',
  subtitle: 'Independently recognised by leading accreditation bodies worldwide.',
  cards: [
    {
      id: 'rush-aacsb',
      badgeCode: 'AACSB',
      title: 'AACSB Member',
      description:
        'Global education and business leaders association dedicated to advancing quality business education worldwide, demonstrating a commitment to educational excellence.',
    },
    {
      id: 'rush-eduqua',
      badgeCode: 'EDUQUA',
      title: 'EDUQUA Certified',
      description:
        "EduQua is Switzerland's official and premier accreditation body for continuing education.",
    },
    {
      id: 'rush-acbsp',
      badgeCode: 'ACBSP',
      title: 'ACBSP Membership',
      description:
        "ACBSP is America's premier accreditation body for business schools & programs worldwide.",
    },
    {
      id: 'rush-iacbe',
      badgeCode: 'IACBE',
      title: 'IACBE Educational Member',
      description:
        'IACBE ensures accountability among institutions by having them regularly assess and report on the quality of their business education.',
    },
    {
      id: 'rush-qs5',
      badgeCode: 'QS5',
      title: '5 Star QS Rating',
      description:
        'Rushford has received an overall 4 star rating in the world-renowned QS Star rating system, earning 5 stars in online learning and teaching.',
    },
    {
      id: 'rush-prme',
      badgeCode: 'PRME',
      title: 'UN PRME Member',
      description:
        "UN PRME membership signifies that Rushford's business education aligns with UN's principles for responsible management education.",
    },
  ],
};

export const RUSHFORD_DBA_CERTIFICATE = {
  eyebrow: 'CREDENTIAL',
  title: 'Your Dual-Institute Certificate',
  subtitle:
    'Receive the same world-class education and global recognition as on-campus doctorates without needing to relocate. Rushford is EduQua certified and holds memberships in renowned global bodies like BAC, AACSB and IACBE, plus an NSDC certification recognised by the Indian Ministry of Skill Development.',
  certificate: {
    kicker: 'CERTIFICATE OF COMPLETION',
    programName: 'Doctor of Business Administration (DBA)',
    partners: 'Rushford Business School',
    certificateImage: '/certificates/rushford-dba.webp',
    certificateAlt:
      'Rushford Business School Doctor of Business Administration (DBA) sample certificate',
    singlePaper: true,
    paperVariant: 'rushford',
    watermark: 'SAMPLE',
    centerLogo: 'Rushford Business School',
    recipientPlaceholder: 'Recipient Name',
    completionLine: 'the degree of',
    shortProgram:
      'Doctor of Business Administration (DBA) in International Business',
    sealText: 'RUSHFORD',
    signatories: [
      { name: 'Program Director', role: 'Rushford Business School' },
      { name: 'Chief Academic Officer', role: 'Lucerne, Switzerland' },
    ],
  },
};

export const RUSHFORD_DBA_AUDIENCE = {
  eyebrow: 'WHO IS THIS FOR',
  title: 'Designed For Rising & Established Leaders',
  subtitle:
    'Strategic, AI-ready, board-facing capabilities to accelerate enterprise impact.',
  cards: [
    {
      id: 'rush-unstoppable',
      photo: audienceLeaders,
      title: 'Unstoppable Leaders',
      description:
        'Those who go deeper to climb higher, and never stop creating business impact. A doctorate that equips executives with strategic depth and applied research expertise.',
    },
    {
      id: 'rush-mentors',
      photo: audienceMentors,
      title: 'Managerial Mentors',
      description:
        'Masters of their craft, eager to bring industry experience to classrooms — gaining both the expertise and doctoral credential to guide future leaders.',
    },
    {
      id: 'rush-veterans',
      photo: audienceVeterans,
      title: 'Independent Veterans',
      description:
        'Experienced professionals moving into independent & entrepreneurial roles, using the doctorate as a catalyst for advisory, consulting, and venture creation.',
    },
  ],
};

export const RUSHFORD_DBA_LEARNING_PATH = {
  eyebrow: 'LEARNING PATH',
  title: '4 Steps to Becoming an AI-First CTO',
  subtitle: 'From deep-tech mastery to boardroom-ready leadership.',
  steps: [
    {
      num: '1',
      title: 'Management Track — 6 Months',
      description:
        'Managerial skills, managerial economics, cutting-edge leadership, accounting for financial reporting, international business environment, and strategic management.',
    },
    {
      num: '2',
      title: 'Specialization Track — 6 Months',
      description:
        'Choose 6 courses from 10 specializations including General Management, Data Science, Marketing, Finance, Supply Chain, Big Data, International Business, HR, Healthcare and Sustainability.',
    },
    {
      num: '3',
      title: 'Research Track — 6 Months',
      description:
        'Research design, business statistics, qualitative and quantitative research methodology, report writing, and doctoral residency.',
    },
    {
      num: '4',
      title: 'Dissertation Phase — 18–24 Months',
      description:
        'Written proposal defense, reflection with supervisor, written dissertation, and oral defense.',
    },
  ],
};

export const RUSHFORD_DBA_CURRICULUM = {
  eyebrow: 'WHAT YOU WILL LEARN',
  title: 'Programme Curriculum',
  subtitle: 'Master the intersection of technology, AI, and business strategy.',
  defaultClosed: true,
  modules: [
    {
      id: 'rush-track-1',
      tag: 'Track 1',
      duration: '6 Months',
      title: 'Management Track',
      outcomes: [
        'Managerial skills, managerial economics, and cutting-edge executive leadership',
        'Accounting for financial reporting and international business environments',
        'Strategic management foundations for senior decision-makers',
      ],
    },
    {
      id: 'rush-track-2',
      tag: 'Track 2',
      duration: '6 Months',
      title: 'Specialization Track',
      outcomes: [
        'Choose 6 courses from 10 specializations including General Management, Data Science, Marketing, Finance, Supply Chain, and Big Data',
        'Includes International Business, Human Resources, Healthcare, and Sustainability tracks',
      ],
    },
    {
      id: 'rush-track-3',
      tag: 'Track 3',
      duration: '6 Months',
      title: 'Research Track',
      outcomes: [
        'Research design, applied business statistics, and scholarly report writing',
        'Qualitative and quantitative research methodology plus doctoral residency',
      ],
    },
    {
      id: 'rush-track-4',
      tag: 'Track 4',
      duration: '18–24 Months',
      title: 'Dissertation Phase',
      outcomes: [
        'Written research proposal defense and regular reflection with your thesis supervisor',
        'Original written DBA dissertation and final oral defense before the academic panel',
      ],
      deliverable: 'Deliverable · Written Doctoral Dissertation & Oral Defense',
    },
  ],
};

export const RUSHFORD_DBA_MENTORS = {
  eyebrow: 'MENTORS',
  title: 'Learn From the Best',
  subtitle: 'Faculty and academic leaders from IIIT-Bangalore and IIM Udaipur.',
  cards: [
    {
      id: 'michael-epping',
      photo: mentorCharles,
      name: 'Dr. Michael Epping',
      role: 'Director, Finance2stay GmbH',
      institute: 'Rushford Business School',
      bio: 'A seasoned finance professional and educator with over 30 years of experience in capital budgeting and corporate financial strategy.',
    },
    {
      id: 'tufail-syed',
      photo: mentorErnest,
      name: 'Dr. Tufail Syed',
      role: 'Founder and President, Rushford',
      institute: 'Rushford Business School',
      bio: 'A seasoned management professional with decades of experience in clinical medicine, healthcare leadership, and Swiss higher education.',
    },
    {
      id: 'ahmad-albattat',
      photo: mentorWesley,
      squarePhoto: true,
      name: 'Dr. Ahmad Albattat',
      role: 'Visiting Professor, Rushford Business School',
      institute: 'Rushford Business School',
      bio: 'Associate Professor and Program Leader at the School of Global Hospitality and Tourism, Asia Pacific University, advising doctoral theses.',
    },
    {
      id: 'bradley-joblin',
      photo: mentorErnest,
      name: 'Dr. Bradley Joblin',
      role: 'Clinical Development Strategy Advisor',
      institute: 'Rushford Business School',
      bio: 'A clinical development specialist with 20 years of experience in early-phase study design and clinical strategy.',
    },
    {
      id: 'flavio-gazzani',
      photo: mentorCharles,
      name: 'Dr. Flavio Gazzani',
      role: 'Senior Research Associate',
      institute: 'Rushford Business School',
      bio: 'An expert in climate change adaptation, energy economics, and environmental taxation, with global advisory impact.',
    },
    {
      id: 'kanika-gupta',
      photo: mentorToni,
      name: 'Dr. Kanika Gupta',
      role: 'Chief Academic Officer, Rushford',
      institute: 'Rushford Business School',
      bio: 'An academician and researcher with two decades of experience in online education, accreditations, and academic excellence.',
    },
  ],
};

export const RUSHFORD_DBA_ALUMNI = {
  eyebrow: 'ALUMNI VOICES',
  title: 'Hear From Our Learners',
  subtitle: 'Real professionals, real outcomes.',
  cards: [
    {
      id: 'sameer-gaikwad',
      photo: mentorErnest,
      name: 'Sameer Gaikwad',
      role: 'CEO, IITL Group',
      bio: 'Former SVP - YES Bank | Former AVP - HDFC Bank | Former Project Manager - Godrej & Boyce',
      hideShowMore: true,
    },
    {
      id: 'amit-kumar-das',
      photo: mentorWesley,
      name: 'Amit Kumar Das',
      role: 'VP, Mindlance',
      bio: 'Former Global IT Operations Manager - McAfee | Former IT Leader - Tata Consultancy Services',
      hideShowMore: true,
    },
    {
      id: 'bhanuprabha-a',
      photo: mentorBrenda,
      name: 'Bhanuprabha A',
      role: 'AVP, JP Morgan Chase & Co',
      bio: 'Former Project Manager - Société Générale | Former Manager - Sunstream | Regional Operations Head - First Data Corporation',
      hideShowMore: true,
    },
    {
      id: 'gaurav-sharma-rush',
      photo: mentorCharles,
      name: 'Gaurav Sharma',
      role: 'Head of Credit, Mercedes-Benz',
      bio: 'Former VP & Compliance Officer - Daimler | VP - VE Commercial Vehicles | Former Territory Sales Manager - Maruti Suzuki',
      hideShowMore: true,
    },
    {
      id: 'jagdamba-prasad',
      photo: mentorErnest,
      name: 'Jagdamba Prasad',
      role: 'Former GM, JSW Foundation',
      bio: 'Director - Wadhwani AI | Former Dy General Manager - Ambuja Cement Foundation | Former Programme Director - Reliance',
      hideShowMore: true,
    },
    {
      id: 'muralidhar-gumma',
      photo: mentorWesley,
      name: 'Muralidhar Gumma',
      role: 'Director, Consulting, Altair',
      bio: 'Former Module Lead - Creative Synergies Group | Former Consultant CAE Engineer - Altran Technologies | Former Project Engineer - Wipro',
      hideShowMore: true,
    },
    {
      id: 'vivekanandhan-k',
      photo: mentorCharles,
      name: 'Vivekanandhan K',
      role: 'Managing Director, Faraday',
      bio: 'CEO - Farazon Manufacturing | Founder - Farazon Software | Experienced in Product Development & Business Innovation',
      hideShowMore: true,
    },
  ],
};

export const RUSHFORD_DBA_HOW_TO_APPLY = {
  eyebrow: 'GETTING STARTED',
  title: 'How to Apply',
  subtitle:
    "Master's degree (or equivalent), or Bachelor's degree with 3 years of work experience.",
  steps: [
    {
      num: '1',
      tone: 'blue',
      title: 'Submit Application',
      description:
        'Submit your application per Rushford Business School DBA eligibility criteria.',
    },
    {
      num: '2',
      tone: 'blue',
      title: 'Receive Offer Letter',
      description:
        'Upon applying, you will receive an offer letter if you are shortlisted.',
    },
    {
      num: '3',
      tone: 'blue',
      title: 'Reserve Your Seat',
      description:
        'Reserve your programme spot by paying the block amount of INR 25,000 and start your course.',
    },
  ],
};

export const RUSHFORD_DBA_DEEP_DIVE = {
  eyebrow: 'DEEP DIVE',
  title:
    'Why a Doctor of Business Administration Degree from Rushford Business School Matters in 2026',
  items: [
    {
      id: 'rush-demand',
      icon: 'trend',
      title: 'Growing demand for strategic leaders',
      description:
        'As companies adopt AI-driven systems, global business models, and data-powered decision-making, leaders are expected to think beyond traditional management, understanding strategy, innovation, research, and digital transformation at the highest level.',
    },
    {
      id: 'rush-who',
      icon: 'users',
      title: 'Who should pursue this programme',
      description:
        'Senior professionals in leadership roles (CEO, COO, Director, GM, Strategy Leader); experienced managers with 8+ years in business, consulting, finance, marketing, operations, supply chain or HR; and experts who want to combine practical experience with academic depth.',
    },
    {
      id: 'rush-apart',
      icon: 'rocket',
      title: 'What sets this programme apart',
      description:
        'EduQua-certified with AACSB, ACBSP and IACBE affiliations, 10 specializations (the most specialized DBA for leaders), an optional 3-day business immersion in Dubai, and an optional PwC Board Advisory Certification.',
    },
    {
      id: 'rush-impact',
      icon: 'briefcase',
      title: 'Career impact',
      description:
        'Graduates move into roles such as Chief Financial Officer (INR 57L), Chief Executive Officer (INR 50.9L), Human Resources Director (INR 49.8L), Chief Operating Officer (INR 37.8L), and Management Consultant (INR 27.3L).',
    },
  ],
};

export const RUSHFORD_DBA_FAQS = [
  {
    id: 'rush-faq-1',
    question: 'Is the Rushford DBA a government-accredited degree?',
    answer:
      "Rushford Business School in Switzerland holds EduQua certification (Switzerland's official quality mark) alongside international accreditations/memberships including ACBSP, IACBE, AACSB, and a 5-Star QS rating in online learning & teaching.",
  },
  {
    id: 'rush-faq-2',
    question:
      'Is the DBA offered by Rushford Business School a recognized Swiss degree?',
    answer:
      'Yes. Awarded from Lucerne, Switzerland, Rushford Business School’s DBA follows Swiss quality standards (EduQua) and is internationally aligned with NSDC recognition for Indian learners.',
  },
  {
    id: 'rush-faq-3',
    question: 'How much do I pay to block my seat?',
    answer:
      'You reserve your cohort spot with a seat-block deposit of INR 25,000, adjusted directly against your tuition fee.',
  },
  {
    id: 'rush-faq-4',
    question: 'What is the refund policy for this programme?',
    answer:
      'All tuition deposits and refunds follow Rushford Business School and upGrad’s documented institutional cooling-off and refund terms included in your formal offer letter.',
  },
  {
    id: 'rush-faq-5',
    question:
      'What are the key components and specialised areas covered in the DBA course?',
    answer:
      'The curriculum combines Management Track, Specialization Track (choose 6 courses from 10 fields including General Management, Data Science, Marketing, Finance, Supply Chain, Big Data, International Business, HR, Healthcare, and Sustainability), Research Track, and Dissertation Phase.',
  },
  {
    id: 'rush-faq-6',
    question:
      'What are the structure and advantages of pursuing this doctorate from Rushford?',
    answer:
      'The 36-month four-stage model builds business foundations before thesis execution, pairs candidates with 1:1 Swiss and global supervisors, offers an optional 3-day Dubai immersion, and includes book-publication & VC pitching support.',
  },
  {
    id: 'rush-faq-7',
    question: 'How does the online format suit working professionals?',
    answer:
      'Delivered asynchronously and synchronously online with flexible weekend mentorship check-ins, full-time executives can pursue the doctorate alongside C-suite or senior responsibilities.',
  },
  {
    id: 'rush-faq-8',
    question: 'Does the program include a dissertation?',
    answer:
      'Yes. In Track 4 (Dissertation Phase, 18–24 months), candidates defend a written research proposal, work closely with an assigned doctoral supervisor, submit an original written thesis, and complete an oral defence.',
  },
  {
    id: 'rush-faq-9',
    question: 'Does the program offer ECTS credits?',
    answer:
      'Yes. Structured under the European Credit Transfer and Accumulation System (ECTS), courses and doctoral research carry internationally portable academic credits.',
  },
  {
    id: 'rush-faq-10',
    question:
      'For how long can I access live session recordings on the platform?',
    answer:
      'Learners receive continuous portal access to session recordings, research toolkits, and digital library materials throughout the programme per upGrad & Rushford terms.',
  },
];
