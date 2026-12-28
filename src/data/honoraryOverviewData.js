import honoraryBackdrop from '../assets/sabal-edd-hero.jpg';

export const HONORARY_OVERVIEW_DATA = {
  hero: {
    badge: 'HONORARY DOCTORATE RECOGNITION',
    title: 'A Distinguished Honour for a Lifetime of Achievement',
    subtitle:
      'HazelBridge helps accomplished professionals explore honorary doctorate opportunities through its associated academic institutions. This recognition pathway is intended for individuals whose leadership, work and contributions have made a meaningful difference in their fields and communities.',
    primaryLabel: 'Explore Recognition Options',
    secondaryLabel: 'Speak With Our Advisor',
    thirdLabel: 'View Programme Guide',
    backgroundImage: honoraryBackdrop,
    stats: [
      { value: '6+', label: 'Academic Institutions' },
      { value: '15+', label: 'Recognition Fields' },
      { value: '18+', label: 'Countries Represented' },
      { value: '5,000+', label: 'Applicants Guided' },
    ],
  },
  institutions: {
    eyebrow: 'OUR ACADEMIC ASSOCIATIONS',
    title: 'Explore the Institutions Behind Your Recognition',
    subtitle:
      'HazelBridge introduces applicants to different academic institutions offering honorary recognition pathways. Each institution has its own background, academic focus and approach to acknowledging professional contributions.',
    categoriesLabel: 'RECOGNITION AREAS',
    standingLabel: 'INSTITUTIONAL INFORMATION',
    cards: [
      {
        id: 'hon-kennedy',
        logoStyle: 'green-crest',
        logoAbbr: 'KENNEDY',
        logoLines: 'UNIVERSITY',
        location: 'United States / France / International',
        name: 'Kennedy University',
        description:
          'An international higher education institution with an established presence across different regions. Its honorary recognition pathway focuses on individuals who have demonstrated leadership, professional excellence and contributions beyond their immediate industry.',
        categories:
          'Business Leadership · Social Development · Education · Innovation',
        standing:
          "Academic and institutional affiliations vary by programme. Applicants should review the institution's current recognition and registration details.",
        targetPage: 'kennedy-honorary',
        ctaLabel: 'Explore Institution',
      },
      {
        id: 'hon-dunster',
        logoStyle: 'crimson-shield',
        logoAbbr: 'DUNSTER',
        logoLines: 'BUSINESS SCHOOL · SWITZERLAND',
        location: 'Zug, Switzerland',
        name: 'Dunster Business School',
        description:
          'Based in Switzerland, Dunster Business School offers an international business education environment. Its recognition pathway is relevant to professionals with notable experience in business, management, entrepreneurship and international leadership.',
        categories:
          'Business Management · Executive Leadership · Entrepreneurship · International Affairs',
        standing:
          'Swiss Registered · CHE-206.619.191 · Institutional recognition details available for review.',
        targetPage: 'dunster-honorary',
        ctaLabel: 'Explore Institution',
      },
      {
        id: 'hon-lsbs',
        logoStyle: 'solid-navy',
        logoAbbr: 'LSBS',
        logoLines: 'LONDON SCHOOL OF BUSINESS & SCIENCE',
        location: 'London, United Kingdom',
        name: 'London School of Business & Science',
        description:
          'Established in 1988, London School of Business & Science provides an academic setting focused on professional development and international education. Its honorary distinction pathway acknowledges individuals with significant achievements in their professions and wider communities.',
        categories:
          'Finance · Public Leadership · Creative Fields · Philanthropy',
        standing: 'ASIC Accredited · Established 1988 · United Kingdom',
        targetPage: 'lsbs-honorary',
        ctaLabel: 'Explore Institution',
      },
    ],
    closingText:
      'Not sure which institution matches your professional background? Speak with the HazelBridge team for guidance on available pathways and their respective requirements.',
    closingButtonLabel: 'Book a Personal Consultation',
  },
  understanding: {
    eyebrow: 'ABOUT HONORARY DEGREES',
    title: 'Understanding an Honorary Doctorate',
    subtitle:
      "An honorary doctorate is a special distinction granted by an academic institution to acknowledge an individual's outstanding work, leadership or contribution to society. It recognises achievements made throughout a person's professional or public life rather than academic study completed for the award.",
    cards: [
      {
        id: 'formal-honour',
        icon: 'ribbon',
        title: 'Recognition Based on Achievement',
        description:
          'The distinction acknowledges individuals whose professional experience, leadership or contributions have created a positive influence in their respective fields.',
      },
      {
        id: 'centuries-tradition',
        icon: 'book',
        title: 'A Longstanding Academic Custom',
        description:
          'Universities have presented honorary degrees for centuries to recognise remarkable contributions in science, education, business, culture and public service.',
      },
      {
        id: 'globally-recognised',
        icon: 'building',
        title: 'Institution-Based Distinction',
        description:
          "The recognition is formally granted by the institution responsible for the award. Its meaning and standing depend on that institution's policies and recognition framework.",
      },
      {
        id: 'why-awarded',
        icon: 'sparkles',
        title: 'Different From an Earned Doctorate',
        description:
          'Unlike a PhD or DBA, an honorary doctorate does not involve completing a research thesis, examinations or a regular academic programme.',
      },
      {
        id: 'academic-significance',
        icon: 'globe',
        title: 'Acknowledging Wider Contributions',
        description:
          'This distinction can recognise work that has influenced industries, supported communities, advanced knowledge or created lasting professional value.',
      },
      {
        id: 'not-degree-prog',
        icon: 'file',
        title: 'A Record of Professional Achievement',
        description:
          "The award provides formal documentation of the institution's decision to recognise an individual's contributions, subject to its own award and verification policies.",
      },
    ],
    quote:
      '"Meaningful recognition begins with achievements that have made a difference to people, professions and communities."',
  },
  recognitionProfiles: {
    eyebrow: 'PROFESSIONAL BACKGROUNDS',
    title: 'For Individuals Who Have Made a Meaningful Difference',
    subtitle:
      'Honorary doctorate nominations may be considered for people from different professional backgrounds. The main consideration is the quality of their achievements, their influence and the contributions they have made over time.',
    cards: [
      {
        id: 'entrepreneurs',
        icon: 'rocket',
        title: 'Entrepreneurs',
        description:
          'Business founders who have developed successful ventures, supported employment and contributed to industry growth.',
      },
      {
        id: 'founders',
        icon: 'building',
        title: 'Company Founders',
        description:
          'Individuals who have turned original ideas into organisations, projects or initiatives with lasting value.',
      },
      {
        id: 'ceos-directors',
        icon: 'user',
        title: 'CEOs and Directors',
        description:
          'Senior executives who have guided organisations, improved operations and delivered significant business results.',
      },
      {
        id: 'business-leaders',
        icon: 'chart',
        title: 'Business Professionals',
        description:
          'Experienced professionals whose knowledge, decisions and leadership have influenced their industries.',
      },
      {
        id: 'authors',
        icon: 'book',
        title: 'Authors and Writers',
        description:
          'Published writers whose books, research or professional publications have contributed useful ideas and knowledge.',
      },
      {
        id: 'public-servants',
        icon: 'building',
        title: 'Public Sector Professionals',
        description:
          'Individuals who have contributed to public administration, government initiatives and community development.',
      },
      {
        id: 'researchers',
        icon: 'lightbulb',
        title: 'Researchers and Academics',
        description:
          'Scholars whose research, teaching or discoveries have supported progress in their areas of study.',
      },
      {
        id: 'social-impact-leaders',
        icon: 'globe',
        title: 'Community Leaders',
        description:
          'People who have worked to improve communities through education, social programmes and humanitarian activities.',
      },
      {
        id: 'artists-creatives',
        icon: 'sparkles',
        title: 'Artists and Creative Professionals',
        description:
          'Creative individuals whose work has influenced culture, encouraged new ideas or reached wider audiences.',
      },
      {
        id: 'industry-innovators',
        icon: 'lightbulb',
        title: 'Industry Innovators',
        description:
          'Professionals who have introduced valuable solutions, developed new approaches or helped their industries move forward.',
      },
    ],
  },
  whyMatters: {
    eyebrow: 'THE VALUE OF RECOGNITION',
    title: 'How an Honorary Distinction Can Reflect Your Journey',
    subtitle:
      'Years of hard work, leadership and dedication deserve meaningful acknowledgement. An honorary doctorate can provide formal recognition of professional contributions while creating opportunities to share your experience with a wider audience.',
    cards: [
      {
        id: 'why-credibility',
        icon: 'building',
        title: 'Professional Reputation',
        description:
          'An institutional honour can add another dimension to your professional profile by acknowledging your achievements.',
      },
      {
        id: 'why-recognition',
        icon: 'cap',
        title: 'Formal Acknowledgement',
        description:
          'Receive an official distinction from the awarding institution, subject to its nomination and approval process.',
      },
      {
        id: 'why-positioning',
        icon: 'globe',
        title: 'International Connections',
        description:
          'Explore opportunities to connect with academic communities and professionals from different parts of the world.',
      },
      {
        id: 'why-thought',
        icon: 'file',
        title: 'Sharing Professional Knowledge',
        description:
          'Your experience and achievements may create opportunities to participate in discussions, events and knowledge-sharing activities.',
      },
      {
        id: 'why-industry',
        icon: 'users',
        title: 'Recognition Within Your Industry',
        description:
          'A formal distinction can help highlight your contribution to your profession, organisation or wider industry.',
      },
      {
        id: 'why-legacy',
        icon: 'trophy',
        title: 'A Lasting Professional Milestone',
        description:
          'The award can become an important part of your professional history, with records maintained according to institutional policies.',
      },
      {
        id: 'why-academic',
        icon: 'book',
        title: 'Academic Engagement',
        description:
          'Depending on institutional arrangements, recipients may have opportunities to engage with academic activities and professional networks.',
      },
      {
        id: 'why-career',
        icon: 'trend',
        title: 'Personal Achievement',
        description:
          'An honorary distinction can serve as an acknowledgement of the dedication and effort behind your professional journey.',
      },
    ],
  },
  fieldsOfRecognition: {
    eyebrow: 'AREAS OF PROFESSIONAL CONTRIBUTION',
    title: 'Discover the Fields That Celebrate Achievement',
    subtitle:
      'Professional excellence takes many forms. HazelBridge helps applicants explore honorary doctorate categories connected to their experience, knowledge and contributions.',
    cards: [
      {
        id: 'field-business-leadership',
        icon: 'trend',
        title: 'Business and Management',
        description:
          'For professionals who have demonstrated strong management skills and helped organisations achieve meaningful progress.',
      },
      {
        id: 'field-entrepreneurship',
        icon: 'rocket',
        title: 'Entrepreneurial Development',
        description:
          'For individuals who have established businesses, developed new ventures or created employment opportunities.',
      },
      {
        id: 'field-education',
        icon: 'cap',
        title: 'Education and Learning',
        description:
          'For educators, academic professionals and leaders who have improved learning opportunities and educational practices.',
      },
      {
        id: 'field-tech-innovation',
        icon: 'lightbulb',
        title: 'Technology and Digital Progress',
        description:
          'For professionals who have introduced useful technologies, digital solutions and new ways of working.',
      },
      {
        id: 'field-ai',
        icon: 'sparkles',
        title: 'Artificial Intelligence',
        description:
          'For individuals contributing to artificial intelligence, responsible technology development and practical AI applications.',
      },
      {
        id: 'field-healthcare',
        icon: 'shield',
        title: 'Healthcare and Medical Services',
        description:
          'For professionals whose work has supported healthcare improvements, medical knowledge and better patient services.',
      },
      {
        id: 'field-public-service',
        icon: 'building',
        title: 'Government and Public Administration',
        description:
          'For individuals who have contributed to public institutions, governance and community-focused initiatives.',
      },
      {
        id: 'field-innovation-research',
        icon: 'lightbulb',
        title: 'Scientific Research',
        description:
          'For researchers and innovators whose discoveries or studies have added value to their respective disciplines.',
      },
      {
        id: 'field-social-impact',
        icon: 'users',
        title: 'Social Development',
        description:
          'For people who have supported social progress, community welfare and humanitarian projects.',
      },
      {
        id: 'field-finance',
        icon: 'trend',
        title: 'Banking and Economics',
        description:
          'For professionals who have influenced financial services, economic development and business finance.',
      },
      {
        id: 'field-research-academia',
        icon: 'book',
        title: 'Academic Research',
        description:
          'For scholars who have contributed to higher education, professional learning and academic knowledge.',
      },
      {
        id: 'field-sustainability',
        icon: 'globe',
        title: 'Environment and Sustainability',
        description:
          'For individuals working towards environmental protection, sustainable practices and responsible development.',
      },
      {
        id: 'field-arts-culture',
        icon: 'sparkles',
        title: 'Arts and Creative Work',
        description:
          'For artists and creative professionals whose work has contributed to cultural development and artistic expression.',
      },
      {
        id: 'field-media',
        icon: 'file',
        title: 'Media and Communication',
        description:
          'For professionals who have influenced communication, journalism, media production and public awareness.',
      },
      {
        id: 'field-intl-relations',
        icon: 'globe',
        title: 'Diplomacy and International Affairs',
        description:
          'For individuals who have supported international cooperation, diplomatic relationships and cross-border development.',
      },
    ],
  },
  awardPackage: {
    eyebrow: 'AWARD DOCUMENTATION',
    title: 'Documents and Recognition Provided by the Institution',
    subtitle:
      'The awarding institution determines the documents and arrangements provided to successful recipients. Depending on the selected pathway, the recognition package may include the following items.',
    cards: [
      {
        id: 'pkg-cert',
        icon: 'ribbon',
        title: 'Honorary Degree Certificate',
        description:
          'An official certificate issued by the awarding institution to record the honorary distinction.',
      },
      {
        id: 'pkg-citation',
        icon: 'file',
        title: 'Award Citation',
        description:
          'A written statement describing the achievements and contributions recognised through the award.',
      },
      {
        id: 'pkg-record',
        icon: 'cap',
        title: 'Institutional Record',
        description:
          "An entry maintained within the institution's records according to its documentation and verification procedures.",
      },
      {
        id: 'pkg-verification',
        icon: 'check',
        title: 'Award Verification',
        description:
          'Relevant confirmation documents that may be used to verify the award directly with the institution.',
      },
      {
        id: 'pkg-ceremony',
        icon: 'building',
        title: 'Recognition Ceremony',
        description:
          'Depending on institutional arrangements, recipients may be invited to attend a formal ceremony or participate in a virtual presentation.',
      },
      {
        id: 'pkg-alumni',
        icon: 'globe',
        title: 'Academic Community Connection',
        description:
          'Eligible recipients may receive information about relevant alumni activities and institutional networking opportunities.',
      },
    ],
  },
  internationalStanding: {
    eyebrow: 'AN INTERNATIONAL OUTLOOK',
    title: 'Explore Recognition Across International Institutions',
    subtitle:
      'Academic institutions operate under different national regulations and recognition systems. HazelBridge helps applicants understand the background of associated institutions and explore the available honorary doctorate pathways.',
    cards: [
      {
        id: 'intl-bg',
        icon: 'globe',
        title: 'International Academic Background',
        description:
          'Explore institutions based in different countries and understand their individual academic environments.',
      },
      {
        id: 'intl-info',
        icon: 'building',
        title: 'Institutional Information',
        description:
          'Review available registration, accreditation and affiliation details before choosing a recognition pathway.',
      },
      {
        id: 'intl-rel',
        icon: 'target',
        title: 'Professional Relevance',
        description:
          "Understand how the institution's recognition categories relate to your professional experience and achievements.",
      },
      {
        id: 'intl-clear',
        icon: 'file',
        title: 'Clear Award Information',
        description:
          "Learn about the awarding body's policies, documentation and the conditions attached to its honorary distinction.",
      },
    ],
    statsRow: [
      { value: '18+', label: 'Country Representation' },
      { value: '6+', label: 'Associated Institutions' },
      { value: '5,000+', label: 'Applicants Guided' },
    ],
  },
  recognitionJourney: {
    eyebrow: 'YOUR APPLICATION JOURNEY',
    title: 'From Initial Review to Formal Recognition',
    subtitle:
      'The honorary doctorate process involves several stages. HazelBridge provides guidance throughout the application journey, while the final nomination decision and award approval remain with the relevant institution.',
    steps: [
      {
        num: '01',
        tone: 'gold',
        title: 'Initial Eligibility Check',
        description:
          'Share your professional background, experience and major achievements for an initial review.',
      },
      {
        num: '02',
        tone: 'blue',
        title: 'Achievement Review',
        description:
          'Your profile is assessed to understand your professional contributions, leadership and overall impact.',
      },
      {
        num: '03',
        tone: 'cyan',
        title: 'Institution Selection',
        description:
          'Explore the associated institution whose recognition categories are most relevant to your background.',
      },
      {
        num: '04',
        tone: 'gold',
        title: 'Nomination Submission',
        description:
          'Once the required information is prepared, your nomination can be submitted for institutional consideration.',
      },
      {
        num: '05',
        tone: 'blue',
        title: 'Institutional Decision',
        description:
          'The institution reviews the nomination and determines whether the applicant meets its recognition requirements.',
      },
      {
        num: '06',
        tone: 'cyan',
        title: 'Formal Award Process',
        description:
          "Successful applicants receive the relevant award confirmation and documentation according to the institution's procedures.",
      },
    ],
  },
  profileExamples: {
    eyebrow: 'RECOGNITION IN PRACTICE',
    title: 'How Different Achievements May Be Recognised',
    subtitle:
      "Every professional journey is different. These examples show how an individual's experience and contributions may relate to different honorary recognition categories. They are illustrative examples, not confirmed award recipients.",
    achievementLabel: 'ACHIEVEMENT',
    recognitionLabel: 'RECOGNITION FOCUS',
    cards: [
      {
        id: 'ex-founder',
        role: 'Business Entrepreneur',
        honorific: 'Honorary Doctorate in Entrepreneurship',
        achievements:
          'Established multiple businesses, developed new markets and created employment opportunities.',
        recognition:
          'Acknowledging business development, entrepreneurial leadership and industry contribution.',
      },
      {
        id: 'ex-education',
        role: 'Education Professional',
        honorific: 'Honorary Doctorate in Education',
        achievements:
          'Introduced improved learning methods, supported students and contributed to educational development.',
        recognition:
          'Acknowledging educational leadership and contributions to learning.',
      },
      {
        id: 'ex-tech',
        role: 'Technology Leader',
        honorific: 'Honorary Doctorate in Technology and Innovation',
        achievements:
          'Led technology projects, introduced digital solutions and supported innovation within an organisation.',
        recognition:
          'Acknowledging technological progress and professional innovation.',
      },
      {
        id: 'ex-social',
        role: 'Community Development Leader',
        honorific: 'Honorary Doctorate in Social Development',
        achievements:
          "Created community programmes and supported initiatives focused on improving people's lives.",
        recognition:
          'Acknowledging social contribution and community development.',
      },
      {
        id: 'ex-research',
        role: 'Research Professional',
        honorific: 'Honorary Doctorate in Research',
        achievements:
          'Contributed to research projects, published professional work and supported the development of new knowledge.',
        recognition:
          'Acknowledging research contribution and academic development.',
      },
      {
        id: 'ex-business',
        role: 'Corporate Executive',
        honorific: 'Honorary Doctorate in Business Leadership',
        achievements:
          'Managed organisational growth, introduced business improvements and guided major corporate initiatives.',
        recognition:
          'Acknowledging executive experience and organisational leadership.',
      },
    ],
  },
  faqsMeta: {
    eyebrow: 'HELPFUL INFORMATION',
    title: 'Questions About Honorary Doctorate Recognition',
    subtitle:
      'Find answers to common questions about eligibility, institutional approval, documentation and the honorary recognition process.',
  },
  faqs: [
    {
      id: 'hon-faq-1',
      question: 'What does an honorary doctorate mean?',
      answer:
        'An honorary doctorate is a distinction awarded by an academic institution to acknowledge exceptional achievements or contributions. It is not earned through a regular academic programme, examinations or research.',
    },
    {
      id: 'hon-faq-2',
      question: 'Who can apply for an honorary doctorate?',
      answer:
        'Experienced professionals, business owners, educators, researchers, public figures and community leaders may be considered. Eligibility depends on their achievements and the requirements set by the awarding institution.',
    },
    {
      id: 'hon-faq-3',
      question: 'How is an honorary doctorate different from a PhD?',
      answer:
        'A PhD is an academic qualification earned through research and other university requirements. An honorary doctorate is an award recognising achievements that an individual has already made.',
    },
    {
      id: 'hon-faq-4',
      question: 'Can I use the title Dr. after receiving an honorary doctorate?',
      answer:
        "The use of the Dr. title depends on the awarding institution's rules and the regulations of the country where it is used. An honorary doctorate should always be clearly identified as honorary and not presented as an earned PhD or professional qualification.",
    },
    {
      id: 'hon-faq-5',
      question: 'How long does the application process take?',
      answer:
        'The timeline depends on the institution, the completeness of your documents and its review schedule. HazelBridge can explain the expected stages and available timelines before you proceed.',
    },
    {
      id: 'hon-faq-6',
      question: 'Is a previous university degree compulsory?',
      answer:
        'Not necessarily. Some institutions may consider professional achievements and exceptional contributions even when an applicant does not hold a university degree. The exact requirements depend on the awarding institution.',
    },
    {
      id: 'hon-faq-7',
      question: 'How do I select the right institution?',
      answer:
        "Your professional background, area of contribution and the institution's recognition policies should guide your choice. HazelBridge can help you understand the available options before submitting a nomination.",
    },
    {
      id: 'hon-faq-8',
      question: 'Is an honorary doctorate internationally recognised?',
      answer:
        'International recognition varies according to the awarding institution, its legal status and the rules of the country where the award is presented. An honorary distinction should not automatically be treated as an equivalent to an earned academic doctorate.',
    },
    {
      id: 'hon-faq-9',
      question: 'What professional value can an honorary doctorate provide?',
      answer:
        "It can provide formal acknowledgement of professional achievements and serve as a milestone in an individual's career. Its value depends on the institution, the recipient's contributions and the context in which the distinction is presented.",
    },
    {
      id: 'hon-faq-10',
      question: 'Can I mention an honorary doctorate on LinkedIn or my CV?',
      answer:
        "Yes, you can generally mention an honorary award on your professional profile. Make sure to identify it as an honorary distinction and include the awarding institution's correct name.",
    },
    {
      id: 'hon-faq-11',
      question: 'What documents will I receive after approval?',
      answer:
        'The documents depend on the awarding institution. They may include an honorary degree certificate, an award citation and relevant confirmation or verification documents.',
    },
    {
      id: 'hon-faq-12',
      question: 'Is there an application fee?',
      answer:
        'Fees may vary depending on the institution and the selected recognition pathway. Applicants should request a clear breakdown of applicable charges, including any ceremony or documentation costs, before making a payment.',
    },
    {
      id: 'hon-faq-13',
      question: 'How does the recognition ceremony take place?',
      answer:
        'Ceremony arrangements depend on the awarding institution. Some institutions may organise an in-person convocation, while others may provide a virtual or alternative presentation format.',
    },
    {
      id: 'hon-faq-14',
      question: 'What information is required for an application?',
      answer:
        'Applicants may need to provide their CV, professional history, educational background, achievement statement, supporting documents and identification details as requested by the institution.',
    },
    {
      id: 'hon-faq-15',
      question: 'Who makes the final decision on an honorary doctorate?',
      answer:
        'The awarding institution is responsible for reviewing nominations and making the final decision. HazelBridge can assist with application preparation and communication but cannot guarantee institutional approval.',
    },
    {
      id: 'hon-faq-16',
      question: 'Can an honorary doctorate be withdrawn?',
      answer:
        'An institution may have policies that allow an honorary award to be withdrawn in certain circumstances. The conditions depend on its rules and the terms under which the distinction was granted.',
    },
    {
      id: 'hon-faq-17',
      question: 'Will the institution publicly announce my recognition?',
      answer:
        "Public announcements depend on the institution's communication policies and the recipient's consent. Applicants should confirm whether their award details may be published or shared.",
    },
    {
      id: 'hon-faq-18',
      question: 'Can someone receive more than one honorary doctorate?',
      answer:
        "It is possible for an individual to receive honorary distinctions from different institutions. Each award is considered separately and must meet the respective institution's requirements.",
    },
    {
      id: 'hon-faq-19',
      question: 'How is an honorary doctorate different from an honorary professorship?',
      answer:
        'An honorary doctorate recognises significant professional or public contributions through a doctoral distinction. An honorary professorship is a separate form of institutional recognition associated with academic or professional standing. Their meaning and conditions depend on the awarding institution.',
    },
    {
      id: 'hon-faq-20',
      question: 'What should I write in my achievement statement?',
      answer:
        'Your statement should explain your professional journey, major accomplishments and the difference your work has made. Include specific examples, leadership experience, projects, publications, awards or community contributions. Keep the information accurate and provide supporting evidence wherever possible.',
    },
  ],
  downloadableResources: {
    eyebrow: 'INFORMATION AND GUIDANCE',
    title: 'Resources to Help You Understand the Process',
    subtitle:
      'Explore useful programme information before deciding whether to pursue an honorary doctorate. These materials explain the application stages, eligibility considerations and associated institutions.',
    cards: [
      {
        id: 'res-brochure',
        icon: 'transcript',
        title: 'Honorary Recognition Guide',
        description:
          'Learn about the purpose of honorary degrees, the application journey and the types of achievements institutions may consider.',
        linkLabel: 'Download Information',
      },
      {
        id: 'res-checklist',
        icon: 'check',
        title: 'Applicant Preparation Checklist',
        description:
          'Review the professional details, supporting documents and achievement information you may need when preparing your nomination.',
        linkLabel: 'View Checklist',
      },
      {
        id: 'res-guide',
        icon: 'building',
        title: 'Institution Information Guide',
        description:
          'Understand the backgrounds, recognition areas and institutional details of the available academic partners.',
        linkLabel: 'Explore Institutions',
        scrollTarget: 'honorary-institutions',
      },
    ],
  },
  finalCta: {
    eyebrow: 'YOUR PROFESSIONAL JOURNEY DESERVES RECOGNITION',
    title: 'Take the First Step Towards Formal Recognition',
    subtitle:
      'Your professional journey may hold achievements worth celebrating. Connect with HazelBridge to discuss your background, understand the available honorary doctorate pathways and learn what is required for an initial assessment.',
    primaryLabel: 'Request an Eligibility Review',
    secondaryLabel: 'Book a Consultation',
    thirdLabel: 'Download Programme Guide',
    closingNote:
      'Our team can help you understand the process and prepare for the next step. Final recognition decisions are made by the respective awarding institution.',
  },
};
