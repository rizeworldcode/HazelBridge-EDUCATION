import galleryCommunity from '../assets/dcs-career-team.jpg';
import galleryNetwork from '../assets/dcs-research-collab.jpg';
import galleryCampus from '../assets/kennedy-phd-campus.jpg';
import galleryCert from '../assets/kennedy-phd-banner.jpg';

const LONDON_HERO_PHOTO =
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=80';
const CEREMONY_PHOTO =
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80';

export const LSBS_HONORARY_DATA = {
  theme: 'gold',
  universityName: 'London School of Business & Science',
  universityShort: 'LSBS',
  universityAccent: '#1e3a8a',
  locationBadge: 'United Kingdom',
  programmeBadge: 'ASIC Accredited',
  eyebrow: 'HONORARY DOCTORATE PROGRAMME',
  title: 'Recognising a Lifetime of Professional Achievement',
  subtitle:
    'An honorary doctorate celebrates individuals who have made a meaningful contribution through leadership, business, education, innovation, or social work. HazelBridge helps interested candidates understand the nomination requirements and assessment process.',
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Download Brochure',
  thirdLabel: 'Speak With Advisor',
  bannerImage: CEREMONY_PHOTO,
  bannerAlt:
    'Professionals celebrating an academic achievement at a formal award ceremony',
  meta: [
    { label: 'Country', value: 'United Kingdom' },
    { label: 'City', value: 'London' },
    { label: 'Award', value: 'Doctor Honoris Causa' },
    { label: 'Duration', value: '6–8 Weeks' },
    { label: 'Admission Type', value: 'Nomination Based' },
  ],
  institution: {
    theme: 'gold',
    eyebrow: 'ABOUT THE INSTITUTION',
    title: 'A London-Based Institution With an Academic Vision',
    subtitle:
      'London School of Business & Science is associated with an academic environment that values knowledge, professional development, and achievement. Through HazelBridge, candidates can learn about the honorary doctorate opportunity, understand the requirements, and receive assistance with their nomination documents.',
    campusImage: galleryCampus,
    campusAlt:
      'Official institution building and professional academic environment',
    factsTitle: 'Institutional Highlights',
    facts: [
      {
        id: 'lsbs-accreditation',
        icon: 'shield',
        title: 'Accreditation',
        description: 'ASIC Accredited',
      },
      {
        id: 'lsbs-country',
        icon: 'check',
        title: 'Country',
        description: 'United Kingdom',
      },
      {
        id: 'lsbs-established',
        icon: 'ribbon',
        title: 'Established',
        description: '1988',
      },
      {
        id: 'lsbs-location',
        icon: 'globe',
        title: 'Location',
        description: 'London',
      },
    ],
  },
  distinction: {
    eyebrow: 'ABOUT THE HONOUR',
    title: 'Important Elements of an Honorary Doctorate',
    subtitle:
      "This award recognises individuals whose work has made a difference in their profession or community. Each nomination is considered through an institutional process based on the candidate's background and achievements.",
    cards: [
      {
        id: 'nomination-selection',
        icon: 'ribbon',
        title: 'Nomination-Based Selection',
        description:
          'Candidates are considered through a nomination process that takes their experience, achievements, and contributions into account.',
      },
      {
        id: 'academic-association',
        icon: 'globe',
        title: 'Academic Association',
        description:
          'The award is connected with London School of Business & Science and its institutional background in the United Kingdom.',
      },
      {
        id: 'recognition-experience',
        icon: 'cap',
        title: 'Recognition of Experience',
        description:
          'The distinction highlights years of professional work, leadership, and meaningful contributions to a chosen field.',
      },
      {
        id: 'record-achievement',
        icon: 'chart',
        title: 'A Record of Achievement',
        description:
          "Successful recognition provides a formal way to acknowledge an individual's professional journey and accomplishments.",
      },
    ],
  },
  eligibilityPillars: {
    eyebrow: 'NOMINATION REQUIREMENTS',
    title: 'What Makes a Candidate Suitable for Consideration?',
    subtitle:
      'The honorary doctorate is intended for individuals with a strong professional background and notable achievements. Their experience and contributions should be supported by relevant information and records.',
    cards: [
      {
        id: 'years-experience',
        accent: 'purple',
        icon: 'trend',
        stat: '15–20+',
        label: 'Years of Experience',
        description:
          'A long professional journey with leadership responsibilities, valuable work, and achievements developed over time.',
      },
      {
        id: 'professional-innovation',
        accent: 'blue',
        icon: 'bolt',
        stat: 'Proven',
        label: 'Professional Innovation',
        description:
          'Examples of new ideas, business growth, industry improvements, or important developments in a particular field.',
      },
      {
        id: 'social-contribution',
        accent: 'green',
        icon: 'users',
        stat: 'Positive',
        label: 'Social Contribution',
        description:
          'Work that supports communities through education, charity, public service, or other meaningful activities.',
      },
      {
        id: 'professional-background',
        accent: 'gold',
        icon: 'shield',
        stat: 'Verified',
        label: 'Professional Background',
        description:
          'Relevant records such as awards, publications, business achievements, media features, or professional documents.',
      },
    ],
  },
  nominationProcess: {
    eyebrow: 'THE NOMINATION JOURNEY',
    title: 'How the Honorary Doctorate Application Moves Forward',
    subtitle:
      "HazelBridge guides candidates through the preparation and submission stages. The nomination process involves four steps, followed by the institution's review and final decision.",
    steps: [
      {
        num: '01',
        tone: 'gold',
        meta: '1–2 Weeks',
        title: 'Initial Profile Assessment',
        description:
          'Your professional background, career history, and major achievements are reviewed. HazelBridge helps identify the documents needed for the nomination.',
      },
      {
        num: '02',
        tone: 'blue',
        meta: 'Week 3',
        title: 'Document Preparation & Submission',
        description:
          'Your profile and supporting records are organised and prepared for submission through the relevant institutional process.',
      },
      {
        num: '03',
        tone: 'cyan',
        meta: '2–4 Weeks',
        title: 'Institutional Review',
        description:
          "The submitted nomination is reviewed against the applicable requirements. The institution considers the candidate's experience and supporting evidence.",
      },
      {
        num: '04',
        tone: 'gold',
        meta: 'Week 6–8',
        title: 'Final Outcome & Award',
        description:
          'Candidates are informed of the institutional decision. Successful nominees receive further information about the award and official documentation.',
      },
    ],
  },
  idealCandidates: {
    eyebrow: 'WHO MAY BE CONSIDERED',
    title: 'Recognising Achievements Across Different Professions',
    subtitle:
      'People from different professional backgrounds can have a lasting influence on their industries and communities. The nomination process considers individuals with notable experience and meaningful contributions.',
    cards: [
      {
        id: 'business-founders',
        icon: 'bolt',
        title: 'Business Founders & Entrepreneurs',
        description:
          'People who have built successful organisations, created employment, and contributed to business development.',
      },
      {
        id: 'corporate-leaders',
        icon: 'ribbon',
        title: 'Corporate Leaders & Directors',
        description:
          'Senior professionals who have managed teams, guided organisations, and made important business decisions.',
      },
      {
        id: 'authors-educators',
        icon: 'book',
        title: 'Authors & Educators',
        description:
          'Individuals whose books, teaching, research, or ideas have supported learning and professional development.',
      },
      {
        id: 'philanthropists-social',
        icon: 'users',
        title: 'Philanthropists & Social Workers',
        description:
          'People who have supported communities through charitable work and long-term social initiatives.',
      },
      {
        id: 'industry-experts',
        icon: 'chart',
        title: 'Industry Experts',
        description:
          'Professionals who have introduced valuable ideas, improved working practices, or supported growth in their industries.',
      },
      {
        id: 'international-pros',
        icon: 'globe',
        title: 'International Professionals',
        description:
          'Individuals whose work has created positive results across different regions, industries, and communities.',
      },
    ],
  },
  globalPositioning: {
    eyebrow: 'BEYOND PROFESSIONAL BOUNDARIES',
    title: 'Bring Your Professional Achievements to an International Platform',
    paragraphs: [
      "Years of experience and dedication can create an impact beyond a person's workplace or home country. An honorary doctorate is a form of academic recognition that acknowledges notable contributions and professional accomplishments.",
      'Through HazelBridge, candidates can learn about the nomination requirements and prepare their profiles for institutional consideration.',
      'Whether your background is in business, education, research, or community service, your professional experience can be presented as part of your nomination.',
    ],
    image: galleryNetwork,
    imageAlt: 'International business leaders attending a formal academic event',
  },
  benefitsOfRecognition: {
    eyebrow: 'WHY THIS RECOGNITION MATTERS',
    title: 'A Meaningful Addition to Your Professional Journey',
    subtitle:
      'An honorary doctorate recognises achievements developed through years of dedication and work. It provides a formal acknowledgement of contributions that have made a positive difference.',
    cards: [
      {
        id: 'acknowledgement-work',
        title: 'Acknowledgement of Your Work',
        description:
          'Recognise the effort, experience, and contributions that have shaped your professional career.',
      },
      {
        id: 'academic-recognition',
        title: 'Academic Recognition',
        description:
          'Receive an honorary distinction from the awarding institution following successful consideration.',
      },
      {
        id: 'professional-profile',
        title: 'Professional Profile',
        description:
          'Include your honorary recognition in your professional biography with a clear description of the award.',
      },
      {
        id: 'lasting-achievement',
        title: 'A Lasting Achievement',
        description:
          'Create a formal record of an important milestone in your professional life.',
      },
    ],
  },
  whyHazelBridge: {
    eyebrow: 'THE HAZELBRIDGE APPROACH',
    title: 'Support That Makes the Nomination Process Clearer',
    subtitle:
      'Understanding an honorary doctorate nomination can involve several steps. HazelBridge helps candidates learn about the process, organise their professional information, and understand the documents required for submission.',
    cards: [
      {
        id: 'personal-profile-guidance',
        title: 'Personal Profile Guidance',
        description:
          'Get help understanding how to present your career background, experience, and major achievements.',
      },
      {
        id: 'document-assistance',
        title: 'Document Assistance',
        description:
          'Receive guidance on preparing the supporting information required during the nomination process.',
      },
      {
        id: 'application-support',
        title: 'Application Support',
        description:
          'Understand the different stages of nomination, submission, and institutional assessment.',
      },
    ],
  },
  institutionalCredentials: {
    eyebrow: 'INSTITUTIONAL BACKGROUND',
    title: "Explore the Institution's Academic Credentials",
    subtitle:
      'Learn more about London School of Business & Science, its institutional background, and the relevant quality assurance information before proceeding with a nomination.',
    cards: [
      {
        id: 'cred-asic',
        icon: 'check',
        title: 'ASIC Accredited',
        kicker:
          'Accreditation Service for International Schools, Colleges and Universities',
        description:
          "Explore the institution's accreditation information and the quality assurance framework associated with ASIC.",
      },
      {
        id: 'cred-uk',
        icon: 'globe',
        title: 'United Kingdom',
        kicker: 'Institutional Location',
        description:
          "Learn about the institution's UK presence and its relevant registration and organisational details.",
      },
      {
        id: 'cred-intl',
        icon: 'ribbon',
        title: 'International Academic Context',
        kicker: 'Understanding Academic Recognition',
        description:
          'Understand how honorary awards differ from academic qualifications earned through formal study and research.',
      },
      {
        id: 'cred-history',
        icon: 'book',
        title: 'Institutional History',
        kicker: 'Background & Development',
        description:
          "Discover the institution's history, academic background, and development over the years.",
      },
    ],
  },
  gallery: {
    eyebrow: 'A LOOK AT THE EXPERIENCE',
    title: 'Explore Different Moments of Academic Recognition',
    subtitle:
      'Explore the professional environment, award presentation, and important milestones associated with honorary academic recognition.',
    cards: [
      {
        id: 'formal-award-presentation',
        image: CEREMONY_PHOTO,
        title: 'Formal Award Presentation',
        subtitle: 'An academic occasion celebrating professional achievements.',
      },
      {
        id: 'official-award-docs',
        image: galleryCert,
        title: 'Official Award Documents',
        subtitle:
          'A closer look at the documents provided after successful conferment.',
      },
      {
        id: 'professional-connections',
        image: galleryCommunity,
        title: 'Professional Connections',
        subtitle:
          'An opportunity to connect with experienced people from different fields.',
      },
      {
        id: 'academic-environment',
        image: galleryCampus,
        title: 'Academic Environment',
        subtitle:
          'Discover the setting associated with business and professional education.',
      },
      {
        id: 'london-city',
        image: LONDON_HERO_PHOTO,
        title: 'London City',
        subtitle: "Explore the city connected with the institution's location.",
      },
      {
        id: 'career-milestones',
        image: galleryNetwork,
        title: 'Career Milestones',
        subtitle: 'Celebrating dedication, experience, and professional growth.',
      },
    ],
  },
  faqsMeta: {
    eyebrow: 'HELP & INFORMATION',
    title: 'Frequently Asked Questions About Honorary Doctorates',
    subtitle:
      'Find useful information about the award, eligibility, nomination steps, and the recognition process.',
  },
  faqs: [
    {
      id: 'lsbs-faq-same-phd-dba',
      question: 'Is an honorary doctorate the same as a PhD or DBA?',
      answer:
        'No. An honorary doctorate and an earned doctorate are different. A PhD or DBA requires formal academic study, research, and assessment. An honorary doctorate recognises notable achievements and contributions outside the usual academic qualification process.',
    },
    {
      id: 'lsbs-faq-dr-title',
      question: 'Can I use the Dr. title after receiving an honorary doctorate?',
      answer:
        "The use of an honorary doctoral title depends on the awarding institution's rules and applicable requirements. Recipients should clearly identify the qualification as honorary and should not present it as an earned PhD or DBA.",
    },
    {
      id: 'lsbs-faq-steps',
      question: 'What are the main steps in the nomination process?',
      answer:
        'The process generally includes an initial profile review, preparation of supporting documents, nomination submission, and institutional assessment. The final decision rests with the awarding institution.',
    },
    {
      id: 'lsbs-faq-duration',
      question: 'How long does the nomination process take?',
      answer:
        "The estimated timeline is around 6–8 weeks. The actual duration may change depending on document preparation and the institution's review process.",
    },
    {
      id: 'lsbs-faq-who-apply',
      question: 'Who can apply for honorary doctorate consideration?',
      answer:
        "Experienced business owners, senior professionals, educators, authors, researchers, and social contributors may be considered if their background meets the institution's requirements.",
    },
    {
      id: 'lsbs-faq-docs',
      question: 'Which documents are needed for nomination?',
      answer:
        'Candidates may be asked to provide their professional profile, career details, achievements, supporting records, and other relevant documents.',
    },
    {
      id: 'lsbs-faq-professorship',
      question:
        'How is an honorary doctorate different from an honorary professorship?',
      answer:
        "An honorary doctorate recognises significant contributions through an honorary doctoral award. An honorary professorship recognises an individual's expertise or association with an academic institution. Both have different purposes and forms of recognition.",
    },
  ],
  closingCta: {
    eyebrow: 'YOUR NEXT MILESTONE',
    title: 'Your Achievements Deserve to Be Recognised',
    subtitle:
      'Have you made a valuable contribution through your career, leadership, or community work? Connect with HazelBridge to understand the nomination requirements and learn whether your profile may be suitable for consideration by London School of Business & Science.',
    primaryLabel: 'Start Your Assessment',
    primaryTarget: { page: 'contact', hash: '#consultation-form' },
    secondaryLabel: 'Book a Consultation',
    secondaryTarget: { page: 'contact', hash: '#consultation-form' },
    thirdLabel: 'Download Brochure',
    thirdTarget: { page: 'contact', hash: '#consultation-form' },
  },
};
