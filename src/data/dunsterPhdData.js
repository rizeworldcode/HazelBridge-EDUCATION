import { DUNSTER_HERO_DATA, DUNSTER_QUALITY } from './dunsterDbaData';

export const DUNSTER_PHD_HERO = {
  ...DUNSTER_HERO_DATA,
  title: "Swiss Doctoral Research for the World's Next Thought Leaders",
  subtitle:
    'A PhD pathway designed for scholars and senior professionals committed to original knowledge contribution, academic distinction, and global intellectual impact — anchored in the Swiss tradition of precision and rigour.',
  meta: [
    { label: 'Country', value: 'Switzerland' },
    { label: 'Location', value: 'Zug' },
    { label: 'Delivery Mode', value: 'Online / Blended' },
    { label: 'Duration', value: '36–48 Months' },
    { label: 'Intake', value: 'Rolling' },
  ],
};

export const DUNSTER_PHD_SWISS_ADVANTAGE = {
  eyebrow: 'The Swiss advantage',
  title: 'Why Switzerland Changes Everything',
  subtitle:
    "Switzerland consistently ranks among the world's top nations for research output, academic rigour, and innovation — for reasons that define a doctoral credential's long-term value.",
  cards: [
    {
      id: 'gii',
      stat: '#1',
      title: 'Global Innovation Index',
      description:
        'Switzerland has led the Global Innovation Index for over a decade — producing research methodologies and institutional standards adopted by leading scholars worldwide.',
    },
    {
      id: 'tradition',
      stat: '200+',
      title: 'Years of Academic Tradition',
      description:
        'Swiss institutions are built on centuries of intellectual rigour, precision, and a culture of scholarly contribution — values embedded in every Dunster doctoral programme.',
    },
    {
      id: 'languages',
      stat: '4',
      title: 'National Languages',
      description:
        'A genuinely multilingual academic environment that mirrors global scholarship and business — uniquely suited to doctoral candidates from across the world.',
    },
    {
      id: 'research-hub',
      stat: 'Top 3',
      title: 'European Research Hub',
      description:
        'Home to ETH Zurich, IMD, University of Zurich, and a thriving private research ecosystem — Switzerland commands serious academic credibility globally.',
    },
  ],
  quote:
    '"A Swiss doctoral credential signals precision, rigour, and global intellectual standing — values that define how the world\'s leading institutions measure academic excellence."',
};

export const DUNSTER_PHD_COMPARISON = {
  eyebrow: 'The Swiss private model',
  title: 'The Dunster Difference',
  subtitle:
    'Why senior researchers and executives increasingly choose private Swiss business schools for doctoral study over traditional public institutions.',
  publicTitle: 'Public University',
  dunsterTitle: 'Dunster Business School',
  rows: [
    {
      aspect: 'Supervision Access',
      publicVal: 'Limited supervisor availability — large doctoral cohorts',
      dunsterVal: 'Dedicated specialist supervisor — regular one-to-one guidance',
    },
    {
      aspect: 'Research Scope',
      publicVal: 'Theoretical contribution emphasis — academic literature focus',
      dunsterVal:
        'Original scholarship with real-world application and academic contribution',
    },
    {
      aspect: 'Professional Relevance',
      publicVal: 'Scholarly publishing prioritised over applied outcomes',
      dunsterVal:
        'Research designed to generate professional, strategic, and scholarly impact',
    },
    {
      aspect: 'Flexibility',
      publicVal: 'Residency requirements and rigid timetables common',
      dunsterVal: 'Fully online — no residency requirement, zero career disruption',
    },
    {
      aspect: 'Industry Integration',
      publicVal: 'Faculty primarily academic — limited current industry exposure',
      dunsterVal:
        'Faculty with active industry engagement — research stays close to practice',
    },
    {
      aspect: 'Candidate Profile',
      publicVal: 'Predominantly full-time students or early-career researchers',
      dunsterVal:
        'Senior professionals, executives, and mid-career researchers',
    },
  ],
  autonomyNote:
    'Dunster Business School operates under Swiss institutional autonomy and is not bound by the Swiss Higher Education Act (HEdA), enabling independent, internationally accredited doctoral research programmes.',
  aboutEyebrow: 'About Dunster',
  aboutTitle: 'A Swiss Institution Built for Intellectual Ambition',
  aboutParagraphs: [
    "Dunster Business School is a private higher education institution incorporated in Switzerland (ID: CHE-206.619.191), headquartered in Zug — Switzerland's premier business canton and a globally connected centre of research and enterprise.",
    'The PhD pathway is built for independent researchers and accomplished professionals pursuing original theoretical and practical contributions under dedicated specialist supervision.',
    'Candidates collaborate across 18+ nationalities, supported by active practitioner-scholars who connect Swiss academic standards with global organisational and policy impact.',
  ],
  aboutStats: [
    { value: 'CHE-206', label: 'Swiss Registered' },
    { value: '18+', label: 'Nationalities' },
    { value: 'Zug', label: 'Canton' },
  ],
};

export const DUNSTER_PHD_ADVANTAGES = {
  eyebrow: 'Programme advantages',
  title: 'Why Scholars Choose Dunster',
  subtitle:
    'Six reasons researchers and senior professionals select a Swiss PhD over other doctoral pathways',
  cards: [
    {
      id: 'swiss-standards',
      icon: 'target',
      title: 'Swiss Academic Standards',
      description:
        'Accredited against European and global quality frameworks — your credential is independently verifiable and internationally respected.',
    },
    {
      id: 'original-research',
      icon: 'bolt',
      title: 'Original Research Culture',
      description:
        "The PhD demands a genuine contribution to knowledge. Dunster's research culture supports ambitious, original scholarship with expert guidance.",
    },
    {
      id: 'working-scholars',
      icon: 'users',
      title: 'Flexible for Working Scholars',
      description:
        'Fully online, part-time delivery enables doctoral research without interrupting professional or academic careers.',
    },
    {
      id: 'scholarly-network',
      icon: 'globe',
      title: 'International Scholarly Network',
      description:
        'Connect with a community of doctoral candidates and researchers across 18+ countries for genuine global academic collaboration.',
    },
    {
      id: 'specialist-supervision',
      icon: 'book',
      title: 'Specialist Supervision',
      description:
        'Supervisors are selected for expertise alignment with your specific research domain — not assigned by availability.',
    },
    {
      id: 'multilateral-recognition',
      icon: 'target',
      title: 'Multilateral Recognition',
      description:
        'QS 4-Star, EAHEA, QAHE, and ACBSP candidacy create a verifiable recognition profile respected by employers and institutions globally.',
    },
  ],
};

export const DUNSTER_PHD_QUALITY = {
  ...DUNSTER_QUALITY,
  subtitle:
    'A tiered framework of international quality assurance that validates your Dunster PhD credential across institutions and industries',
  flagship: [
    {
      id: 'qs-4',
      name: 'QS 4-Star Rating',
      description:
        'Awarded by Quacquarelli Symonds — one of the most prestigious global university rating systems, recognising teaching quality, research, and internationalisation.',
    },
    {
      id: 'eahea',
      name: 'EAHEA Accreditation',
      description:
        'European Association for Higher Education Advancement — full institutional accreditation and quality certification confirming Dunster meets the highest European academic standards.',
    },
    {
      id: 'qahe',
      name: 'QAHE Accreditation',
      description:
        'Full accreditation from the International Association for Quality Assurance in Pre-Tertiary & Higher Education — globally recognised across universities, research institutions, and professional bodies.',
    },
  ],
  candidacy: [
    {
      id: 'acbsp',
      name: 'ACBSP Candidate for Accreditation',
      description:
        'Recognised candidacy from the Accreditation Council for Business Schools and Programs — validating the business and management doctoral programme against internationally respected standards.',
    },
    {
      id: 'aacsb',
      name: 'AACSB Business Education Alliance Member',
      description:
        "The gold standard in business school accreditation, reflecting Dunster's commitment to quality research, faculty excellence, and doctoral student outcomes.",
    },
  ],
  frameworkSubtitle:
    'Each body plays a distinct role in ensuring your PhD carries lasting academic and professional credibility',
  frameworkCards: [
    {
      id: 'fw-eahea',
      badge: 'EAHEA',
      title: 'European Academic Validity',
      description:
        'Validates that your research and degree meet European higher education benchmarks — widely recognised by universities, employers, and professional bodies across Europe.',
    },
    {
      id: 'fw-qahe',
      badge: 'QAHE',
      title: 'Global Quality Assurance',
      description:
        'External review of academic governance, faculty standards, and doctoral process rigour. Provides independent verification of institutional quality to international stakeholders.',
    },
    {
      id: 'fw-acbsp',
      badge: 'ACBSP',
      title: 'Business Research Standards',
      description:
        'Signals that doctoral research in business and management meets globally recognised standards for academic quality — respected by 1,100+ member campuses worldwide.',
    },
    {
      id: 'fw-qs',
      badge: 'QS Stars',
      title: 'Research Visibility',
      description:
        'QS ratings are the benchmark employers and universities check first. A 4-Star rating places Dunster among institutions that command respect in academic and professional circles.',
    },
  ],
  ecosystemSubtitle:
    "Dunster's professional affiliations ensure PhD research stays relevant to the industries that shape the modern world",
  affiliations: [
    {
      id: 'acca',
      code: 'ACCA',
      name: 'Association of Chartered Certified Accountants',
      description:
        'Silver Learning Partner status. Financial governance and accountability frameworks enrich research in organisational strategy and management.',
    },
    {
      id: 'aws',
      code: 'AWS',
      name: 'Amazon Web Services',
      description:
        'Cloud computing and AI ecosystem. Grounds technology management research in the infrastructure and platforms transforming every industry.',
    },
    {
      id: 'pmi',
      code: 'PMI',
      name: 'Project Management Institute',
      description:
        'Global standards for programme and project research. Adds methodological structure to research in change management and complex systems.',
    },
    {
      id: 'comptia',
      code: 'CompTIA',
      name: 'Computing Technology Industry Association',
      description:
        'Technology industry validation. Supports doctoral research in digital transformation, cybersecurity, and information governance.',
    },
    {
      id: 'hrci',
      code: 'HRCI',
      name: 'Human Resource Certification Institute',
      description:
        'Global HR excellence standards. Provides professional validation for research into talent strategy, organisational behaviour, and people leadership.',
    },
  ],
};

export const DUNSTER_PHD_SPECIALISATIONS = {
  eyebrow: 'Research specialisations',
  title: 'PhD Research Areas',
  subtitle:
    'Choose a research domain where your professional expertise enables original scholarly contribution',
  items: [
    'Leadership & Organisational Theory',
    'Business Strategy & Competitive Intelligence',
    'Innovation, Technology & Society',
    'Entrepreneurship & New Venture Research',
    'Digital Transformation & AI Governance',
    'Global & Cross-Cultural Management',
    'Operations Research & Systems Thinking',
    'Organisational Behaviour & Change',
  ],
};

export const DUNSTER_PHD_JOURNEY = {
  eyebrow: 'From application to award',
  title: 'Your Doctoral Journey',
  subtitle: 'A structured, supervised pathway from first contact to doctoral graduation',
  steps: [
    {
      step: '01',
      tone: 'blue',
      eyebrow: 'STEP 01',
      title: 'Application & Eligibility Review',
      description:
        'Submit your academic credentials and professional background. Initial assessment and programme fit evaluation within 5 business days.',
    },
    {
      step: '02',
      tone: 'purple',
      eyebrow: 'STEP 02',
      title: 'Research Proposal Development',
      description:
        'Develop a structured research proposal including research questions, theoretical framework, and proposed methodology — supported by admissions faculty.',
    },
    {
      step: '03',
      tone: 'cyan',
      eyebrow: 'STEP 03',
      title: 'Supervisor Allocation',
      description:
        'Matched with a specialist supervisor whose expertise aligns with your research domain. Begin regular scheduled supervision sessions.',
    },
    {
      step: '04',
      tone: 'green',
      eyebrow: 'STEP 04',
      title: 'Literature Review & Methodology',
      description:
        'Conduct a systematic literature review and finalise your research design under supervisor guidance.',
    },
    {
      step: '05',
      tone: 'blue',
      eyebrow: 'STEP 05',
      title: 'Data Collection & Original Research',
      description:
        'Execute your research design — primary or secondary data collection, analysis, and interpretation.',
    },
    {
      step: '06',
      tone: 'purple',
      eyebrow: 'STEP 06',
      title: 'Dissertation Writing & Review',
      description:
        'Write, review, and refine your doctoral thesis — typically 70,000–90,000 words of original scholarly contribution.',
    },
    {
      step: '07',
      tone: 'gold',
      eyebrow: 'STEP 07',
      badge: 'Graduation',
      featured: true,
      title: 'Examination & Graduation',
      description:
        'External examination, viva voce defence, and award of the Doctor of Philosophy from Dunster Business School, Switzerland.',
    },
  ],
};

export const DUNSTER_PHD_CANDIDATES = {
  eyebrow: 'Ideal candidates',
  title: 'Who This Programme Is For',
  subtitle:
    'The Dunster PhD is designed for those who seek to make a lasting intellectual contribution — in academia, practice, or policy',
  tabs: [
    {
      id: 'researchers-academics',
      label: 'Researchers & academics',
      cards: [
        {
          id: 'research-scholar',
          icon: 'cap',
          title: 'Research scholar',
          description:
            'Pursue original scholarship in a flexible environment that supports independent, rigorous academic inquiry',
        },
        {
          id: 'academic-professional',
          icon: 'users',
          title: 'Academic professional',
          description:
            'Progress to senior faculty, research directorship, or professorial positions with a Swiss doctoral credential',
        },
      ],
    },
    {
      id: 'senior-professionals',
      label: 'Senior professionals',
      cards: [
        {
          id: 'exec-scholars',
          icon: 'user',
          title: 'Executive researchers',
          description:
            'Translate years of senior management insight into peer-reviewed scholarly work and strategic frameworks.',
        },
        {
          id: 'strategy-leads',
          icon: 'trend',
          title: 'Industry strategy directors',
          description:
            'Design original empirical investigations addressing complex organisational and market transformations.',
        },
      ],
    },
    {
      id: 'entrepreneurs-public',
      label: 'Entrepreneurs & public sector',
      cards: [
        {
          id: 'policy-researchers',
          icon: 'shield',
          title: 'Policy advisors & institutional leads',
          description:
            'Produce research that strengthens governance, public administration, and cross-border regulatory frameworks.',
        },
        {
          id: 'venture-founders',
          icon: 'building',
          title: 'Founders & advisory principals',
          description:
            'Establish independent intellectual authority backed by a Swiss doctoral credential.',
        },
      ],
    },
  ],
};

export const DUNSTER_PHD_OUTCOMES = {
  eyebrow: 'After your PhD',
  title: 'Graduate Outcomes',
  subtitle:
    'What a Dunster PhD enables — in academic, professional, and thought leadership terms',
  cards: [
    {
      id: 'thought-leadership',
      title: 'Thought Leadership',
      description:
        'Publish research, deliver keynotes, and become the definitive academic voice in your professional domain.',
    },
    {
      id: 'academic-advancement',
      title: 'Academic Advancement',
      description:
        'Qualify for professorial, associate professor, and research director roles at business schools worldwide.',
    },
    {
      id: 'consulting-authority',
      title: 'Consulting Authority',
      description:
        'Command premium engagements as an advisor, researcher, and independent scholar with doctoral standing.',
    },
    {
      id: 'board-credibility',
      title: 'Board-Level Credibility',
      description:
        'The PhD increasingly commands respect in board advisory and governance contexts, particularly in regulated industries.',
    },
    {
      id: 'research-capability',
      title: 'Research Capability',
      description:
        'Design rigorous research programmes that influence strategy, policy, and industry practice at the highest level.',
    },
    {
      id: 'global-influence',
      title: 'Global Influence',
      description:
        'Contribute to the international scholarly conversation — publications, citations, and collaborative research networks.',
    },
  ],
};

export const DUNSTER_PHD_ALUMNI = {
  eyebrow: 'Alumni voices',
  title: 'What Dunster Graduates Say',
  subtitle:
    'Researchers and executives who transformed their intellectual standing through Swiss doctoral education',
  cards: [
    {
      id: 'laksh-narayanan',
      name: 'Dr. Laksh Narayanan G.',
      initials: 'LN',
      role: 'Research Director, India',
      quote:
        'The Swiss credential changed how academic institutions and clients engage with my work. The rigour of the PhD process gave me tools I use every day in research.',
    },
    {
      id: 'gautam-kumar',
      name: 'Dr. Gautam Kumar',
      initials: 'GK',
      role: 'Associate Professor, Business University',
      quote:
        "Dunster's supervision model is exceptional. My supervisor challenged every assumption in my research — producing scholarship I'm genuinely proud of.",
    },
    {
      id: 'shiv-kumar-dadar',
      name: 'Dr. Shiv Kumar Dadar',
      initials: 'SD',
      role: 'Senior Policy Advisor, Government',
      quote:
        "My PhD research directly influenced national policy decisions. Dunster's applied research model made that possible in a way a purely theoretical programme never could have.",
    },
    {
      id: 'jeegnesh-trivedi',
      name: 'Dr. Jeegnesh Trivedi',
      initials: 'JT',
      role: 'Executive Consultant, Management Consulting',
      quote:
        'The international cohort was an education in itself. Collaborating with researchers from the Gulf, Africa, and Europe reshaped how I think about business problems.',
    },
    {
      id: 'asmed-boolaky',
      name: 'Dr. Asmed BOOLAKY',
      initials: 'AB',
      role: 'Dean of Research, Business School, Mauritius',
      quote:
        'I chose Dunster because of the QS rating and the EAHEA accreditation. Both are immediately recognised by the institutions I collaborate with globally.',
    },
    {
      id: 'hariraj-chouhan',
      name: 'Dr. Hariraj Chouhan',
      initials: 'HC',
      role: 'Founder & CEO, Technology Ventures',
      quote:
        "My dissertation became the foundation of our company's R&D strategy. The Swiss private model gave me freedom to research what actually matters — not just what gets published.",
    },
  ],
};

export const DUNSTER_PHD_CREDENTIALS = {
  eyebrow: 'Credentials',
  title: 'Your Doctoral Achievement',
  subtitle:
    'Official PhD credentials recognised globally for academic and professional advancement.',
  certificate: {
    certNo: 'Registry ID : CHE-206.619.191',
    date: 'Zug, Switzerland',
    university: 'Dunster Business School',
    certificateImage: '/certificates/dunster-phd.jpg',
    certificateAlt: 'Dunster Business School Ph.D sample certificate',
    location: 'Canton of Zug, Switzerland',
    recipient: 'Doctoral Scholar',
    degree: 'Doctor of Philosophy',
    conferralLine: 'with all the rights, honors and privileges thereunto pertaining.',
    dateLine: 'Awarded in Zug, Switzerland under institutional autonomy',
    leftSignatory: 'PRESIDENT OF THE SCHOOL',
    rightSignatory: 'DEAN OF DOCTORAL STUDIES',
    sealText: 'DUNSTER BUSINESS SCHOOL',
    caption: 'Official Dunster Business School PhD Certificate',
  },
  items: [
    'Doctor of Philosophy Degree',
    'Academic Transcript',
    'Thesis Completion Record',
    'Research Supervision Record',
    'Alumni Membership',
    'Graduation Eligibility',
  ],
};

export const DUNSTER_PHD_FAQS = [
  {
    id: 'degree',
    question: 'What degree will I receive upon completion?',
    answer:
      'Upon successful examination and viva voce defence of your dissertation, you are awarded the Doctor of Philosophy (PhD) by Dunster Business School, Zug, Switzerland.',
  },
  {
    id: 'international-recognition',
    question: 'Is the Dunster PhD recognised internationally?',
    answer:
      'Yes. Dunster holds a QS 4-Star rating, full EAHEA and QAHE accreditations, ACBSP candidacy, and AACSB Business Education Alliance membership, giving your credential strong multilateral credibility worldwide.',
  },
  {
    id: 'swiss-private-model',
    question:
      'What is the Swiss private model and how does it differ from a state university?',
    answer:
      'Dunster operates under Swiss institutional autonomy outside the Swiss Higher Education Act (HEdA), pairing Swiss academic rigour with dedicated one-to-one supervision, practitioner-engaged faculty, and fully online flexibility without residency requirements.',
  },
  {
    id: 'phd-vs-dba',
    question: 'How is a PhD different from a DBA?',
    answer:
      'The PhD focuses on original scholarly knowledge contribution, theoretical depth, and peer-reviewed academic or policy research, whereas the DBA emphasises applied executive problem-solving within an organisation.',
  },
  {
    id: 'duration',
    question: 'How long does the PhD take?',
    answer:
      'The PhD programme typically takes 36 to 48 months depending on your research complexity, empirical data collection, and thesis completion timeline.',
  },
  {
    id: 'while-working',
    question: 'Can I complete the PhD while working?',
    answer:
      'Yes. Delivery is fully online or blended with zero residency requirements so senior professionals, academics, and researchers can complete doctoral study without career interruption.',
  },
  {
    id: 'entry-requirements',
    question: 'What are the entry requirements?',
    answer:
      "Applicants typically hold a Master's degree (or equivalent) with strong research readiness and a clear preliminary research proposal.",
  },
  {
    id: 'research-process',
    question: 'What does the research process involve?',
    answer:
      'You progress from eligibility review and research proposal development into systematic literature review, methodology design, original data collection, writing a 70,000–90,000 word dissertation, and external viva voce examination.',
  },
  {
    id: 'dedicated-supervisor',
    question: 'Will I have a dedicated supervisor?',
    answer:
      'Yes. You are matched one-to-one with a specialist supervisor aligned with your specific research area for scheduled regular guidance throughout your candidacy.',
  },
  {
    id: 'gulf-asia',
    question: 'Is the PhD recognised in the Gulf and Asia?',
    answer:
      'Dunster attracts scholars across the UAE, Saudi Arabia, Qatar, India, Singapore, Mauritius, and Africa, with QS 4-Star, EAHEA, QAHE, and ACBSP candidacy supporting international employer and academic verification.',
  },
  {
    id: 'language',
    question: 'What language is the programme delivered in?',
    answer:
      'The Dunster PhD programme is delivered in English for an international cohort.',
  },
  {
    id: 'career-outcomes',
    question: 'What career outcomes can I expect after graduating?',
    answer:
      'Graduates advance into university faculty and research director posts, senior policy advisory roles, board governance, R&D leadership, and international thought leadership.',
  },
];
