import sabalBanner from '../assets/sabal-banner.jpg';
import leaderRenePhoto from '../assets/sabal-leader-rene.jpg';
import leaderMilagrosPhoto from '../assets/sabal-leader-milagros.jpg';

export const SABAL_BASE_HERO = {
  universityName: 'SABAL UNIVERSITY',
  universityShort: 'SU',
  universityAccent: '#0f172a',
  programmeBadge: 'Bilingual Online US DBA',
  eyebrow: 'Sabal University · Doral, Florida',
  specialisationLabel: 'Choose your concentration',
  primaryLabel: 'Check Eligibility',
  secondaryLabel: 'Download Academic Catalog',
  thirdLabel: 'Book Consultation',
  bannerImage: sabalBanner,
  bannerAlt: 'Sabal University courtyard campus and executive doctoral scholars',
  meta: [
    { label: 'Country', value: 'United States' },
    { label: 'Format', value: 'Online' },
    { label: 'Credits', value: '60 Credit Hours' },
    { label: 'Programme Length', value: '24 Months (max. 36)' },
    { label: 'Language', value: 'English or Spanish' },
    { label: 'Intakes', value: 'Fall, Spring, Summer' },
    { label: 'Per Credit', value: 'USD 250' },
    { label: 'Application Fee', value: 'USD 150' },
  ],
};

const SABAL_THEORY_BLOCK = {
  value: '18',
  unit: 'Credits',
  label: 'Theory and Fundamentals',
  courses: [
    {
      code: 'BUS8000',
      title: 'High-Impact Project and Innovation Strategy',
      credits: '3 credits',
    },
    {
      code: 'BUS8100',
      title: 'Intellectual Property and Patent Management',
      credits: '3 credits',
    },
    {
      code: 'BUS8300',
      title: 'Seminar on Global Business Environments',
      credits: '3 credits',
    },
    {
      code: 'BUS8500',
      title: 'Strategic Management for Project Leaders',
      credits: '3 credits',
    },
    {
      code: 'BUS8600',
      title: 'Executive Leadership and Organisational Innovation',
      credits: '3 credits',
    },
    {
      code: 'BUS8700',
      title: 'Leadership Ethics and Corporate Social Responsibility',
      credits: '3 credits',
    },
  ],
};

const SABAL_METHODOLOGY_BLOCK = {
  value: '12',
  unit: 'Credits',
  label: 'Research Methodology',
  courses: [
    {
      code: 'RES8800',
      title: 'Advanced Applied Research Methods',
      credits: '3 credits',
    },
    {
      code: 'RES8810',
      title: 'Advanced Quantitative Research Design',
      credits: '3 credits',
    },
    {
      code: 'RES8820',
      title: 'Advanced Probability and Statistical Analysis',
      credits: '3 credits',
    },
    {
      code: 'RES8830',
      title: 'Operations Research and System Optimisation',
      credits: '3 credits',
    },
  ],
};

const SABAL_DISSERTATION_BLOCK = {
  value: '18',
  unit: 'Credits',
  label: 'Dissertation',
  courses: [
    {
      code: 'DIS9800',
      title: 'Dissertation I: Proposal Development',
      credits: '4 credits',
    },
    {
      code: 'DIS9810',
      title: 'Dissertation II: Theoretical Framework and Methodology Development',
      credits: '4 credits',
    },
    {
      code: 'DIS9820',
      title: 'Dissertation III: Data Collection and Analysis',
      credits: '4 credits',
    },
    {
      code: 'DIS9830',
      title: 'Dissertation IV: Dissertation Writing and Defence',
      credits: '6 credits',
    },
  ],
};

export const SABAL_CONCENTRATIONS = [
  {
    id: 'strategic-leadership',
    label: 'Strategic Leadership and Change',
    heroTitle: 'Doctor of Business Administration – Strategic Leadership and Change',
    heroSubtitle:
      'A terminal professional degree for executives, consultants and entrepreneurs who lead organisational transformation and technological innovation.',
    aboutEyebrow: 'About the Strategic Leadership and Change programme',
    aboutTitle: 'Management Science Meets Innovation',
    aboutParagraphs: [
      'A 60-credit programme that brings together management science, applied research and technological innovation, with an emphasis on evidence-based decisions, ethical leadership and strategic foresight during digital change.',
      'The Strategic Leadership and Change concentration covers transformation management, competitive advantage and the human dynamics of systemic change.',
    ],
    pillarsTitle: 'Key Concentration Highlights',
    pillars: [
      'Transformation management & organisational agility',
      'Competitive advantage through innovation science',
      'Human dynamics of systemic enterprise change',
      'Advanced talent strategy, negotiation & board influence',
    ],
    curriculumTitle: 'Strategic Leadership and Change Curriculum',
    curriculumBlocks: [
      SABAL_THEORY_BLOCK,
      SABAL_METHODOLOGY_BLOCK,
      {
        value: '12',
        unit: 'Credits',
        label: 'Strategic Leadership and Change',
        courses: [
          {
            code: 'LED9100',
            title: 'Corporate Strategy, Innovation, and Competitive Advantage',
            credits: '3 credits',
          },
          {
            code: 'LED9200',
            title: 'Leadership for Transformation and Systemic Change Management',
            credits: '3 credits',
          },
          {
            code: 'LED9300',
            title: 'Advanced Talent Management and Strategic Compensation',
            credits: '3 credits',
          },
          {
            code: 'LED9400',
            title: 'Negotiation, Power, and Influence in Complex Organisations',
            credits: '3 credits',
          },
        ],
      },
      SABAL_DISSERTATION_BLOCK,
    ],
  },
  {
    id: 'technological-innovation',
    label: 'Technological Innovation for Project Management',
    heroTitle:
      'Doctor of Business Administration – Technological Innovation for Project Management',
    heroSubtitle:
      'A terminal professional degree for executives, programme directors and technology leaders scaling innovation-driven portfolios.',
    aboutEyebrow:
      'About the Technological Innovation for Project Management programme',
    aboutTitle: 'Engineering Innovation at Executive Scale',
    aboutParagraphs: [
      'A 60-credit programme uniting project strategy, quantitative operations research, and emerging technology governance for senior programme leaders.',
      'The Technological Innovation for Project Management concentration equips you to orchestrate complex portfolios, Agile transformation, intellectual property strategy, and technology commercialisation.',
    ],
    pillarsTitle: 'Key Concentration Highlights',
    pillars: [
      'High-impact Agile project portfolio governance',
      'Technology commercialisation & IP asset management',
      'Quantitative risk modelling & systems optimisation',
      'Enterprise digital transformation project delivery',
    ],
    curriculumTitle: 'Technological Innovation for Project Management Curriculum',
    curriculumBlocks: [
      SABAL_THEORY_BLOCK,
      SABAL_METHODOLOGY_BLOCK,
      {
        value: '12',
        unit: 'Credits',
        label: 'Technological Innovation & Project Management',
        courses: [
          {
            code: 'TIP9100',
            title: 'Enterprise Agile Systems and Innovation Portfolio Governance',
            credits: '3 credits',
          },
          {
            code: 'TIP9200',
            title: 'Technology Commercialisation and Digital Product Strategy',
            credits: '3 credits',
          },
          {
            code: 'TIP9300',
            title: 'Data-Driven Project Risk, Analytics, and Quality Engineering',
            credits: '3 credits',
          },
          {
            code: 'TIP9400',
            title: 'Global R&D Management and Emerging Enterprise Platforms',
            credits: '3 credits',
          },
        ],
      },
      SABAL_DISSERTATION_BLOCK,
    ],
  },
];

export const SABAL_LANGUAGE_NOTICE =
  'Programmes are offered in English or Spanish. Completing a programme in a language other than English may reduce employability where English is required.';

export const SABAL_LEARNING_OUTCOMES = {
  eyebrow: 'Programme learning outcomes',
  title: 'Doctoral Competencies & Impact',
  subtitle:
    'Nine terminal competencies bridging applied management science, statistical modelling, and global leadership.',
  items: [
    'Combine strategic management and innovation science to solve complex business challenges, from concept to market',
    'Exercise transformational and ethical leadership that promotes agility, improvement and social responsibility',
    'Evaluate and solve complex managerial problems with evidence-based methods',
    'Design and conduct rigorous applied research using advanced quantitative and statistical models',
    'Use data mining, governance and monetisation for strategic advantage',
    'Lead high-impact, technology-driven projects with Agile frameworks',
    'Analyse global strategy and intellectual property to create sustainable competitive advantage',
    'Turn research findings into executive strategy with measurable impact',
    'Communicate research with executive-level clarity and lead global teams',
  ],
};

export const SABAL_UNIVERSITY_FACULTY = {
  eyebrow: 'University',
  title: 'University Leadership',
  subtitle:
    'Sabal does not publish which faculty members teach each programme.',
  leaders: [
    {
      initials: 'RA',
      photo: leaderRenePhoto,
      name: 'Rene Aguirre Bracho, PhD',
      role: 'President & Chancellor',
    },
    {
      initials: 'MH',
      photo: leaderMilagrosPhoto,
      name: 'Milagros Huaman Castro, PhD',
      role: 'Chief of Academic Affairs',
    },
  ],
  rosterTitle: 'University faculty',
  faculty: [
    'Angel Nava, PhD',
    'Bertha Silva Narvaste, PhD',
    'Carmen Vazquez, PhD',
    'Elsa Mora, PhD',
    'Emilia Marquez, PhD',
    'Grace Aquino, M.Sc.',
    'Jean Wong, PhD',
    'Jinett Matheus, PhD',
    'Juan Carlos Mavo, PhD',
    'Marco A. Gamez, M.Sc.',
    'Maria Gisela Escobar, PhD',
    'Marianela Luzardo, PhD',
    'Mario Molero, M.Sc.',
    'Maritza Torres, PhD',
    'Ovelio Hernandez, PhD',
    'Patricia Guillen, PhD',
    'Pavel Cendros, PhD',
    'Rafael Osorio, M.Sc.',
    'Reinaldo Mayol, M.Sc.',
    'Sabrina Gonzalez, PhD',
    'Solbey Morillo, PhD',
    'Wileidys Artigas, PhD',
    'Yrene Uribe Hernandez, PhD',
  ],
};

export const SABAL_ADMISSIONS_AND_FEES = {
  eyebrow: 'Admissions',
  title: 'Entry Requirements',
  subtitle: 'What you need to apply for the DBA.',
  criteria: [
    {
      id: 'academic',
      label: 'Academic',
      text: "A completed Master's degree, with official transcripts from that programme. Doctoral programmes do not accept transfer credits.",
    },
    {
      id: 'experience',
      label: 'Experience',
      text: 'At least 4 years of verifiable professional business experience.',
    },
    {
      id: 'english',
      label: 'English',
      text: 'TOEFL iBT 71+, IELTS 6.0+, Duolingo 100+ or PTE Academic 50+. Waivers apply, for example for U.S. college English composition or U.S. and Canadian (except Quebec) high school study.',
    },
    {
      id: 'spanish',
      label: 'Spanish',
      text: 'For programmes in Spanish, an institutional language assessment may be required if you cannot show college-level Spanish.',
    },
  ],
  submitTitle: 'What to submit',
  submitItems: [
    "Official Master's transcripts",
    'Government-issued photo identification',
    'Essay on how a doctorate supports your professional and career goals',
    'Certified English translation of any document not in English',
    'NACES or AICE credential evaluation for transcripts not in English',
    'Application fee',
  ],
  howToApplyTitle: 'How to apply',
  applySteps: [
    {
      step: '1',
      title: 'Submit your application',
      description: 'Choose your programme and complete the online form.',
    },
    {
      step: '2',
      title: 'Talk with an advisor',
      description: 'Admissions reviews your background and explains the documents you need.',
    },
    {
      step: '3',
      title: 'Send your documents',
      description:
        'Degree, identification, transcripts and language proof, with certified translations where needed.',
    },
    {
      step: '4',
      title: 'Register for your semester',
      description: 'Enrol during the registration period and start at the beginning of the semester.',
    },
  ],
  fees: {
    eyebrow: 'Fees',
    title: 'Sabal DBA Tuition',
    subtitle:
      'Rates from the 2026–2027 Academic Catalog. Other university fees apply and tuition is subject to change.',
    stats: [
      { label: 'Tuition per credit hour', value: 'USD 250' },
      {
        label: '60 credits × USD 250, before fees and textbooks',
        value: 'USD 15,000',
      },
      {
        label: 'Application fee (non-refundable under the refund policy)',
        value: 'USD 150',
      },
      {
        label: 'Textbooks for graduate programmes (bought separately)',
        value: 'About USD 1,200–1,700',
      },
    ],
    supportTitle: 'Payment options',
    supportItems: [
      'Pay in full when you sign the enrolment agreement',
      'Pay the application fee at signing and the balance before the start date',
      'Pay the application fee at signing and the balance by payment plan before graduation',
    ],
  },
};

export const SABAL_UNIVERSITY_BENEFITS = {
  eyebrow: 'The university',
  title: 'Why Sabal University',
  subtitle: 'A private university in Doral, Florida.',
  cards: [
    {
      id: 'state-licensed',
      title: 'State Licensed',
      description:
        'Licensed by the Florida Commission for Independent Education, Florida Department of Education, License #11494.',
    },
    {
      id: 'bilingual',
      title: 'English or Spanish',
      description: 'Programmes are delivered in both languages.',
    },
    {
      id: 'online-study',
      title: 'Online Study',
      description: "Courses run online across the year's three semesters.",
    },
    {
      id: 'working-pros',
      title: 'Working Professionals',
      description:
        'More than 50 certified professors, most of them also working in their fields.',
    },
  ],
};
