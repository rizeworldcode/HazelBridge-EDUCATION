export const ALL_DBA_DATA = {
  hero: {
    eyebrow: 'DOCTORAL PROGRAMS',
    title: 'Doctor of Business Administration',
    subtitle:
      'The highest professional doctorate in business. Original research contribution, global recognition, and executive advancement for experienced leaders.',
    primaryLabel: 'Book Consultation',
    secondaryLabel: 'View All Pathways',
  },
  directory: {
    introEyebrow: 'GLOBAL PARTNERSHIPS',
    introTitle: 'Choose Your DBA University',
    introSubtitle:
      'Study with internationally accredited universities recognized across 150+ countries. No pricing shown here — explore individual universities for tuition and payment plans.',
    title: 'Choose Your University',
    subtitle:
      'Premium doctoral programmes from globally recognized institutions. Each pathway offers distinct academic excellence and international positioning.',
    cards: [
      {
        id: 'lsmt-dba',
        name: 'London School of Management and Technology',
        country: 'UK',
        brandShort: 'LSMT',
        brandSub: 'London · United Kingdom',
        brandColor: '#92400e',
        brandBorder: 'rgba(146, 64, 14, 0.22)',
        brandTint: 'rgba(146, 64, 14, 0.06)',
        crestType: 'ribbon',
        description:
          'The London School of Management and Technology offers a cutting-edge Doctor of Business Administration programme designed for executive decision-makers.',
        specs: [
          { label: 'DURATION', value: '24-48 months' },
          { label: 'LEARNING FORMAT', value: 'Online, Hybrid' },
          { label: 'RECOGNITION', value: '2+ Bodies' },
        ],
        tags: ['Global Network', 'Research Focused'],
        targetPage: 'lsmt-dba',
      },
      {
        id: 'kennedy-dba',
        name: 'Kennedy University',
        country: 'USA',
        brandShort: 'KENNEDY',
        brandSub: 'Kennedy University',
        brandColor: '#166534',
        brandBorder: 'rgba(22, 101, 52, 0.22)',
        brandTint: 'rgba(22, 101, 52, 0.06)',
        crestType: 'ribbon',
        description:
          "Kennedy University's Doctor of Business Administration programme combines rigorous academic scholarship with practical executive application.",
        specs: [
          { label: 'DURATION', value: '24-48 months' },
          { label: 'LEARNING FORMAT', value: 'Online, Part-Time' },
          { label: 'RECOGNITION', value: '3+ Bodies' },
        ],
        tags: ['Global Network', 'Research Focused'],
        targetPage: 'kennedy-dba',
      },
      {
        id: 'dunster-dba',
        name: 'Dunster Business School',
        country: 'UK',
        brandShort: 'DUNSTER',
        brandSub: 'Dunster Business School',
        brandColor: '#b91c1c',
        brandBorder: 'rgba(185, 28, 28, 0.22)',
        brandTint: 'rgba(185, 28, 28, 0.06)',
        crestType: 'shield',
        description:
          "Dunster Business School's Doctor of Business Administration is one of the most respected programmes in the UK, tailored for senior executives.",
        specs: [
          { label: 'DURATION', value: '18-36 months' },
          { label: 'LEARNING FORMAT', value: 'Full-Time, Part-Time' },
          { label: 'RECOGNITION', value: '2+ Bodies' },
        ],
        tags: ['Global Network', 'Research Focused'],
        targetPage: 'dunster-dba',
      },
      {
        id: 'eimt-dba',
        name: 'European Institute of Management and Technology',
        country: 'Switzerland',
        brandShort: 'EIMT',
        brandSub: 'Switzerland',
        brandColor: '#1e3a8a',
        brandBorder: 'rgba(30, 58, 138, 0.22)',
        brandTint: 'rgba(30, 58, 138, 0.06)',
        crestType: 'shield',
        description:
          "EIMT's Doctor of Business Administration programme uniquely positions technology-aware leadership within European executive education.",
        specs: [
          { label: 'DURATION', value: '36-60 months' },
          { label: 'LEARNING FORMAT', value: '100% Online' },
          { label: 'RECOGNITION', value: '2+ Bodies' },
        ],
        tags: ['Global Network', 'Research Focused'],
        targetPage: 'eimt-dba',
      },
      {
        id: 'birchwood-dba',
        name: 'Birchwood University',
        country: 'United States',
        brandShort: 'BIRCHWOOD',
        brandSub: 'Birchwood University',
        brandColor: '#7f1d1d',
        brandBorder: 'rgba(127, 29, 29, 0.22)',
        brandTint: 'rgba(127, 29, 29, 0.06)',
        crestType: 'ribbon',
        description:
          "Birchwood University's Doctor of Business Administration is an accelerated 2-year programme designed for experienced business leaders.",
        specs: [
          { label: 'DURATION', value: '24 months' },
          { label: 'LEARNING FORMAT', value: '100% Online' },
          { label: 'RECOGNITION', value: '1+ Bodies' },
        ],
        tags: ['Global Network', 'Research Focused'],
        targetPage: 'birchwood-dba',
      },
    ],
  },
  comparison: {
    eyebrow: 'UNDERSTAND THE DIFFERENCE',
    title: 'DBA vs MBA: Choose Your Path',
    subtitle:
      "Both are prestigious business qualifications. Here's how they compare.",
    cards: [
      {
        id: 'mba',
        title: 'MBA',
        subtitle: 'Master of Business Administration',
        highlighted: false,
        points: [
          'General business knowledge',
          'Leadership and management skills',
          'Professional development focus',
          'Typically 1-2 years',
          "Master's degree credential",
        ],
      },
      {
        id: 'dba',
        title: 'DBA',
        subtitle: 'Doctor of Business Administration',
        highlighted: true,
        points: [
          'Original research contribution',
          'Thought leadership and expertise',
          'Academic recognition globally',
          'Typically 2-4 years',
          'Doctoral degree credential ("Dr.")',
        ],
      },
    ],
  },
  specializations: {
    eyebrow: 'RESEARCH FOCUS',
    title: 'DBA Research Specializations',
    subtitle:
      'Choose a research area aligned with your professional interests and career goals.',
    cards: [
      {
        id: 'strategic-management',
        title: 'Strategic Management',
        description:
          'Business strategy, competitive advantage, and strategic planning',
        themes: [
          'Competitive strategy formulation',
          'Digital transformation strategy',
          'Organizational strategic positioning',
        ],
        industries: ['Technology', 'Finance', 'Manufacturing', 'Retail'],
      },
      {
        id: 'finance-investment',
        title: 'Finance & Investment',
        description:
          'Corporate finance, investment strategy, and financial management',
        themes: [
          'Capital structure decisions',
          'Investment valuation models',
          'Financial risk management',
        ],
        industries: [
          'Banking',
          'Investment Management',
          'Corporate Finance',
          'Insurance',
        ],
      },
      {
        id: 'marketing-brand',
        title: 'Marketing & Brand Strategy',
        description:
          'Market research, brand management, and customer engagement',
        themes: [
          'Consumer behavior analytics',
          'Brand positioning frameworks',
          'Digital marketing transformation',
        ],
        industries: ['Consumer Goods', 'Technology', 'Retail', 'Hospitality'],
      },
      {
        id: 'hrm',
        title: 'Human Resource Management',
        description:
          'Organizational development, talent strategy, and people leadership',
        themes: [
          'Organizational culture transformation',
          'Talent acquisition and retention',
          'Leadership development models',
        ],
        industries: [
          'Technology',
          'Manufacturing',
          'Healthcare',
          'Professional Services',
        ],
      },
      {
        id: 'operations-supply-chain',
        title: 'Operations & Supply Chain',
        description:
          'Process optimization, supply chain management, and operational excellence',
        themes: [
          'Supply chain resilience',
          'Lean and agile operations',
          'Process automation and efficiency',
        ],
        industries: ['Manufacturing', 'Logistics', 'Retail', 'Automotive'],
      },
      {
        id: 'digital-transformation',
        title: 'Digital Transformation',
        description:
          'Technology strategy, digital business models, and innovation management',
        themes: [
          'Digital business model innovation',
          'Technology adoption and change management',
          'Digital leadership',
        ],
        industries: ['Technology', 'Finance', 'Retail', 'Healthcare'],
      },
      {
        id: 'innovation-entrepreneurship',
        title: 'Innovation & Entrepreneurship',
        description:
          'New business development, intrapreneurship, and innovation ecosystems',
        themes: [
          'Corporate innovation models',
          'Startup scaling frameworks',
          'Innovation management systems',
        ],
        industries: [
          'Technology',
          'Venture Capital',
          'Manufacturing',
          'Consulting',
        ],
      },
      {
        id: 'ai-business-strategy',
        title: 'AI & Business Strategy',
        description:
          'Artificial intelligence strategy, algorithmic business models, and AI governance',
        themes: [
          'AI value creation models',
          'Responsible AI governance',
          'AI-driven organizational transformation',
        ],
        industries: ['Technology', 'Finance', 'Healthcare', 'Retail'],
      },
      {
        id: 'esg-sustainability',
        title: 'ESG & Sustainability',
        description:
          'Environmental, social, and governance strategy for sustainable business',
        themes: [
          'Sustainable business model innovation',
          'ESG reporting and impact measurement',
          'Stakeholder governance',
        ],
        industries: ['Energy', 'Finance', 'Consumer Goods', 'Technology'],
      },
      {
        id: 'international-business',
        title: 'International Business',
        description:
          'Global strategy, cross-cultural management, and international expansion',
        themes: [
          'Global market entry strategies',
          'Cross-cultural leadership',
          'International business policy',
        ],
        industries: [
          'Multinational Corporations',
          'Consulting',
          'Technology',
          'Finance',
        ],
      },
    ],
  },
  accreditations: {
    title: 'Accreditations & Recognition',
    subtitle:
      'Our programmes are accredited by leading international bodies, ensuring quality, rigor, and global recognition.',
    recognizedTitle: 'Recognized By',
    recognizedBy: [
      { id: 'aacsb', code: 'AACSB', label: 'AACSB' },
      { id: 'asic', code: 'ASIC', label: 'ASIC' },
      { id: 'equis', code: 'EQUIS', label: 'EQUIS' },
      { id: 'acbsp', code: 'ACBSP', label: 'ACBSP' },
    ],
    meaningTitle: 'What These Mean',
    meanings: [
      {
        id: 'meaning-aacsb',
        monogram: 'A',
        name: 'Association to Advance Collegiate Schools of Business',
        scope: 'Global Recognition',
        description:
          'Premier business school accreditation body. Less than 5% of global business schools hold AACSB accreditation. Sets standards for business education excellence.',
      },
      {
        id: 'meaning-acics',
        monogram: 'A',
        name: 'Accrediting Council for Independent Colleges and Schools',
        scope: 'Global Recognition',
        description:
          'Institutional accreditation recognized by USDOE and CHEA. Ensures quality and integrity of educational institutions. Validates academic standards and program delivery.',
      },
      {
        id: 'meaning-equis',
        monogram: 'E',
        name: 'European Quality Improvement System',
        scope: 'Global Recognition',
        description:
          'European business school accreditation. Only 1% of European business schools hold EQUIS accreditation. Emphasis on internationalization and innovation.',
      },
      {
        id: 'meaning-acbsp',
        monogram: 'A',
        name: 'Accreditation Council for Business Schools and Programs',
        scope: 'Regional Recognition',
        description:
          'American business accreditation agency. Focus on quality assurance and continuous improvement. Recognized by USDOE and CHEA.',
      },
    ],
    whyTitle: 'Why This Matters',
    whyStats: [
      {
        value: '98%',
        label: 'Global recognition across universities',
      },
      {
        value: 'Top 5%',
        label: 'Only elite institutions hold these accreditations',
      },
      {
        value: '30+',
        label: 'Countries recognize these credentials',
      },
    ],
  },
  sampleMaterials: {
    eyebrow: 'PROGRAMME MATERIALS',
    title: 'Sample Credentials & Gallery',
    subtitle: "See examples of what you'll receive upon graduation.",
    cards: [
      {
        id: 'mat-diploma',
        icon: 'diploma',
        title: 'Diploma',
        description: 'Your official DBA degree certificate',
      },
      {
        id: 'mat-transcript',
        icon: 'transcript',
        title: 'Transcript',
        description: 'Complete academic record and grades',
      },
      {
        id: 'mat-enrollment',
        icon: 'enrollment',
        title: 'Enrollment Letter',
        description: 'Proof of enrollment for employers',
      },
      {
        id: 'mat-student-id',
        icon: 'studentId',
        title: 'Student ID',
        description: 'Global academic network access',
      },
      {
        id: 'mat-docs',
        icon: 'documentation',
        title: 'Documentation',
        description: 'Official verification documents',
      },
      {
        id: 'mat-convocation',
        icon: 'convocation',
        title: 'Convocation',
        description: 'Graduation ceremony and celebration',
      },
    ],
    preview: {
      heading: 'Your Certificate',
      cardLabel: 'Sample Certificate',
      bannerText: 'Certificate Preview',
      caption:
        'This is what your Doctor of Business Administration certificate will look like',
    },
  },
  careerOutcomes: {
    eyebrow: 'CAREER ADVANCEMENT',
    title: 'Career & Professional Outcomes',
    subtitle:
      'A DBA opens doors to prestigious opportunities and elevated professional standing.',
    cards: [
      {
        id: 'board-membership',
        title: 'Board Membership Opportunities',
        description:
          'Doctoral qualification opens board-level governance, advisory roles, and strategic steering positions at leading organizations.',
      },
      {
        id: 'professor-practice',
        title: 'Professor of Practice Pathways',
        description:
          'Teach at leading business schools, contribute to academic discourse, and develop thought leadership in your field.',
      },
      {
        id: 'consulting-authority',
        title: 'Consulting Authority',
        description:
          'Establish yourself as a recognized authority for strategic consulting, executive advisory, and thought leadership roles.',
      },
      {
        id: 'thought-leadership',
        title: 'Industry Thought Leadership',
        description:
          'Publish research, speak at global conferences, and shape the future of your industry through doctoral-level contribution.',
      },
      {
        id: 'executive-promotion',
        title: 'Executive Promotion',
        description:
          'Advance to C-suite and senior leadership positions with the doctoral credential that signals commitment to excellence.',
      },
      {
        id: 'intl-recognition',
        title: 'International Recognition',
        description:
          'Global academic recognition and institutional affiliation that elevates your professional standing across borders.',
      },
      {
        id: 'academic-publishing',
        title: 'Academic Publishing',
        description:
          'Publish your research in peer-reviewed journals and contribute original knowledge to your field of expertise.',
      },
      {
        id: 'advisory-boards',
        title: 'Advisory Board Invitations',
        description:
          'Join advisory boards of corporations, nonprofits, and academic institutions seeking doctoral-level expertise and perspective.',
      },
    ],
  },
  whoPursues: {
    eyebrow: 'PROFESSIONAL PROFILES',
    title: 'Who Pursues a DBA?',
    subtitle:
      'DBA students come from diverse leadership backgrounds seeking research credibility and thought leadership.',
    cards: [
      {
        id: 'ceos-board',
        title: 'CEOs & Board Members',
        description:
          'Strengthen strategic credibility with doctoral qualification.',
      },
      {
        id: 'business-owners',
        title: 'Business Owners',
        description:
          'Document expertise and build competitive differentiation.',
      },
      {
        id: 'entrepreneurs',
        title: 'Entrepreneurs',
        description:
          'Combine business experience with research validation.',
      },
      {
        id: 'senior-managers',
        title: 'Senior Managers',
        description:
          'Advance to C-suite with advanced academic credential.',
      },
      {
        id: 'mgmt-consultants',
        title: 'Management Consultants',
        description:
          'Establish authority for high-value advisory work.',
      },
      {
        id: 'gov-leaders',
        title: 'Government Leaders',
        description:
          'Bring research credibility to policy and strategy.',
      },
      {
        id: 'academics-educators',
        title: 'Academics & Educators',
        description:
          'Bridge research and practice in business education.',
      },
      {
        id: 'senior-directors',
        title: 'Senior Directors',
        description:
          'Transition to board and governance roles.',
      },
    ],
  },
  journey: {
    eyebrow: 'YOUR PATH',
    title: 'The DBA Journey',
    subtitle:
      'A timeline of your doctoral experience from admission to graduation.',
    steps: [
      {
        num: '1',
        period: 'YEAR 1',
        title: 'Foundation & Research Design',
        description:
          'Coursework, research methodology, proposal development, supervisor assignment',
      },
      {
        num: '2',
        period: 'YEAR 2',
        title: 'Research Execution',
        description:
          'Primary research, data collection, literature review, thesis writing begins',
      },
      {
        num: '3',
        period: 'YEAR 3',
        title: 'Analysis & Writing',
        description:
          'Data analysis, thesis drafting, peer feedback, publication planning',
      },
      {
        num: '4',
        period: 'YEAR 4+',
        title: 'Completion & Graduation',
        description:
          'Final thesis edits, viva examination, publication, convocation',
      },
    ],
  },
  successProfiles: {
    eyebrow: 'REAL OUTCOMES',
    title: 'Doctoral Success Profiles',
    subtitle:
      'Examples of how DBA graduates have advanced their careers and influence.',
    cards: [
      {
        id: 'founder-thought-leader',
        title: 'Founder → Industry Thought Leader',
        subtitle:
          'Build authority and publish research that shapes your industry',
        points: [
          'Published author',
          'Speaking engagements at major conferences',
          'Advisory board invitations',
          'Industry recognition',
        ],
      },
      {
        id: 'vp-board-advisor',
        title: 'Vice President → Board Advisor',
        subtitle:
          'Transition from operational leadership to strategic advisory roles',
        points: [
          'Board membership at leading companies',
          'Corporate governance expertise',
          'Executive search advisory',
          'Strategic consulting',
        ],
      },
      {
        id: 'consultant-professor',
        title: 'Consultant → Professor of Practice',
        subtitle: 'Leverage expertise to educate the next generation',
        points: [
          'Teaching at top business schools',
          'Curriculum development',
          'Student mentorship',
          'Academic network',
        ],
      },
      {
        id: 'director-research-leader',
        title: 'Corporate Director → Research Leader',
        subtitle:
          'Establish yourself as an industry researcher and thought leader',
        points: [
          'Published research',
          'Research institute affiliation',
          'Speaking invitations',
          'Peer recognition',
        ],
      },
      {
        id: 'entrepreneur-author',
        title: 'Entrepreneur → Published Author',
        subtitle:
          'Document your expertise and share insights with the global business community',
        points: [
          'Book publication',
          'Harvard Business Review contributor',
          'Media appearances',
          'Speaking tours',
        ],
      },
      {
        id: 'exec-global-speaker',
        title: 'Senior Executive → Global Speaker',
        subtitle: 'Share your doctoral research on world stages',
        points: [
          'Keynote speaking at global summits',
          'Conference chairman roles',
          'Webinar host',
          'Podcast guest',
        ],
      },
    ],
  },
  admissionPath: {
    eyebrow: 'GETTING STARTED',
    title: 'Your Path to DBA',
    subtitle: "How to apply and what we're looking for.",
    stepsTitle: 'Application Steps',
    steps: [
      'Initial consultation with an academic advisor',
      'Eligibility review and programme matching',
      'Formal application submission',
      'University interview and assessment',
      'Offer decision and acceptance',
      'Supervisor assignment and onboarding',
    ],
    requirementsTitle: 'Eligibility Requirements',
    requirements: [
      "Master's degree or equivalent professional qualification",
      '7-10+ years of professional business experience',
      'Demonstrated research interest and readiness',
      'English language proficiency for academic writing',
      'Leadership role in your current organization',
      'Commitment to original research contribution',
    ],
  },
  faqs: [
    {
      id: 'dba-vs-mba',
      question: 'What is the difference between a DBA and an MBA?',
      answer:
        "An MBA is a Master's-level degree focused on general management and functional leadership tools, whereas a DBA is a terminal doctoral degree centered on original applied business research, executive thought leadership, and earning the Dr. title.",
    },
    {
      id: 'dba-full-time-work',
      question: 'Can I pursue a DBA while continuing to work full-time?',
      answer:
        'Yes. Partner DBA programmes are structured specifically for working executives, founders, and senior consultants through flexible online and part-time formats with zero career interruption.',
    },
    {
      id: 'dba-duration',
      question: 'How long does a typical DBA take?',
      answer:
        'Depending on the partner university and pace of dissertation completion, most DBA programmes span 18 to 48 months (with accelerated 24-month options at selected universities).',
    },
    {
      id: 'dba-recognition',
      question: 'Are DBA qualifications internationally recognized?',
      answer:
        'Yes. Partner institutions hold internationally recognized accreditations and registrations (such as ASIC, QAHE, EAHEA, ACBSP, or US state/national licensing) accepted across global corporate and academic sectors.',
    },
    {
      id: 'dba-research-topic',
      question: 'What research will I conduct during my DBA?',
      answer:
        'You will conduct original applied research addressing real strategic, operational, financial, technological, or leadership challenges relevant to your industry or organization.',
    },
    {
      id: 'dba-publishing',
      question: 'Can I publish my DBA research?',
      answer:
        'Yes. Candidates are encouraged to publish findings in peer-reviewed journals, industry white papers, conference proceedings, and business books alongside dissertation completion.',
    },
    {
      id: 'dba-vs-phd',
      question: 'How is a DBA different from a PhD in business?',
      answer:
        'A PhD typically focuses on foundational academic theory for full-time university faculty careers, while a DBA applies rigorous doctoral research methods directly to complex real-world executive and organizational problems.',
    },
    {
      id: 'dba-dr-title',
      question: 'Can I use the title "Doctor" after earning a DBA?',
      answer:
        'Yes. Upon conferral of the earned Doctor of Business Administration degree, graduates are entitled to use the title "Dr." professionally and academically in accordance with local conventions.',
    },
    {
      id: 'dba-application-process',
      question: 'What does the application process involve?',
      answer:
        'The six-step pathway starts with an initial advisory consultation, followed by eligibility screening and university matching, formal application submission, university interview/assessment, offer acceptance, and supervisor assignment.',
    },
    {
      id: 'dba-eligibility',
      question: 'What are the eligibility requirements for a DBA?',
      answer:
        "Applicants generally hold a Master's degree (or equivalent professional qualification), bring 7–10+ years of senior leadership or management experience, demonstrate English proficiency, and present a clear research focus.",
    },
    {
      id: 'dba-cost',
      question: 'How much does a DBA cost?',
      answer:
        'Tuition varies by partner university, delivery format, and duration. Individual university pages provide specific fee schedules, instalment plans, and facilitation options discussed during consultation.',
    },
    {
      id: 'dba-scholarships',
      question: 'Can I get a scholarship or financial assistance?',
      answer:
        'Flexible milestone-based instalment schedules and selective merit-based fee support may be available depending on the partner university and candidate profile.',
    },
    {
      id: 'dba-supervision',
      question: 'What is the supervision structure during my DBA?',
      answer:
        'You are matched with a qualified doctoral supervisor aligned with your research domain, providing structured milestone reviews, methodology guidance, and thesis feedback throughout your study.',
    },
    {
      id: 'dba-weekly-hours',
      question: 'How much time per week should I budget for my DBA?',
      answer:
        'Most executive candidates allocate roughly 10 to 15 hours per week for coursework, literature review, research design, and dissertation writing alongside full-time leadership responsibilities.',
    },
    {
      id: 'dba-delivery-mode',
      question: 'Will I be taught in classroom or online?',
      answer:
        'All five featured partner DBA programmes offer flexible 100% online or hybrid delivery with live virtual seminars, digital libraries, and optional international residential conferences.',
    },
  ],
};
