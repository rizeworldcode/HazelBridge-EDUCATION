import honoraryBackdrop from '../assets/sabal-edd-hero.jpg';

export const HONORARY_OVERVIEW_DATA = {
  hero: {
    badge: 'GLOBAL ACADEMIC RECOGNITION',
    title: 'Honorary Doctorate Recognition For Distinguished Achievement',
    subtitle:
      'Global academic recognition pathways designed for accomplished leaders, entrepreneurs, innovators, public figures and professionals who have created meaningful impact in their fields.',
    primaryLabel: 'Explore Recognition Pathways',
    secondaryLabel: 'Book Consultation',
    thirdLabel: 'Download Brochure',
    backgroundImage: honoraryBackdrop,
    stats: [
      { value: '6+', label: 'GLOBAL INSTITUTIONS' },
      { value: '15+', label: 'RECOGNITION CATEGORIES' },
      { value: '18+', label: 'COUNTRIES REPRESENTED' },
      { value: '5,000+', label: 'EXECUTIVE APPLICANTS' },
    ],
  },
  institutions: {
    eyebrow: 'PARTNER INSTITUTIONS',
    title: 'Choose Your Institution',
    subtitle:
      'HazelBridge Education works with two distinguished institutions for the Honorary Doctorate pathway — each with a different academic character and recognition philosophy.',
    cards: [
      {
        id: 'hon-kennedy',
        logoStyle: 'green-crest',
        logoAbbr: 'KENNEDY',
        logoLines: 'UNIVERSITY',
        location: 'USA / FRANCE / MULTIPLE REGIONS',
        name: 'Kennedy University',
        description:
          "A private higher education institution with over 25 years of global reach across USA, France, and African regions. Kennedy's honorary doctorate pathway is designed for accomplished professionals whose contributions span international contexts.",
        categories:
          'Business Administration · Social Impact · Academic Leadership · Innovation',
        standing:
          'QAHE Accredited · French Ministry Registered · UN DESA Listed · Florida State Registered',
        targetPage: 'kennedy-honorary',
        ctaLabel: 'View Institution',
      },
      {
        id: 'hon-dunster',
        logoStyle: 'crimson-shield',
        logoAbbr: 'DUNSTER',
        logoLines: 'BUSINESS SCHOOL · SWITZERLAND',
        location: 'SWITZERLAND (ZUG)',
        name: 'Dunster Business School',
        description:
          "A Swiss private business school (CHE-206.619.191) with QS 4-Star rating and EAHEA/QAHE accreditation, headquartered in Zug — Europe's premier business canton.",
        categories:
          'Business Excellence · Executive Leadership · Innovation · International Relations',
        standing:
          'QS 4-Star · EAHEA Accredited · QAHE Accredited · ACBSP Candidate · Swiss Registered',
        targetPage: 'dunster-honorary',
        ctaLabel: 'View Institution',
      },
      {
        id: 'hon-lsbs',
        logoStyle: 'solid-navy',
        logoAbbr: 'LSBS',
        logoLines: 'LONDON SCHOOL OF BUSINESS & SCIENCE',
        location: 'UNITED KINGDOM (LONDON)',
        name: 'London School of Business & Science',
        description:
          "A UK-based higher education institution established in 1988, accredited by ASIC. LSBS's honorary doctorate recognises extraordinary professional and humanitarian achievement.",
        categories:
          'Finance · Public Policy · Creative Industries · Global Philanthropy',
        standing: 'ASIC Accredited · UK Registered · Established 1988',
        targetPage: 'lsbs-honorary',
        ctaLabel: 'View Institution',
      },
    ],
    footnotePrefix: 'Not sure which institution is right for you?',
    footnoteLinkLabel: 'Book a confidential consultation',
    footnoteSuffix: '— we will match you based on your profile and goals.',
  },
  understanding: {
    eyebrow: 'UNDERSTANDING HONORARY RECOGNITION',
    title: 'What Is An Honorary Doctorate?',
    subtitle:
      "One of academia's oldest and most prestigious traditions — a formal act of institutional acknowledgement for a career that has created lasting impact.",
    cards: [
      {
        id: 'formal-honour',
        icon: 'ribbon',
        title: 'A Formal Institutional Honour',
        description:
          'An honorary doctorate (Doctor Honoris Causa) is conferred by a university to recognise exceptional professional achievement, leadership, and contribution to a field, industry, or society — without requiring coursework or research.',
      },
      {
        id: 'centuries-tradition',
        icon: 'book',
        title: 'Centuries of Academic Tradition',
        description:
          'Honorary degrees trace back to the 15th century and have been awarded to statesmen, scientists, artists, and leaders throughout history. Universities worldwide use this distinction to acknowledge exceptional human contribution.',
      },
      {
        id: 'globally-recognised',
        icon: 'globe',
        title: 'Globally Recognised Distinction',
        description:
          "Recipients carry the 'Dr.' prefix in professional and public settings, consistent with the conferring institution's guidelines. The award is recognised across academic, professional, and diplomatic contexts internationally.",
      },
      {
        id: 'why-awarded',
        icon: 'sparkles',
        title: 'Why Institutions Award It',
        description:
          'Universities grant honorary recognition to associate their institution with distinguished figures whose values and achievements align with their academic mission — and to formally acknowledge impact that transcends the classroom.',
      },
      {
        id: 'academic-significance',
        icon: 'shield',
        title: 'Academic Significance',
        description:
          "The award reflects the highest level of institutional acknowledgement — a statement by an accredited academic body that your life's work merits formal scholarly distinction. It carries the full weight of the conferring institution's standing.",
      },
      {
        id: 'not-degree-prog',
        icon: 'file',
        title: 'Not An Academic Degree Programme',
        description:
          'An honorary doctorate requires no examinations, no thesis, and no coursework. It is a recognition of achievements already earned across your professional career — not a qualification to be studied toward.',
      },
    ],
    quote:
      '"An honorary doctorate is not a shortcut to a credential. It is a formal institutional statement that your professional life has already earned distinction."',
  },
  recognitionProfiles: {
    eyebrow: 'RECOGNITION PROFILES',
    title: 'Who Is This Recognition For?',
    subtitle:
      'Honorary distinction is awarded across a wide spectrum of professional achievement — wherever extraordinary contribution can be verified and documented.',
    cards: [
      {
        id: 'entrepreneurs',
        icon: 'rocket',
        title: 'Entrepreneurs',
        description:
          'Founders who built enterprises, created employment, and disrupted markets',
      },
      {
        id: 'founders',
        icon: 'building',
        title: 'Founders',
        description:
          'Visionaries who created institutions, movements, or industries from the ground up',
      },
      {
        id: 'ceos-directors',
        icon: 'user',
        title: 'CEOs & Directors',
        description:
          'Executive leaders with documented records of organisational transformation',
      },
      {
        id: 'business-leaders',
        icon: 'chart',
        title: 'Business Leaders',
        description:
          'Senior professionals who shaped industries, markets, and business practice',
      },
      {
        id: 'authors',
        icon: 'book',
        title: 'Authors',
        description:
          'Writers and thought leaders whose published work has shaped professional discourse',
      },
      {
        id: 'public-servants',
        icon: 'building',
        title: 'Public Servants',
        description:
          'Government officials and civil servants who drove meaningful public policy impact',
      },
      {
        id: 'researchers',
        icon: 'lightbulb',
        title: 'Researchers',
        description:
          'Scientists and scholars whose work has advanced knowledge in their discipline',
      },
      {
        id: 'social-impact-leaders',
        icon: 'globe',
        title: 'Social Impact Leaders',
        description:
          'Changemakers who advanced equity, development, or humanitarian causes',
      },
      {
        id: 'artists-creatives',
        icon: 'sparkles',
        title: 'Artists & Creatives',
        description:
          'Cultural figures whose work has enriched or shaped society and public life',
      },
      {
        id: 'industry-innovators',
        icon: 'lightbulb',
        title: 'Industry Innovators',
        description:
          'Pioneers who introduced new approaches, technologies, or paradigms to their field',
      },
    ],
  },
  fieldsOfRecognition: {
    eyebrow: 'AREAS OF DISTINCTION',
    title: 'Fields of Recognition',
    subtitle:
      'Honorary doctorates are awarded across virtually every domain of professional and public life. Your field is almost certainly represented.',
    cards: [
      {
        id: 'field-business-leadership',
        icon: 'trend',
        title: 'Business Leadership',
        description:
          'Recognition for exceptional business achievements and industry leadership',
      },
      {
        id: 'field-entrepreneurship',
        icon: 'rocket',
        title: 'Entrepreneurship',
        description:
          'Recognition for founding companies and building enterprises',
      },
      {
        id: 'field-education',
        icon: 'cap',
        title: 'Education & Academic Leadership',
        description:
          'Recognition for contributions to education and academic advancement',
      },
      {
        id: 'field-tech-innovation',
        icon: 'lightbulb',
        title: 'Technology & Innovation',
        description:
          'Recognition for technological advancement and digital innovation',
      },
      {
        id: 'field-ai',
        icon: 'sparkles',
        title: 'Artificial Intelligence',
        description:
          'Recognition for contributions to AI development and ethics',
      },
      {
        id: 'field-healthcare',
        icon: 'shield',
        title: 'Healthcare & Medicine',
        description:
          'Recognition for healthcare advancement and medical contributions',
      },
      {
        id: 'field-public-service',
        icon: 'building',
        title: 'Public Service & Governance',
        description:
          'Recognition for government and public sector leadership',
      },
      {
        id: 'field-innovation-research',
        icon: 'lightbulb',
        title: 'Innovation & Research',
        description:
          'Recognition for innovative research and discovery',
      },
      {
        id: 'field-social-impact',
        icon: 'users',
        title: 'Social Impact & Community',
        description:
          'Recognition for social contributions and community development',
      },
      {
        id: 'field-finance',
        icon: 'trend',
        title: 'Finance & Economics',
        description:
          'Recognition for financial innovation and economic leadership',
      },
      {
        id: 'field-research-academia',
        icon: 'book',
        title: 'Research & Academia',
        description:
          'Recognition for academic research and scholarly contribution',
      },
      {
        id: 'field-sustainability',
        icon: 'globe',
        title: 'Sustainability & Environment',
        description:
          'Recognition for environmental and sustainability leadership',
      },
      {
        id: 'field-arts-culture',
        icon: 'sparkles',
        title: 'Arts & Culture',
        description:
          'Recognition for artistic and cultural contributions',
      },
      {
        id: 'field-media',
        icon: 'file',
        title: 'Media & Communication',
        description:
          'Recognition for media innovation and communication leadership',
      },
      {
        id: 'field-intl-relations',
        icon: 'globe',
        title: 'International Relations & Diplomacy',
        description:
          'Recognition for global leadership and international relations',
      },
    ],
  },
  awardPackage: {
    eyebrow: 'THE AWARD PACKAGE',
    title: 'What Recipients Receive',
    subtitle:
      'Honorary recognition is delivered as a comprehensive award package — each element designed to communicate distinction at the highest level.',
    cards: [
      {
        id: 'pkg-cert',
        icon: 'ribbon',
        title: 'Honorary Degree Certificate',
        description:
          'A formally issued, signed, and sealed certificate from the conferring institution — the permanent centrepiece of your recognition.',
      },
      {
        id: 'pkg-citation',
        icon: 'file',
        title: 'Recognition Citation',
        description:
          'A written citation documenting the specific achievements and contributions for which the distinction is being conferred.',
      },
      {
        id: 'pkg-record',
        icon: 'cap',
        title: 'Academic Recognition Record',
        description:
          "Permanent entry in the institution's official academic records — verifiable by third parties, employers, and academic bodies.",
      },
      {
        id: 'pkg-verification',
        icon: 'check',
        title: 'Institutional Verification',
        description:
          'An official verification letter and digital assets confirming the authenticity and standing of your honorary award.',
      },
      {
        id: 'pkg-ceremony',
        icon: 'building',
        title: 'Ceremonial Recognition',
        description:
          'Invitation to a formal recognition ceremony or convocation — in-person or virtual — marking the conferral of your distinction.',
      },
      {
        id: 'pkg-alumni',
        icon: 'globe',
        title: 'Global Alumni Association',
        description:
          "Membership in the institution's honorary recipients community — connecting you with a global network of distinguished alumni.",
      },
    ],
  },
  whyMatters: {
    eyebrow: 'PROFESSIONAL IMPACT',
    title: 'Why Honorary Recognition Matters',
    subtitle:
      'The real value of honorary distinction lies not in the certificate — but in what it permanently enables.',
    cards: [
      {
        id: 'why-credibility',
        icon: 'building',
        title: 'Professional Credibility',
        description:
          'A university-conferred doctorate elevates your standing in every room — boardrooms, conferences, academic institutions, and media appearances.',
      },
      {
        id: 'why-recognition',
        icon: 'cap',
        title: 'Institutional Recognition',
        description:
          'Formal affiliation with a globally accredited institution creates a verifiable, permanent record of your achievement that outlasts any professional role.',
      },
      {
        id: 'why-positioning',
        icon: 'globe',
        title: 'Global Positioning',
        description:
          'Honorary recognition is understood across borders. The "Dr." prefix carries meaning in every country, culture, and professional context.',
      },
      {
        id: 'why-thought',
        icon: 'file',
        title: 'Thought Leadership',
        description:
          'A doctoral distinction opens publishing platforms, keynote invitations, and academic commentary opportunities that would otherwise be inaccessible.',
      },
      {
        id: 'why-industry',
        icon: 'users',
        title: 'Industry Acknowledgement',
        description:
          'Beyond the individual, honorary recognition signals to peers, clients, and competitors that your career merits formal scholarly notice.',
      },
      {
        id: 'why-legacy',
        icon: 'trophy',
        title: 'Legacy Building',
        description:
          'An honorary doctorate is permanent. It is a part of your official record — and the record of the institution that awarded it — indefinitely.',
      },
      {
        id: 'why-academic',
        icon: 'book',
        title: 'Academic Association',
        description:
          'Recipients gain formal association with a university community — access to academic networks, events, and the intellectual ecosystem of the institution.',
      },
      {
        id: 'why-career',
        icon: 'trend',
        title: 'Career Advancement',
        description:
          'Board positions, advisory roles, professorial appointments, and executive placements increasingly favour candidates with doctoral standing.',
      },
    ],
  },
  internationalStanding: {
    eyebrow: 'INTERNATIONAL STANDING',
    title: 'Recognition That Travels With You Everywhere',
    paragraphs: [
      'An honorary doctorate from an internationally accredited institution is understood — and respected — in every country, professional context, and academic setting globally.',
    ],
    leftChecks: [
      'Recognised across 18+ countries by professional and academic bodies',
      'Accredited institutions with verifiable international standing',
      'Accepted in professional, academic, and diplomatic contexts',
      'Permanent record that cannot be taken away or diminished by time',
    ],
    highlights: [
      { id: 'stat-countries', label: '18+', text: 'COUNTRIES RECOGNISED' },
      { id: 'stat-accredited', label: '100%', text: 'ACCREDITED INSTITUTIONS' },
      { id: 'stat-partners', label: '6+', text: 'PARTNER UNIVERSITIES' },
      { id: 'stat-guided', label: '5,000+', text: 'PROFESSIONALS GUIDED' },
    ],
  },
  recognitionJourney: {
    eyebrow: 'FROM APPLICATION TO AWARD',
    title: 'The Recognition Journey',
    subtitle:
      'A structured, guided process from initial eligibility review through to formal award issuance.',
    steps: [
      {
        num: '01',
        tone: 'gold',
        title: 'Eligibility Review',
        description:
          'Submit your professional profile for confidential assessment against institutional nomination criteria.',
      },
      {
        num: '02',
        tone: 'blue',
        title: 'Profile Assessment',
        description:
          'Detailed review of your achievements, contributions, and the narrative of your professional impact.',
      },
      {
        num: '03',
        tone: 'cyan',
        title: 'Institution Matching',
        description:
          'Identification of the partner institution whose recognition focus and standing best aligns with your profile.',
      },
      {
        num: '04',
        tone: 'gold',
        title: 'Institution Review',
        description:
          "Your nomination is formally submitted to and reviewed by the partner institution's academic board.",
      },
      {
        num: '05',
        tone: 'blue',
        title: 'Recognition Approval',
        description:
          'Upon board approval, you receive formal confirmation of the honorary distinction and award terms.',
      },
      {
        num: '06',
        tone: 'cyan',
        title: 'Award Issuance',
        description:
          'Formal conferral of the Honorary Doctorate — certificate, documentation, and ceremonial recognition.',
      },
    ],
  },
  profileExamples: {
    eyebrow: 'RECOGNITION EXAMPLES',
    title: 'Distinguished Profile Examples',
    subtitle:
      'The types of professional backgrounds and achievements that lead to honorary recognition across different domains.',
    cards: [
      {
        id: 'ex-founder',
        role: 'FOUNDER & ENTREPRENEUR',
        honorific: 'HONORARY DOCTOR IN ENTREPRENEURSHIP',
        achievements:
          'Built 3 successful companies, created 500+ jobs, industry leadership',
        recognition:
          'Honorary Doctorate in Entrepreneurship recognizing business impact',
      },
      {
        id: 'ex-education',
        role: 'EDUCATION LEADER',
        honorific: 'HONORARY DOCTOR IN EDUCATION',
        achievements:
          'University president, curriculum innovation, student impact',
        recognition:
          'Honorary Doctorate in Education recognizing academic leadership',
      },
      {
        id: 'ex-tech',
        role: 'TECHNOLOGY EXECUTIVE',
        honorific: 'HONORARY DOCTOR IN INNOVATION',
        achievements:
          'Led digital transformation, technological breakthroughs, innovation impact',
        recognition:
          'Honorary Doctorate in Innovation recognizing technology leadership',
      },
      {
        id: 'ex-social',
        role: 'SOCIAL IMPACT LEADER',
        honorific: 'HONORARY DOCTOR IN PUBLIC SERVICE',
        achievements:
          'Built social enterprises, community development, social impact',
        recognition:
          'Honorary Doctorate in Public Service recognizing community contribution',
      },
      {
        id: 'ex-research',
        role: 'RESEARCH CONTRIBUTOR',
        honorific: 'HONORARY DOCTOR IN ACADEMIC LEADERSHIP',
        achievements:
          'Published researcher, peer-reviewed publications, research impact',
        recognition:
          'Honorary Doctorate in Academic Leadership recognizing scholarly contribution',
      },
      {
        id: 'ex-business',
        role: 'BUSINESS LEADER',
        honorific: 'HONORARY DOCTOR IN BUSINESS LEADERSHIP',
        achievements:
          'Corporate transformation, market impact, industry influence',
        recognition:
          'Honorary Doctorate in Business Leadership recognizing executive achievement',
      },
    ],
  },
  downloadableResources: {
    eyebrow: 'PROGRAMME MATERIALS',
    title: 'Downloadable Resources',
    subtitle:
      'Review detailed information about the honorary recognition pathway before beginning your assessment.',
    cards: [
      {
        id: 'res-brochure',
        icon: 'transcript',
        title: 'Recognition Overview Brochure',
        description:
          'A complete guide to the honorary doctorate process, eligibility criteria, institutions, and what recipients receive.',
        linkLabel: 'Download PDF',
      },
      {
        id: 'res-checklist',
        icon: 'check',
        title: 'Eligibility Checklist',
        description:
          'A structured checklist to help you assess your professional achievements against typical nomination criteria.',
        linkLabel: 'Download Checklist',
      },
      {
        id: 'res-guide',
        icon: 'building',
        title: 'Institution Comparison Guide',
        description:
          'A side-by-side overview of Kennedy University and Dunster Business School — recognition focus, accreditation, and process.',
        linkLabel: 'Download Guide',
      },
    ],
  },
  faqs: [
    {
      id: 'hon-faq-1',
      question: 'What exactly is an honorary doctorate?',
      answer:
        "An honorary doctorate (Doctor Honoris Causa) is the highest formal institutional honour conferred by an accredited university or business school to recognise extraordinary professional achievement, leadership, innovation, or societal impact — without coursework or research examinations.",
    },
    {
      id: 'hon-faq-2',
      question: 'Am I eligible for an honorary doctorate?',
      answer:
        'Eligibility is assessed holistically based on documented career excellence, sustained industry or societal impact (typically 15+ years), leadership roles, measurable public contributions, and a verifiable professional track record.',
    },
    {
      id: 'hon-faq-3',
      question: 'How is an honorary doctorate different from a regular doctorate?',
      answer:
        'An earned doctorate (PhD or DBA) requires multi-year academic coursework and original thesis research, whereas an honorary doctorate is conferred by an institutional board in recognition of accomplishments already achieved over an impactful career.',
    },
    {
      id: 'hon-faq-4',
      question: 'Can I use the title "Dr." with an honorary doctorate?',
      answer:
        'Yes. Recipients may use the "Dr." honorific prefix in ceremonial, biographical, public speaking, media, and professional settings in alignment with the conferring university’s guidelines and local disclosure norms (such as Hon.D. or Doctor Honoris Causa).',
    },
    {
      id: 'hon-faq-5',
      question: 'How long does the recognition process take?',
      answer:
        'From confidential profile assessment and curation through institutional board review to formal conferral and documentation issuance, the process typically takes between 6–8 weeks and 3–6 months depending on the conferring institution.',
    },
    {
      id: 'hon-faq-6',
      question: 'Do I need a university degree to be eligible?',
      answer:
        'Not necessarily. Because honorary doctorates evaluate real-world excellence and lifetime impact rather than academic transcripts, accomplished founders, leaders, creatives, and philanthropists may qualify on the strength of verifiable career distinction.',
    },
    {
      id: 'hon-faq-7',
      question: 'Which institution should I choose?',
      answer:
        'HazelBridge Education matches candidates across Kennedy University (USA/France), Dunster Business School (Zug, Switzerland · QS 4-Star), and London School of Business & Science (London, UK · ASIC Accredited) based on your sector, geography, and institutional alignment.',
    },
    {
      id: 'hon-faq-8',
      question: 'Is an honorary doctorate recognized internationally?',
      answer:
        'Yes. All partner institutions hold international accreditation and formal registration (such as QS 4-Star, EAHEA, QAHE, ASIC, French Ministry registration, or Swiss/US listings), enabling global verification across 18+ countries.',
    },
    {
      id: 'hon-faq-9',
      question: 'What are the professional benefits of honorary recognition?',
      answer:
        'Recipients gain enhanced boardroom and media credibility, formal affiliation with a respected global university community, permanent institutional record entry, speaking authority, and elevated executive positioning.',
    },
    {
      id: 'hon-faq-10',
      question: 'Can I include it on my LinkedIn or resume?',
      answer:
        'Yes. You may include your Honorary Doctorate (e.g., Doctor Honoris Causa / Honorary Doctorate) in your honours and awards, education, biographical summary, and executive profiles.',
    },
    {
      id: 'hon-faq-11',
      question: 'What documentation do I receive?',
      answer:
        'Every recipient receives a formally signed and sealed Honorary Degree Certificate, a written Recognition Citation, an official Academic Recognition Record entry, Verification Documentation, digital credentials, and ceremony invitation.',
    },
    {
      id: 'hon-faq-12',
      question: 'Is there a fee for an honorary doctorate?',
      answer:
        'While the honorary distinction itself is earned solely through merit and board approval, standard nomination curation, administrative processing, documentation issuance, and convocation facilitation charges apply depending on the selected pathway.',
    },
    {
      id: 'hon-faq-13',
      question: 'How is the recognition ceremony conducted?',
      answer:
        'Conferral ceremonies are conducted both in-person at formal academic convocations and virtually via global live-streamed ceremonies so recipients across 18+ countries can celebrate their distinction.',
    },
    {
      id: 'hon-faq-14',
      question: 'What is required for the application?',
      answer:
        'Applicants provide a comprehensive CV or biography, an achievement summary highlighting measurable impact, supporting public evidence (awards, press coverage, publications, patents, or board appointments), and valid identification.',
    },
    {
      id: 'hon-faq-15',
      question: 'Who reviews honorary doctorate applications?',
      answer:
        'Curated nomination files undergo initial screening by HazelBridge Education’s senior facilitation team before formal submission to the partner institution’s Academic Board or Honorary Awards Committee for independent final evaluation.',
    },
    {
      id: 'hon-faq-16',
      question: 'Can I lose an honorary doctorate?',
      answer:
        'Once conferred, an honorary doctorate forms a permanent entry in institutional archives; like all formal university honours worldwide, institutions reserve standard governance clauses regarding ethical conduct.',
    },
    {
      id: 'hon-faq-17',
      question: 'Will the institution promote my honorary doctorate?',
      answer:
        'Conferring institutions maintain official verification records and may highlight distinguished cohorts during convocation announcements, while providing digital credentials and official citation copy for your own press and publicity.',
    },
    {
      id: 'hon-faq-18',
      question: 'Can I pursue multiple honorary doctorates?',
      answer:
        'Yes. Leaders who make notable contributions across distinct domains or international jurisdictions occasionally receive honorary distinctions from multiple institutions over the course of their careers.',
    },
    {
      id: 'hon-faq-19',
      question: 'How does honorary recognition differ from honorary professorships?',
      answer:
        'An Honorary Doctorate honours lifetime leadership, innovation, or societal achievement with the Dr. (Honoris Causa) title, whereas an honorary professorship specifically recognises distinguished academic, teaching, or visiting scholarly affiliation.',
    },
    {
      id: 'hon-faq-20',
      question: 'What should I include in my achievement statement?',
      answer:
        'Highlight quantified career milestones (organisations founded, jobs scaled, policy reforms, social initiatives), international reach, publications or awards, media recognition, and the long-term legacy of your contributions.',
    },
  ],
};
