import campusBackdrop from '../assets/kennedy-phd-campus.jpg';

export const PARTNER_UNIVERSITIES_HERO = {
  eyebrow: 'GLOBAL UNIVERSITY NETWORK',
  title: 'Explore Global University Partnerships for Your Academic Growth',
  subtitle:
    'Connect with international universities and explore academic opportunities that match your education, professional experience and future ambitions. HazelBridge helps you understand different institutions and choose a suitable learning pathway.',
  primaryLabel: 'Book a Consultation',
  primaryArrow: true,
  secondaryLabel: 'Explore Universities',
  secondaryArrow: true,
};

export const PARTNER_UNIVERSITIES_CAROUSEL = {
  eyebrow: 'OUR UNIVERSITY NETWORK',
  title: 'Discover Universities Across the World',
  subtitle:
    'Explore a range of international institutions offering academic programmes, executive education and professional development opportunities. HazelBridge helps you learn about their programmes, locations and admission requirements before making a decision.',
  cards: [
    {
      id: 'kennedy-university',
      name: 'Kennedy University',
      country: 'United States',
      description:
        'Explore higher education opportunities at an institution with an international presence and programmes for experienced professionals.',
      programs: ['DBA', 'PhD', 'Honorary Doctorate'],
      targetPage: 'kennedy-dba',
      ctaLabel: 'Explore University',
      logo: {
        icon: 'ribbon',
        accent: '#15803d',
        sealBg: '#ecfdf5',
        sealBorder: '#bbf7d0',
        abbr: 'KENNEDY',
        lines: 'UNIVERSITY',
        textColor: '#14532d',
      },
    },
    {
      id: 'dunster-business-school',
      featured: true,
      name: 'Dunster Business School',
      country: 'Switzerland',
      description:
        'Discover business education and doctoral study options designed for professionals looking to develop their leadership and academic knowledge.',
      programs: ['DBA', 'PhD', 'Honorary Doctorate'],
      targetPage: 'dunster-dba',
      ctaLabel: 'Explore University',
      logo: {
        icon: 'shield',
        accent: '#b91c1c',
        sealBg: '#fef2f2',
        sealBorder: '#fecaca',
        abbr: 'DUNSTER',
        lines: 'BUSINESS SCHOOL · SWITZERLAND',
        textColor: '#1e293b',
      },
    },
    {
      id: 'lsbs',
      name: 'London School of Business and Science',
      country: 'United Kingdom',
      description:
        'Learn about honorary recognition opportunities for individuals with notable professional achievements and contributions.',
      programs: ['Honorary Doctorate'],
      targetPage: 'lsbs-honorary',
      ctaLabel: 'Explore University',
      logo: {
        variant: 'solid-bar',
        bg: '#0a1e5e',
        fg: '#ffffff',
        abbr: 'LSBS',
        lines: 'LONDON SCHOOL OF BUSINESS & SCIENCE',
      },
    },
  ],
};

export const REGIONAL_PATHWAYS = {
  eyebrow: 'INTERNATIONAL LEARNING OPPORTUNITIES',
  title: 'Academic Opportunities Across Different Regions',
  subtitle:
    'Every country has its own education system and academic requirements. HazelBridge helps professionals explore international study options while understanding the regional considerations that may affect their academic journey.',
  cards: [
    {
      id: 'europe',
      region: 'Europe',
      description:
        'Explore business schools and academic institutions across Europe offering professional education and advanced learning opportunities.',
      countries: ['United Kingdom', 'Germany', 'France', 'Switzerland', 'Netherlands'],
    },
    {
      id: 'americas',
      region: 'Americas',
      description:
        'Discover educational opportunities across North and South America for professionals interested in international business and leadership development.',
      countries: ['United States', 'Canada', 'Brazil'],
    },
    {
      id: 'asia-pacific',
      region: 'Asia-Pacific',
      description:
        'Explore growing academic opportunities across Asia-Pacific, including programmes in business, technology and executive education.',
      countries: ['India', 'Singapore', 'Australia', 'Sri Lanka'],
    },
    {
      id: 'middle-east-africa',
      region: 'Middle East & Africa',
      description:
        'Find academic and professional learning opportunities for business leaders, entrepreneurs and experienced professionals across these regions.',
      countries: ['UAE', 'Saudi Arabia', 'Kenya', 'Nigeria'],
    },
  ],
};

export const RECOGNITION_PATHWAYS = {
  eyebrow: 'CHOOSE YOUR ACADEMIC DIRECTION',
  title: 'Find an Academic Path That Matches Your Goals',
  subtitle:
    'Whether you want to pursue advanced research, receive professional recognition or build new leadership skills, HazelBridge helps you explore different academic routes based on your experience and future plans.',
  cards: [
    {
      id: 'doctoral-pathways',
      featured: true,
      icon: 'cap',
      title: 'Doctoral Study Programmes',
      description:
        'Take your academic and professional knowledge further through advanced study and research-based qualifications.',
      tags: [
        'Doctor of Business Administration',
        'Doctor of Philosophy',
        'Post-Doctoral Fellowship',
      ],
      ctaLabel: 'Discover Doctoral Options',
      targetPage: 'all-dba',
    },
    {
      id: 'honorary-recognition',
      icon: 'ribbon',
      title: 'Honorary Academic Awards',
      description:
        'Explore institutional recognition opportunities for individuals who have made meaningful contributions through leadership, professional work or public service.',
      tags: ['Honorary Doctorate', 'Honorary Professorship'],
      ctaLabel: 'Explore Recognition',
      targetPage: 'honorary-overview',
    },
    {
      id: 'executive-certifications',
      icon: 'check',
      title: 'Professional Certificate Programmes',
      description:
        'Develop specialist knowledge and practical capabilities through focused learning programmes for modern business and leadership roles.',
      tags: [
        'Executive AI Certificate',
        'Leadership Certificate',
        'Corporate Learning',
      ],
      ctaLabel: 'View Certificate Options',
      targetPage: 'agentic-ai',
    },
  ],
};

export const PARTNERSHIP_STANDARDS = {
  sectionEyebrow: 'OUR APPROACH',
  sectionTitle: 'Meaningful Academic Connections Beyond University Names',
  sectionSubtitle:
    'Choosing an institution involves more than looking at its name or location. HazelBridge encourages applicants to understand the programme structure, institutional background and recognition requirements before moving forward.',
  eyebrow: 'OUR PARTNERSHIP APPROACH',
  title: 'The Right Institution Makes a Difference',
  paragraphs: [
    'A suitable academic programme should support your professional direction and meet your learning expectations. We focus on helping applicants understand their choices rather than simply presenting university names.',
  ],
  cards: [
    {
      id: 'programme-understanding',
      title: 'Programme Understanding',
      description:
        'Learn about course structure, academic expectations and the learning approach before applying.',
    },
    {
      id: 'recognition-information',
      title: 'Recognition Information',
      description:
        "Understand the institution's credentials, relevant affiliations and country-specific recognition considerations.",
    },
    {
      id: 'professional-relevance',
      title: 'Professional Relevance',
      description:
        'Explore how a programme connects with your career experience and future professional plans.',
    },
    {
      id: 'ongoing-evaluation',
      title: 'Ongoing Evaluation',
      description:
        'Review available institutional information and programme suitability before making an academic commitment.',
    },
  ],
};

export const PARTNER_PROCESS = {
  eyebrow: 'YOUR ACADEMIC JOURNEY',
  title: 'Your Journey From Enquiry to Enrolment',
  subtitle:
    'HazelBridge follows a clear guidance process to help applicants understand their options, review admission requirements and prepare for their chosen academic programme.',
  steps: [
    {
      step: 1,
      title: 'Personal Consultation',
      description:
        'Share your educational background, professional experience and what you want to achieve through further study.',
    },
    {
      step: 2,
      title: 'Profile & Eligibility Review',
      description:
        'Your qualifications and experience are reviewed against the relevant programme and institution requirements.',
    },
    {
      step: 3,
      title: 'Programme Selection',
      description:
        'Explore suitable institutions and identify an academic route that matches your background and career direction.',
    },
    {
      step: 4,
      title: 'Application Assistance',
      description:
        'Receive guidance with application steps, required documents and the next stages of the admission process.',
    },
  ],
};

export const CREDIBILITY_STANDARDS = {
  eyebrow: 'CLEAR INFORMATION. CONFIDENT DECISIONS.',
  title: 'Understand Your Options Before You Apply',
  subtitle:
    'Academic decisions deserve proper attention. HazelBridge encourages applicants to review programme details, institutional information and eligibility conditions before choosing a university or qualification.',
  ctaLabel: 'Book Your Consultation',
  cards: [
    {
      id: 'institution-details',
      title: 'Institution Details',
      description:
        'Review available information about the university, its location and academic offerings.',
    },
    {
      id: 'recognition-guidance',
      title: 'Recognition Guidance',
      description:
        'Learn how academic recognition requirements can differ across countries and professional sectors.',
    },
    {
      id: 'admission-requirements',
      title: 'Admission Requirements',
      description:
        'Understand the qualifications, experience and documents needed for your selected programme.',
    },
    {
      id: 'clear-programme-info',
      title: 'Clear Programme Information',
      description:
        'Get a better understanding of programme expectations, available options and important conditions before enrolling.',
    },
  ],
};

export const PARTNER_UNIVERSITIES_FAQ = {
  eyebrow: 'HELPFUL INFORMATION',
  title: 'Common Questions About Universities and Academic Programmes',
  subtitle:
    'Find answers to common questions about international universities, programme selection, academic recognition and the admission process.',
  items: [
    {
      id: 'pu-faq-1',
      question: 'How can I explore universities through HazelBridge?',
      answer:
        'You can browse the available university profiles and learn about their academic programmes, locations and study options. Our team can also help you understand which opportunities may match your background.',
    },
    {
      id: 'pu-faq-2',
      question: 'Are all international universities recognised in every country?',
      answer:
        'No. Recognition requirements can vary depending on the country, institution and purpose of the qualification. It is important to check the relevant education authority and professional requirements before applying.',
    },
    {
      id: 'pu-faq-3',
      question: 'What is the difference between a DBA and a PhD?',
      answer:
        'A DBA generally focuses on applying business knowledge and research to professional challenges. A PhD usually involves original research that contributes to an academic field. Both have different academic objectives and admission requirements.',
    },
    {
      id: 'pu-faq-4',
      question: 'Can working professionals apply for international programmes?',
      answer:
        'Many institutions offer programmes designed for experienced professionals. However, admission depends on the specific qualification, work experience and entry conditions of the selected institution.',
    },
    {
      id: 'pu-faq-5',
      question: 'Does HazelBridge help with university applications?',
      answer:
        'Yes. HazelBridge provides guidance with programme selection, eligibility information, application preparation and the admission process, depending on the services available for each programme.',
    },
    {
      id: 'pu-faq-6',
      question: "Which countries are covered by HazelBridge's university network?",
      answer:
        'The university network includes institutions across countries such as the United States, United Kingdom, Switzerland, Belgium, France, Canada and India. Programme availability depends on the institution and selected academic pathway.',
    },
  ],
};

export const PARTNER_UNIVERSITIES_FINAL_CTA = {
  eyebrow: 'YOUR NEXT ACADEMIC STEP',
  title: 'Take the Next Step Towards Your Academic Goals',
  subtitle:
    'Explore international universities, understand your study options and find a programme that supports your professional ambitions. Connect with HazelBridge to begin your academic journey with the right information.',
  primaryLabel: 'Book a Consultation',
  secondaryLabel: 'Explore Programmes',
  bgImage: campusBackdrop,
};
