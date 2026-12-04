export const ALL_PHD_DATA = {
  hero: {
    eyebrow: 'Research Doctorate',
    title: 'Doctor of Philosophy',
    subtitle:
      'Advance knowledge, contribute original research, and earn the highest academic qualification recognized worldwide. Designed for researchers, educators, and future academics.',
    primaryLabel: 'Book Consultation',
    secondaryLabel: 'View All Pathways',
  },
  directory: {
    introEyebrow: 'Global partnerships',
    introTitle: 'Available PhD Universities',
    introSubtitle:
      'Study with internationally accredited universities recognized across 150+ countries. Research excellence and scholarly support.',
    title: 'Choose Your University',
    subtitle:
      'Premium doctoral programmes from globally recognized institutions. Each pathway offers distinct academic excellence and international positioning.',
    cards: [
      {
        id: 'kennedy-phd',
        name: 'Kennedy University',
        country: 'USA',
        brandShort: 'KENNEDY',
        brandSub: 'Kennedy University · USA / France',
        brandColor: '#166534',
        brandBorder: 'rgba(22, 101, 52, 0.22)',
        brandTint: 'rgba(22, 101, 52, 0.06)',
        crestType: 'ribbon',
        description:
          'Kennedy University offers a rigorous Doctor of Philosophy programme for researchers seeking original scholarly contribution. Our PhD is designed for individuals with deep expertise who wish to advance knowledge in their field through systematic research.',
        specs: [
          { label: 'DURATION', value: '36-72 months' },
          { label: 'LEARNING FORMAT', value: 'Online, Part-Time' },
          { label: 'RECOGNITION', value: '3+ Bodies' },
        ],
        tags: ['Global Network', 'Research Focused'],
        targetPage: 'kennedy-phd',
      },
      {
        id: 'dunster-phd',
        name: 'Dunster Business School',
        country: 'UK',
        brandShort: 'DUNSTER',
        brandSub: 'Dunster Business School',
        brandColor: '#b91c1c',
        brandBorder: 'rgba(185, 28, 28, 0.22)',
        brandTint: 'rgba(185, 28, 28, 0.06)',
        crestType: 'shield',
        description:
          "Dunster's PhD programme is designed for research scholars committed to original contribution and academic excellence. Our research environment fosters innovation with supervision from leading academics in your field.",
        specs: [
          { label: 'DURATION', value: '36-60 months' },
          { label: 'LEARNING FORMAT', value: 'Full-Time, Part-Time' },
          { label: 'RECOGNITION', value: '2+ Bodies' },
        ],
        tags: ['Global Network', 'Research Focused'],
        targetPage: 'dunster-phd',
      },
    ],
  },
  knowledgePillar: {
    eyebrow: 'Academic excellence',
    title: 'The Qualification That Creates Knowledge',
    subtitle:
      'Unlike taught qualifications, a PhD requires you to develop new knowledge, theories, or frameworks that contribute to your field.',
    tiers: [
      {
        id: 'masters',
        title: "Master's Degree",
        description: 'Advanced Knowledge & Professional Skills',
      },
      {
        id: 'phd-research',
        title: 'PhD Research',
        description: 'Creation of New Knowledge & Academic Contribution',
        highlighted: true,
      },
      {
        id: 'global-recognition',
        title: 'Global Recognition',
        description: 'International Research Community & Scholarly Impact',
      },
    ],
    highlights: [
      'Academic Credibility & Authority',
      'Research Leadership Opportunities',
      'Teaching Eligibility at Universities',
      'Publishing in Peer-Reviewed Journals',
      'Intellectual & Scholarly Authority',
      'International Academic Recognition',
    ],
  },
  whoPursues: {
    eyebrow: 'Academic profiles',
    title: 'Who Pursues a PhD?',
    subtitle:
      'Researchers from diverse backgrounds united by passion for knowledge creation and scholarly contribution.',
    cards: [
      {
        id: 'university-faculty',
        title: 'University Faculty',
        description: 'Strengthen credentials and advance academic careers',
      },
      {
        id: 'researchers',
        title: 'Researchers',
        description: 'Build expertise in specialized research areas',
      },
      {
        id: 'corporate-pros',
        title: 'Corporate Professionals',
        description: 'Apply industry expertise to original research',
      },
      {
        id: 'policy-experts',
        title: 'Policy Experts',
        description: 'Ground policy work in rigorous research evidence',
      },
      {
        id: 'healthcare-pros',
        title: 'Healthcare Professionals',
        description: 'Advance medical or health systems research',
      },
      {
        id: 'business-leaders',
        title: 'Business Leaders',
        description: 'Contribute research to management scholarship',
      },
      {
        id: 'gov-officers',
        title: 'Government Officers',
        description: 'Elevate policy expertise with doctoral research',
      },
      {
        id: 'independent-scholars',
        title: 'Independent Scholars',
        description: 'Pursue intellectual passion and discovery',
      },
    ],
  },
  achievements: {
    eyebrow: 'Career outcomes',
    title: 'What You Can Achieve',
    subtitle:
      'A PhD opens pathways to academic leadership, research influence, and intellectual contribution.',
    cards: [
      {
        id: 'university-professor',
        title: 'University Professor',
        description:
          'Lead research teams, supervise doctoral students, publish groundbreaking research, and shape academic disciplines.',
      },
      {
        id: 'research-director',
        title: 'Research Director',
        description:
          'Direct research initiatives at universities, think tanks, or corporate research labs.',
      },
      {
        id: 'published-scholar',
        title: 'Published Scholar',
        description:
          'Publish in peer-reviewed journals, academic conferences, and contribute to global knowledge.',
      },
      {
        id: 'think-tank-fellow',
        title: 'Think Tank Fellow',
        description:
          'Conduct policy research for leading institutions influencing global decision-making.',
      },
      {
        id: 'policy-advisor',
        title: 'Policy Expert & Advisor',
        description:
          'Shape government policy through research expertise and evidence-based recommendations.',
      },
      {
        id: 'academic-leadership',
        title: 'Academic Leadership',
        description:
          'Progress to Dean, Provost, or University President positions with doctoral credentials.',
      },
      {
        id: 'inst-recognition',
        title: 'Institutional Recognition',
        description:
          'Access international postdoctoral fellowships, research grants, and academic networks.',
      },
      {
        id: 'thought-leadership',
        title: 'Thought Leadership',
        description:
          'Speak at global conferences, publish books, and influence your field of research.',
      },
      {
        id: 'consulting-advisory',
        title: 'Consulting & Advisory',
        description:
          'Leverage research expertise for high-value consulting to governments and organizations.',
      },
      {
        id: 'corporate-research',
        title: 'Corporate Research',
        description:
          'Lead innovation and research divisions in technology and global organizations.',
      },
    ],
  },
  disciplines: {
    eyebrow: 'Research areas',
    title: 'Research Disciplines & Specialisations',
    subtitle:
      'Choose a research area aligned with your intellectual interests and professional goals.',
    themesLabel: 'Research Themes',
    industriesLabel: 'Outcomes',
    cards: [
      {
        id: 'business-mgmt',
        title: 'Business & Management',
        description: 'Strategic research in organizational behavior and management',
        themes: ['Organizational strategy', 'Leadership dynamics', 'Corporate governance'],
        industries: ['Professor of Management', 'Research Director'],
      },
      {
        id: 'education-learning',
        title: 'Education & Learning',
        description: 'Original research in educational theory and pedagogy',
        themes: ['Learning sciences', 'Digital pedagogy', 'Educational equity'],
        industries: ['Professor of Education', 'Curriculum Researcher'],
      },
      {
        id: 'info-tech',
        title: 'Information Technology',
        description: 'Advanced research in technology systems and innovation',
        themes: ['Distributed systems', 'Cybersecurity frameworks', 'Technology adoption'],
        industries: ['CTO', 'Research Scientist'],
      },
      {
        id: 'ai-ml',
        title: 'Artificial Intelligence & Machine Learning',
        description: 'Research in AI algorithms, ethics, and applications',
        themes: ['Responsible AI', 'Algorithmic fairness', 'AI governance'],
        industries: ['AI Research Lead', 'Chief AI Officer'],
      },
      {
        id: 'data-science',
        title: 'Data Science & Analytics',
        description: 'Advanced research in data analysis and visualization',
        themes: ['Data ethics', 'Predictive analytics', 'Data governance'],
        industries: ['Chief Data Officer', 'Research Scientist'],
      },
      {
        id: 'leadership-studies',
        title: 'Leadership Studies',
        description: 'Research in leadership theory and organizational effectiveness',
        themes: ['Servant leadership', 'Cross-cultural leadership', 'Distributed leadership'],
        industries: ['Leadership Professor', 'Executive Coach Trainer'],
      },
      {
        id: 'public-admin',
        title: 'Public Administration & Policy',
        description: 'Original research in governance and public policy',
        themes: ['Policy analysis', 'Government reform', 'Public sector management'],
        industries: ['Policy Advisor', 'Government Research Director'],
      },
      {
        id: 'healthcare-mgmt',
        title: 'Healthcare Management',
        description: 'Research in health systems, policy and organizational management',
        themes: ['Healthcare innovation', 'Patient outcomes', 'Health policy'],
        industries: ['Healthcare Administrator', 'Health Policy Researcher'],
      },
      {
        id: 'psychology-behavioral',
        title: 'Psychology & Behavioral Science',
        description: 'Rigorous research in human behavior and mental processes',
        themes: ['Cognitive psychology', 'Social behavior', 'Organizational psychology'],
        industries: ['Psychology Professor', 'Clinical Research Director'],
      },
      {
        id: 'finance-economics',
        title: 'Finance & Economics',
        description: 'Advanced research in financial systems and economic theory',
        themes: ['Behavioral finance', 'Economic policy', 'Financial innovation'],
        industries: ['Finance Professor', 'Central Bank Researcher'],
      },
      {
        id: 'marketing-consumer',
        title: 'Marketing & Consumer Behavior',
        description: 'Research in consumer psychology and market dynamics',
        themes: ['Digital marketing', 'Consumer behavior', 'Brand strategy'],
        industries: ['Marketing Professor', 'Market Research Director'],
      },
      {
        id: 'hr-talent',
        title: 'Human Resources & Talent',
        description: 'Research in organizational development and talent management',
        themes: ['Talent acquisition', 'Organizational culture', 'Remote work dynamics'],
        industries: ['HR Professor', 'Organizational Development Director'],
      },
      {
        id: 'intl-business-global',
        title: 'International Business & Global Studies',
        description: 'Research in cross-border business and global economics',
        themes: ['Global supply chains', 'International trade', 'Cross-cultural management'],
        industries: ['International Business Professor', 'UN Economist'],
      },
      {
        id: 'sustainability-env',
        title: 'Sustainability & Environmental Studies',
        description: 'Research in sustainable development and environmental management',
        themes: ['Circular economy', 'Climate adaptation', 'ESG frameworks'],
        industries: ['Sustainability Professor', 'Environmental Policy Director'],
      },
      {
        id: 'digital-transformation-phd',
        title: 'Digital Transformation & Innovation',
        description: 'Research in technology adoption and organizational change',
        themes: ['Digital business models', 'Innovation ecosystems', 'Technology governance'],
        industries: ['Digital Innovation Professor', 'CTO'],
      },
    ],
  },
  researchProcess: {
    eyebrow: 'Academic journey',
    title: 'The PhD Research Process',
    subtitle: 'A structured pathway from research interest to doctoral graduation.',
    steps: [
      { num: '1', title: 'Research Interest Identification', description: 'Explore your scholarly passion' },
      { num: '2', title: 'Supervisor Matching', description: 'Find the right research mentor' },
      { num: '3', title: 'Research Proposal', description: 'Develop your research question' },
      { num: '4', title: 'Literature Review', description: 'Survey existing scholarship' },
      { num: '5', title: 'Research Methodology', description: 'Design your study approach' },
      { num: '6', title: 'Data Collection', description: 'Conduct primary research' },
      { num: '7', title: 'Analysis & Findings', description: 'Interpret your results' },
      { num: '8', title: 'Dissertation Writing', description: 'Compose your thesis' },
      { num: '9', title: 'Viva Defence', description: 'Defend before examiners' },
      { num: '10', title: 'Doctoral Award', description: 'Graduation & recognition' },
    ],
  },
  researchImpact: {
    eyebrow: 'Scholarly contribution',
    title: 'Research Impact & Publication Opportunities',
    subtitle:
      'Your PhD research contributes to global knowledge through publications and scholarly impact.',
    cards: [
      {
        id: 'peer-reviewed',
        icon: 'book',
        title: 'Peer-Reviewed Journals',
        description: 'Publish in top-tier academic journals',
      },
      {
        id: 'academic-conferences',
        icon: 'users',
        title: 'Academic Conferences',
        description: 'Present at international research conferences',
      },
      {
        id: 'industry-whitepapers',
        icon: 'bolt',
        title: 'Industry Whitepapers',
        description: 'Translate research into practice',
      },
      {
        id: 'policy-contributions',
        icon: 'target',
        title: 'Policy Contributions',
        description: 'Influence policy through evidence',
      },
      {
        id: 'institutional-impact',
        icon: 'chart',
        title: 'Institutional Impact',
        description: 'Shape your university and field',
      },
      {
        id: 'global-communities',
        icon: 'globe',
        title: 'Global Research Communities',
        description: 'Join international scholarly networks',
      },
    ],
  },
  accreditations: {
    title: 'Global Academic Recognition',
    subtitle:
      'Our programmes are accredited by leading international bodies, ensuring quality, rigor, and global recognition.',
    recognizedTitle: 'Recognized By',
    recognizedBy: [
      { id: 'phd-aacsb', code: 'AACSB', label: 'AACSB' },
      { id: 'phd-equis', code: 'EQUIS', label: 'EQUIS' },
    ],
    meaningTitle: 'What These Mean',
    meanings: [
      {
        id: 'phd-meaning-aacsb',
        monogram: 'A',
        name: 'Association to Advance Collegiate Schools of Business',
        scope: 'Global Recognition',
        description:
          'Premier business school accreditation body. Less than 5% of global business schools hold AACSB accreditation. Sets standards for business education excellence.',
        href: 'https://www.aacsb.edu/',
      },
      {
        id: 'phd-meaning-equis',
        monogram: 'E',
        name: 'European Quality Improvement System',
        scope: 'Global Recognition',
        description:
          'European business school accreditation. Only 1% of European business schools hold EQUIS accreditation. Emphasis on internationalization and innovation.',
        href: 'https://www.efmd.org/equis',
      },
    ],
    whyTitle: 'Why This Matters',
    whyStats: [
      { value: '98%', label: 'Global recognition across universities' },
      { value: 'Top 5%', label: 'Only elite institutions hold these accreditations' },
      { value: '30+', label: 'Countries recognize these credentials' },
    ],
  },
  sampleCertificate: {
    preview: {
      heading: 'Your Certificate',
      cardLabel: 'Sample Certificate',
      bannerText: 'Certificate Preview',
      caption: 'This is what your Doctor of Philosophy certificate will look like',
    },
  },
  certificateShowcase: {
    eyebrow: 'Credentials',
    title: 'PhD Certificate Showcase',
    subtitle:
      'Official PhD certificates issued by our partner universities upon successful completion of your doctoral research.',
    certificates: [
      {
        university: 'Kennedy University',
        degree: 'Post Doctor of Divinity in Philosophy',
        certificateImage: '/certificates/all-phd-cert-1.png',
        certificateAlt: 'Kennedy University Post Doctor of Divinity in Philosophy sample certificate',
        caption: 'Kennedy University — Post Doctor of Divinity in Philosophy (Education)',
      },
      {
        university: 'Kennedy University',
        degree: 'Doctor of Philosophy',
        certificateImage: '/certificates/all-phd-cert-2.webp',
        certificateAlt: 'Kennedy University Doctor of Philosophy sample certificate',
        caption: 'Kennedy University — Doctor of Philosophy (Strategic Business Administration)',
      },
    ],
  },
  careerPathways: {
    eyebrow: 'Career progression',
    title: 'Academic Career Pathways',
    subtitle:
      'Multiple pathways for PhD graduates to advance their scholarly careers.',
    cards: [
      {
        id: 'traditional-academic',
        title: 'Traditional Academic Path',
        subtitle: 'Progressive faculty advancement across higher education',
        points: [
          'Postdoctoral Fellow',
          'Assistant Professor',
          'Associate Professor',
          'Full Professor',
          'Emeritus Faculty',
        ],
      },
      {
        id: 'research-leadership-path',
        title: 'Research Leadership Path',
        subtitle: 'High-impact research direction across policy and global institutions',
        highlighted: true,
        points: [
          'Research Director',
          'Think Tank Fellow',
          'Policy Advisor',
          'Institutional Leader',
          'Distinguished Scholar',
        ],
      },
    ],
  },
  successProfiles: {
    eyebrow: 'Scholar journeys',
    title: 'Doctoral Success Profiles',
    subtitle: 'Real academic transformations through doctoral research.',
    cards: [
      {
        id: 'ra-full-prof',
        title: 'Research Associate → Full Professor',
        subtitle: 'Progress from postdoctoral research to tenured academic leadership',
        points: [
          'Published 25+ peer-reviewed papers',
          'Research group leadership',
          'Doctoral supervision',
          'Endowed professorship',
        ],
      },
      {
        id: 'mc-published-scholar',
        title: 'Management Consultant → Published Scholar',
        subtitle: 'Transform consulting experience into rigorous academic research contribution',
        points: [
          'Authored 2 books',
          'Keynote speaker at major conferences',
          'Research methodology expert',
          'PhD supervisor',
        ],
      },
      {
        id: 'cp-policy-director',
        title: 'Corporate Professional → Policy Research Director',
        subtitle: 'Leverage industry expertise for policy influence through doctoral research',
        points: [
          'Think tank affiliation',
          'Government advisory roles',
          'Policy publications',
          'International recognition',
        ],
      },
      {
        id: 'educator-dean',
        title: 'Educator → Academic Dean',
        subtitle: 'Advance from teaching professional to institutional academic leadership',
        points: [
          'Doctoral degree holder',
          'Dean of Faculty',
          'Research institute leadership',
          'University governance',
        ],
      },
      {
        id: 'leader-innovation-dir',
        title: 'Industry Leader → Research Innovation Director',
        subtitle: 'Establish corporate research center and lead technological innovation',
        points: [
          '20+ patents filed',
          'Research lab director',
          'Academic collaborations',
          'Industry thought leader',
        ],
      },
      {
        id: 'officer-un-expert',
        title: 'Government Officer → UN Expert & Advisor',
        subtitle: 'Achieve international recognition and influence through doctoral research expertise',
        points: [
          'UN advisor positions',
          'International publications',
          'Global conference speaking',
          'Policy influence',
        ],
      },
    ],
  },
  eligibilityCriteria: {
    eyebrow: 'Entry criteria',
    title: 'Eligibility Requirements',
    subtitle: 'What we look for in PhD candidates.',
    cards: [
      {
        id: 'core-reqs',
        title: 'Core Requirements',
        subtitle: 'Foundational qualifications for PhD admission',
        points: [
          "Master's degree or equivalent professional qualification",
          'Strong academic background and research interest',
          'Evidence of research capability and scholarly aptitude',
          'English language proficiency for academic writing',
          'Clear research interest or thesis topic area',
          'Commitment to original scholarly contribution',
        ],
      },
      {
        id: 'academic-readiness',
        title: 'Academic Readiness',
        subtitle: 'We assess your ability to conduct independent research at doctoral level:',
        highlighted: true,
        points: [
          'Research question development',
          'Literature review capability',
          'Methodological understanding',
          'Academic writing proficiency',
          'Self-directed learning',
        ],
      },
    ],
  },
  applicationJourney: {
    eyebrow: 'Getting started',
    title: 'Application Journey',
    subtitle: 'Your pathway from enquiry to doctoral research.',
    steps: [
      { num: '1', title: 'Consultation', description: 'Discuss your research interests' },
      { num: '2', title: 'Evaluation', description: 'Academic background review' },
      { num: '3', title: 'Assessment', description: 'Research interest evaluation' },
      { num: '4', title: 'Supervisor Match', description: 'Find your research mentor' },
      { num: '5', title: 'University Select', description: 'Choose your institution' },
      { num: '6', title: 'Admission', description: 'Formal offer and acceptance' },
      { num: '7', title: 'Research Begins', description: 'Start your doctoral journey' },
    ],
  },
  faqs: [
    {
      id: 'phd-faq-1',
      question: 'What is the difference between a PhD and a DBA?',
      answer:
        'A PhD prioritizes original theoretical scholarship and advancing academic literature, making it ideal for university faculty, policy research, and scholarly publishing, whereas a DBA focuses on applying rigorous doctoral research to complex business and leadership problems.',
    },
    {
      id: 'phd-faq-2',
      question: 'What exactly is the PhD dissertation?',
      answer:
        'The dissertation is an extended, original scholarly work—typically 70,000 to 90,000 words—presenting your literature synthesis, research methodology, empirical findings, and original theoretical contribution, defended before an academic examination panel.',
    },
    {
      id: 'phd-faq-3',
      question: 'How long does a PhD typically take?',
      answer:
        'Most candidates complete their Doctor of Philosophy in 36 to 60 months (up to 72 months depending on research scope, institutional pace, and part-time commitments).',
    },
    {
      id: 'phd-faq-4',
      question: 'Do I need to publish my research during my PhD?',
      answer:
        'While requirements vary by university, candidates are strongly supported and encouraged to publish research articles in peer-reviewed journals and present papers at international conferences during their doctoral candidacy.',
    },
    {
      id: 'phd-faq-5',
      question: 'What is a viva voce (PhD defense)?',
      answer:
        'The viva voce is your formal oral thesis defense before qualified internal and external examiners where you explain, justify, and discuss your research design, findings, and scholarly contribution.',
    },
    {
      id: 'phd-faq-6',
      question: 'Can I pursue a PhD while working full-time?',
      answer:
        'Yes. Both Kennedy University and Dunster Business School offer flexible online and part-time PhD structures built so academics, policymakers, and senior professionals do not need to leave their careers.',
    },
    {
      id: 'phd-faq-7',
      question: 'What is a PhD supervisor and how important are they?',
      answer:
        'Your supervisor is an experienced doctoral academic aligned with your research subject who guides your proposal, methodology, literature review, and thesis drafts through regular one-to-one sessions.',
    },
    {
      id: 'phd-faq-8',
      question: 'Can I choose any research topic I want?',
      answer:
        'Yes—within your chosen academic discipline, you propose an original research question aligned with your scholarly passion, provided a specialist supervisor matches your domain and the topic demonstrates clear doctoral merit.',
    },
    {
      id: 'phd-faq-9',
      question: 'How is a PhD recognized internationally?',
      answer:
        'Through institutional accreditations, quality ratings, and government registrations held by partner universities (such as QS 4-Star, EAHEA, QAHE, French Ministry registration, and US/Swiss frameworks), your earned PhD is verifiable globally.',
    },
    {
      id: 'phd-faq-10',
      question: 'What are the career options after a PhD?',
      answer:
        'Graduates pursue professorships and university leadership (Dean, Provost), direct research labs or think tanks, advise national governments and multilateral organizations, publish scholarly works, and lead R&D.',
    },
    {
      id: 'phd-faq-11',
      question: 'Do I get funding or scholarships for a PhD?',
      answer:
        'Partner institutions offer structured milestone payment schedules and selective merit-based fee support depending on candidate profile and programme track—our advisers discuss current options during consultation.',
    },
    {
      id: 'phd-faq-12',
      question: 'What research methodology will I learn?',
      answer:
        'You build mastery in qualitative, quantitative, and mixed-methods research design, systematic literature synthesis, statistical or thematic data analysis, and research ethics.',
    },
    {
      id: 'phd-faq-13',
      question:
        'Is a PhD certificate or credential more important than the research?',
      answer:
        'Both carry enduring value: the credential unlocks senior academic and leadership doors worldwide, while the research process itself builds authoritative expertise and original published work.',
    },
    {
      id: 'phd-faq-14',
      question: 'Can I teach at a university with a PhD?',
      answer:
        'Yes. A Doctor of Philosophy is the standard academic qualification required for university teaching, thesis supervision, and faculty promotion globally.',
    },
    {
      id: 'phd-faq-15',
      question: 'How do I know if PhD is right for me?',
      answer:
        'If you are driven to explore fundamental questions deeply, build new theories or frameworks, and publish or teach at the highest scholarly level, a PhD is the ideal fit. Speak with our advisory team to compare PhD vs DBA.',
    },
    {
      id: 'phd-faq-16',
      question: 'What is the difference between PhD and academic postdocs?',
      answer:
        'A PhD is an earned doctoral research degree granted upon dissertation completion, whereas a postdoctoral fellowship or postdoctorate is an advanced independent research phase undertaken after earning a doctorate.',
    },
    {
      id: 'phd-faq-17',
      question: 'How competitive is PhD admission?',
      answer:
        'Admission evaluates the quality of your academic background, strength of your preliminary research proposal, methodological readiness, and supervisor fit—our advisory team helps curate a strong nomination file.',
    },
    {
      id: 'phd-faq-18',
      question: "What if I decide the PhD isn't for me mid-way?",
      answer:
        'Depending on the university and completed milestones, flexible pacing or institutional exit documentation options may be discussed with your academic adviser.',
    },
    {
      id: 'phd-faq-19',
      question: 'Can I do a PhD part-time while working?',
      answer:
        'Yes. Part-time online doctoral study lets you dedicate structured weekly hours to research milestones alongside ongoing academic, policy, or executive roles.',
    },
    {
      id: 'phd-faq-20',
      question: 'What is research impact and how does it matter?',
      answer:
        'Research impact measures the demonstrable contribution your dissertation makes to academic theory, public policy, organizational innovation, and society—elevating citations, grants, and global standing.',
    },
  ],
};
