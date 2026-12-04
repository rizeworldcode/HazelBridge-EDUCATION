import kennedyPhdBanner from '../assets/kennedy-phd-banner.jpg';
import kennedyPhdCampus from '../assets/kennedy-phd-campus.jpg';
import { KENNEDY_DBA_DATA } from './kennedyDbaData';

export const KENNEDY_PHD_DATA = {
  universityName: 'KENNEDY UNIVERSITY',
  universityShort: 'KU',
  universityAccent: '#166534',
  programmeBadge: 'PhD Programme',
  eyebrow: 'KENNEDY UNIVERSITY · USA / FRANCE',
  title: 'Doctor of Philosophy (PhD)',
  subtitle:
    'Research-led doctoral education for the next generation of global thought leaders. Rigorous original scholarship with international academic recognition.',
  primaryLabel: 'Book Consultation',
  secondaryLabel: 'Download Brochure',
  bannerImage: kennedyPhdBanner,
  bannerAlt: 'Kennedy University sunlit historic academic library corridor',
  meta: [
    { label: 'COUNTRY', value: 'USA / France' },
    { label: 'DELIVERY MODE', value: 'Online' },
    { label: 'DURATION', value: '36–48 Months' },
    { label: 'LANGUAGE', value: 'English' },
    { label: 'INTAKE', value: 'Rolling' },
  ],
  institution: {
    ...KENNEDY_DBA_DATA.institution,
    campusImage: kennedyPhdCampus,
    campusAlt: 'Kennedy University classical campus hall and green lawn',
  },
  advantages: {
    eyebrow: 'COMPETITIVE ADVANTAGES',
    title: 'Why Scholars Choose Kennedy University',
    subtitle:
      'Distinctive benefits that set our PhD programme apart from traditional research pathways',
    cards: [
      {
        id: 'independent-research',
        icon: 'bolt',
        title: 'Independent Research Model',
        description:
          'Full academic freedom to pursue original scholarship aligned with your intellectual interests',
      },
      {
        id: 'international-network',
        icon: 'globe',
        title: 'International Academic Network',
        description:
          'Access to faculty and peer networks spanning 18+ countries for global scholarly collaboration',
      },
      {
        id: 'flexible-distance',
        icon: 'users',
        title: 'Flexible Distance Learning',
        description:
          'Online delivery designed for researchers who cannot relocate for full-time residential study',
      },
      {
        id: 'expert-supervision',
        icon: 'book',
        title: 'Expert Supervision',
        description:
          'Matched with supervisors who have deep expertise in your specific research domain',
      },
      {
        id: 'cross-border',
        icon: 'target',
        title: 'Cross-Border Recognition',
        description:
          'Credentials recognised across multiple jurisdictions, academia, and professional sectors',
      },
      {
        id: 'knowledge-contribution',
        icon: 'bolt',
        title: 'Knowledge Contribution',
        description:
          'Make an original and significant contribution to knowledge in your discipline',
      },
    ],
  },
  accreditation: {
    ...KENNEDY_DBA_DATA.accreditation,
    partners: KENNEDY_DBA_DATA.accreditation.partners.map((partner) => {
      if (partner.id === 'eims') {
        return {
          ...partner,
          description:
            'Joint research initiatives and academic collaboration in healthcare and life sciences',
        };
      }
      if (partner.id === 'eci') {
        return {
          ...partner,
          description:
            'Collaborative programmes in innovation research and technology-driven scholarship',
        };
      }
      if (partner.id === 'uop') {
        return {
          ...partner,
          description:
            'Dual degree pathways and research credit agreements for PhD candidates',
        };
      }
      if (partner.id === 'taongi') {
        return {
          ...partner,
          description:
            'Credit recognition and student transfer pathways for research continuation',
        };
      }
      if (partner.id === 'kbs') {
        return {
          ...partner,
          description:
            'Research collaboration in sports science, management, and applied social sciences',
        };
      }
      return partner;
    }),
  },
  specialisations: {
    eyebrow: 'AREAS OF FOCUS',
    title: 'PhD Research Specialisations',
    subtitle:
      'Choose a research area aligned with your intellectual interests and scholarly ambitions',
    items: [
      'Business & Management',
      'Social Sciences',
      'Interdisciplinary Studies',
      'Educational Leadership',
      'Health Management',
      'Policy & Governance',
      'International Relations',
      'Sustainability & Development',
    ],
  },
  journey: {
    eyebrow: 'YOUR DOCTORAL JOURNEY',
    title: 'From Application to Degree',
    subtitle: 'A clear, structured pathway from your first enquiry to doctoral award',
    phase1Label: 'Phase 1 — Admissions',
    phase1Steps: [
      {
        step: 1,
        title: 'Eligibility Review',
        description:
          'Assessment of academic background and research potential (Weeks 1–2)',
      },
      {
        step: 2,
        title: 'Research Proposal & Interview',
        description:
          'Submit research proposal, meet with a potential supervisor to align research interests (Weeks 3–10)',
      },
      {
        step: 3,
        title: 'Enrolment & Onboarding',
        description:
          'Document verification, admission offer, supervisor matching, and programme access (Weeks 11–12)',
      },
    ],
    phase2Label: 'Phase 2 — Academic Timeline',
    phase2Steps: [
      {
        duration: 'MONTHS 3–8',
        title: 'Literature Review & Methodology',
        description:
          'Comprehensive literature review and research design development under supervisor guidance',
      },
      {
        duration: 'MONTHS 9–36',
        title: 'Data Collection & Analysis',
        description:
          'Original research, data collection, scholarly analysis, and thesis writing',
      },
      {
        duration: 'MONTHS 37–48',
        title: 'Thesis Submission & Viva',
        description:
          'Final thesis examination, viva voce defence, revisions, and degree conferment',
      },
    ],
  },
  experience: {
    eyebrow: 'HOW YOU WILL LEARN',
    title: 'The Learning Experience',
    subtitle: 'Comprehensive support throughout your doctoral research journey',
    cards: [
      {
        id: 'online-portal',
        title: 'Online Research Portal',
        description:
          'Comprehensive digital research resources, academic databases, and library tools available 24/7',
      },
      {
        id: 'expert-supervision',
        title: 'Expert Supervision',
        description:
          'Regular one-on-one sessions with a subject-expert supervisor guiding your research direction',
      },
      {
        id: 'research-skills',
        title: 'Research Skills Development',
        description:
          'Methodology workshops, academic writing support, and research design training throughout your programme',
      },
      {
        id: 'faculty-engagement',
        title: 'Faculty Engagement',
        description:
          'Direct interaction with leading scholars through seminars, colloquia, and academic consultation',
      },
      {
        id: 'library-access',
        title: 'Library & Journal Access',
        description:
          'Unlimited access to peer-reviewed journals, academic databases, and scholarly publications',
      },
      {
        id: 'research-community',
        title: 'International Research Community',
        description:
          'Engage with fellow PhD candidates and researchers across 18+ countries worldwide',
      },
    ],
  },
  profiles: {
    eyebrow: 'PROFESSIONAL PROFILES',
    title: 'Who Is This Programme Designed For?',
    subtitle:
      'The PhD is ideal for those committed to original scholarly inquiry and academic impact',
    tabs: [
      {
        id: 'researchers-academics',
        label: 'Researchers & academics',
        cards: [
          {
            id: 'research-scholars',
            icon: 'cap',
            title: 'Research Scholars',
            description:
              'Individuals committed to advancing knowledge through rigorous independent research',
          },
          {
            id: 'academic-faculty',
            icon: 'cap',
            title: 'Academic Faculty',
            description:
              'Lecturers and educators advancing credentials for professorial roles and tenure',
          },
        ],
      },
      {
        id: 'senior-professionals',
        label: 'Senior professionals',
        cards: [
          {
            id: 'exec-researchers',
            icon: 'user',
            title: 'Senior Practitioners',
            description:
              'Experienced industry leaders translating domain expertise into original scholarly contribution',
          },
          {
            id: 'rd-leads',
            icon: 'cpu',
            title: 'R&D & Innovation Directors',
            description:
              'Technical and strategic leads formalising applied innovation research at doctoral standard',
          },
        ],
      },
      {
        id: 'policy-global',
        label: 'Policy & global',
        cards: [
          {
            id: 'policy-analysts',
            icon: 'shield',
            title: 'Policy Advisors & Think-Tank Fellows',
            description:
              'Scholars shaping public policy, international governance, and multilateral frameworks',
          },
          {
            id: 'ngo-leaders',
            icon: 'users',
            title: 'Development & Institutional Leaders',
            description:
              'Global directors leading empirical sustainability, health, and education initiatives',
          },
        ],
      },
    ],
  },
  outcomes: {
    eyebrow: 'YOUR FUTURE',
    title: 'Recognition & Graduate Outcomes',
    subtitle: 'What Kennedy University PhD graduates achieve',
    cards: [
      {
        id: 'academic-careers',
        title: 'Academic Careers',
        description: 'Faculty and research positions at universities worldwide',
      },
      {
        id: 'research-leadership',
        title: 'Research Leadership',
        description: 'Principal investigator and research director roles',
      },
      {
        id: 'publishing-impact',
        title: 'Publishing Impact',
        description: 'Peer-reviewed publications and conference presentations',
      },
      {
        id: 'global-influence',
        title: 'Global Influence',
        description: 'Policy advisory and international consultancy roles',
      },
    ],
  },
  alumni: {
    eyebrow: 'ALUMNI VOICES',
    title: 'Student Success Stories',
    subtitle: 'Real stories from Kennedy University PhD graduates',
    cards: [
      {
        id: 'amara-diallo',
        name: 'Dr. Amara Diallo',
        initials: 'AD',
        role: 'Associate Professor, University of Geneva',
        photo:
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80',
        quote:
          'The PhD programme at Kennedy provided me with the rigorous foundation I needed to transition from industry into academia. The supervision was exceptional.',
      },
      {
        id: 'benjamin-osei',
        name: 'Dr. Benjamin Osei',
        initials: 'BO',
        role: 'Head of Research, African Development Institute',
        photo:
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80',
        quote:
          'My research on sustainable finance gained international recognition largely because of the scholarly standards Kennedy instilled throughout the programme.',
      },
      {
        id: 'natalia-kovacs',
        name: 'Dr. Natalia Kovacs',
        initials: 'NK',
        role: 'Policy Advisor, European Commission',
        photo:
          'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80',
        quote:
          'The interdisciplinary approach and international network made my PhD truly unique. I now advise EU policy based directly on my dissertation findings.',
      },
      {
        id: 'marcus-thompson',
        name: 'Dr. Marcus Thompson',
        initials: 'MT',
        role: 'Senior Research Fellow, Global Strategy Institute',
        photo:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=240&q=80',
        quote:
          "Kennedy's flexible online model allowed me to complete my PhD while consulting full-time. The quality of supervision never felt compromised by distance.",
      },
      {
        id: 'fatima-al-rashid',
        name: 'Dr. Fatima Al-Rashid',
        initials: 'FA',
        role: 'Dean of Business, Gulf Business University',
        photo:
          'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=240&q=80',
        quote:
          'The doctoral credential from Kennedy opened pathways I could not have imagined. I progressed from lecturer to Dean within three years of graduating.',
      },
      {
        id: 'lin-wei',
        name: 'Dr. Lin Wei',
        initials: 'LW',
        role: 'Chief Science Officer, Asia Innovation Fund',
        photo:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80',
        quote:
          'The research skills and global perspective I gained through the programme became the foundation of my entire career in innovation policy.',
      },
    ],
  },
  credentials: {
    eyebrow: 'CREDENTIALS',
    title: 'Your Doctoral Achievement',
    subtitle:
      'Official PhD credentials recognised globally for academic and professional advancement.',
    certificate: {
      certNo: 'Certificate no : 0052025004012008',
      date: 'March 1, 2025',
      university: 'Kennedy University',
      certificateImage: '/certificates/kennedy-phd.webp',
      certificateAlt: 'Kennedy University Doctor of Philosophy sample certificate',
      location: 'City of Paris in France',
      recipient: 'Mr. Baki Boke Topac',
      degree: 'Doctor of Philosophy',
      conferralLine: 'with all the rights, honors and privileges thereunto pertaining.',
      dateLine: 'Given at the University this first day of March, 2025',
      leftSignatory: 'PRESIDENT OF THE UNIVERSITY',
      rightSignatory: 'CHIEF ACADEMIC OFFICER',
      sealText: 'KENNEDY UNIVERSITY GLOBAL',
      caption: 'Official Kennedy University PhD Certificate',
    },
    items: [
      'Doctor of Philosophy Degree',
      'Academic Transcript',
      'Thesis Completion Record',
      'Research Supervision Record',
      'Alumni Membership',
      'Graduation Eligibility',
    ],
  },
  faqs: [
    {
      id: 'phd-degree-awarded',
      question: 'What degree will I receive upon completion?',
      answer:
        'Upon successful completion of all requirements including thesis submission and viva voce examination, you will be awarded the Doctor of Philosophy (PhD) by Kennedy University.',
    },
    {
      id: 'phd-recognition',
      question: 'Is the PhD recognised internationally?',
      answer:
        'Yes. Kennedy University holds QAHE accreditation and is registered with multiple government bodies including the French Ministry of Education, giving its credentials wide international recognition.',
    },
    {
      id: 'phd-while-working',
      question: 'Can I complete the PhD while working?',
      answer:
        'Yes. The programme is delivered entirely online in a flexible format specifically designed to accommodate research candidates who maintain professional or academic roles.',
    },
    {
      id: 'phd-duration',
      question: 'How long does the PhD take?',
      answer:
        'The programme typically takes 36 to 48 months, depending on your research complexity, supervisor assessment, and thesis submission timeline.',
    },
    {
      id: 'phd-entry',
      question: 'What are the entry requirements?',
      answer:
        "Applicants should hold a Master's degree or equivalent, and demonstrate strong academic potential and a well-defined research focus. Applications are reviewed holistically.",
    },
    {
      id: 'phd-support',
      question: 'What support will I receive throughout the programme?',
      answer:
        'You will be assigned a specialist supervisor, have access to research skills workshops, library resources, academic writing support, and a global peer research community.',
    },
  ],
};
