import galleryHeritage from '../assets/kennedy-phd-campus.jpg';
import galleryCommunity from '../assets/dcs-research-collab.jpg';
import galleryRecipients from '../assets/dcs-career-team.jpg';
import galleryNetwork from '../assets/sabal-edd-about.jpg';
import galleryDocs from '../assets/kennedy-phd-banner.jpg';

const GRADUATES_PHOTO =
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80';

export const KENNEDY_HONORARY_DATA = {
  theme: 'gold',
  universityName: 'KENNEDY UNIVERSITY',
  universityShort: 'KU',
  universityAccent: '#166534',
  programmeBadge: 'Honorary Doctorate',
  eyebrow: 'KENNEDY UNIVERSITY · USA / FRANCE / MULTIPLE REGIONS',
  title: 'Honorary Doctorate for Distinguished Professionals',
  subtitle:
    'Recognising individuals who have made a lasting difference through professional success, leadership, and valuable contributions. Explore the honorary recognition pathway at Kennedy University with guidance from HazelBridge.',
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Get Programme Details',
  thirdLabel: 'Talk to an Advisor',
  bannerImage: GRADUATES_PHOTO,
  bannerAlt: 'Academic celebration and distinguished professionals',
  meta: [
    { label: 'Award Type', value: 'Honorary Doctorate' },
    { label: 'Institutional Regions', value: 'USA / France' },
    { label: 'Study Format', value: 'Global / Remote' },
    { label: 'Recognition Period', value: '3–6 Months' },
    { label: 'Selection Method', value: 'Nomination Based' },
  ],
  institution: {
    theme: 'gold',
    eyebrow: 'ABOUT KENNEDY UNIVERSITY',
    title: 'An Institution With an International Outlook',
    subtitle:
      'Kennedy University provides an international academic environment through its educational activities and global connections. Its institutional background brings together different academic and professional communities. HazelBridge helps interested candidates understand the available information about the institution and its recognition opportunities.',
    campusImage: galleryHeritage,
    campusAlt: 'Kennedy University international academic building and campus',
    factsTitle: 'Institutional Information',
    facts: [
      {
        id: 'qahe',
        icon: 'shield',
        title: 'Quality Assurance',
        description:
          'The university reports an association with QAHE, an organisation focused on international education quality assurance.',
      },
      {
        id: 'french-reg',
        icon: 'check',
        title: 'French Registration',
        description:
          'Institutional registration information is available under the French distance education framework.',
      },
      {
        id: 'intl-listing',
        icon: 'ribbon',
        title: 'International Listing',
        description:
          'Kennedy University reports a listing in the United Nations Department of Economic and Social Affairs database.',
      },
      {
        id: 'intl-alumni',
        icon: 'users',
        title: 'International Alumni',
        description:
          'The institution reports a graduate community spanning more than 18 countries.',
      },
    ],
  },
  eligibility: {
    eyebrow: 'CANDIDATE REQUIREMENTS',
    title: 'Who Can Be Considered for an Honorary Doctorate?',
    subtitle:
      "This recognition is intended for individuals with an established professional background and meaningful achievements. Kennedy University considers different aspects of a candidate's career, contributions, and public record during the review process.",
    cards: [
      {
        id: 'long-term-success',
        icon: 'chart',
        title: 'Long-Term Professional Success',
        description:
          'A strong career history with significant achievements and years of dedicated work.',
      },
      {
        id: 'contribution-borders',
        icon: 'globe',
        title: 'Contribution Beyond Borders',
        description:
          'Work that has created positive value for people, organisations, or communities internationally.',
      },
      {
        id: 'new-ideas',
        icon: 'bolt',
        title: 'New Ideas and Achievements',
        description:
          'Evidence of original thinking, business development, research, or improvements within a professional field.',
      },
      {
        id: 'community-involvement',
        icon: 'users',
        title: 'Community Involvement',
        description:
          'Active participation in social development, charitable activities, or public welfare initiatives.',
      },
      {
        id: 'professional-visibility',
        icon: 'book',
        title: 'Professional Visibility',
        description:
          'Recognition through publications, industry events, interviews, or other professional platforms.',
      },
      {
        id: 'supporting-evidence',
        icon: 'check',
        title: 'Supporting Evidence',
        description:
          "Documents and references that help establish the candidate's professional accomplishments.",
      },
    ],
  },
  process: {
    eyebrow: 'FROM APPLICATION TO RECOGNITION',
    title: 'How the Honorary Doctorate Process Works',
    subtitle:
      'Every application follows a series of review stages, from the first profile submission to the final institutional decision. HazelBridge can assist candidates with understanding the process and preparing their supporting information.',
    steps: [
      {
        num: '01',
        tone: 'gold',
        title: 'Initial Profile Review',
        description:
          'Share your background, professional experience, and major accomplishments for an initial assessment.',
      },
      {
        num: '02',
        tone: 'blue',
        title: 'Document Preparation',
        description:
          'Organise your CV, professional highlights, awards, and other relevant supporting materials.',
      },
      {
        num: '03',
        tone: 'cyan',
        title: 'Nomination Submission',
        description:
          'The completed nomination documents are forwarded to Kennedy University for consideration.',
      },
      {
        num: '04',
        tone: 'gold',
        title: 'Institutional Evaluation',
        description:
          'The relevant academic authorities examine the submitted profile and available evidence.',
      },
      {
        num: '05',
        tone: 'blue',
        title: 'Official Decision',
        description:
          'The candidate receives information about the outcome and any applicable award conditions.',
      },
      {
        num: '06',
        tone: 'cyan',
        title: 'Formal Recognition',
        description:
          'Following approval, the honorary distinction is formally conferred with the relevant award documents.',
      },
    ],
  },
  awardPackage: {
    eyebrow: 'AWARD INFORMATION',
    title: 'Documents and Recognition Included',
    subtitle:
      'An honorary distinction is accompanied by formal documentation that records the achievement being recognised. The following items describe the award materials associated with Kennedy University, subject to institutional approval and applicable award terms.',
    cards: [
      {
        id: 'hon-award-cert',
        icon: 'ribbon',
        title: 'Honorary Award Certificate',
        description:
          'A formal certificate issued by Kennedy University following the successful award process.',
      },
      {
        id: 'achievement-statement',
        icon: 'file',
        title: 'Achievement Statement',
        description:
          'A written record describing the professional contributions for which the individual is being recognised.',
      },
      {
        id: 'institutional-docs',
        icon: 'check',
        title: 'Institutional Documentation',
        description:
          "Relevant details maintained within the university's official award records.",
      },
      {
        id: 'ceremony-invitation',
        icon: 'cap',
        title: 'Ceremony Invitation',
        description:
          'Information about available virtual or physical recognition events, where offered.',
      },
      {
        id: 'digital-materials',
        icon: 'globe',
        title: 'Digital Recognition Materials',
        description:
          'Digital award-related materials suitable for professional profiles and personal records.',
      },
      {
        id: 'award-verification',
        icon: 'shield',
        title: 'Award Verification',
        description:
          'Supporting documentation that can help confirm the issued distinction.',
      },
    ],
  },
  recognitionFields: {
    eyebrow: 'AREAS OF DISTINCTION',
    title: 'Professional Fields Considered for Recognition',
    subtitle:
      'Exceptional contributions can come from many different industries and professional backgrounds. Kennedy University considers nominations across a range of fields where individuals have demonstrated valuable work and leadership.',
    items: [
      'Business and Management',
      'Social Development',
      'Education and Research',
      'Technology and Innovation',
      'Public Administration',
      'Business Entrepreneurship',
      'International Affairs',
      'Humanitarian Activities',
    ],
  },
  partnerships: {
    eyebrow: 'INTERNATIONAL PRESENCE',
    title: 'An Overview of International Institutional Connections',
    subtitle:
      "Kennedy University's institutional information includes different registrations, memberships, and international listings. These details represent separate forms of institutional presence and should be reviewed according to their individual scope. HazelBridge can help candidates understand the available information before proceeding.",
    cards: [
      {
        id: 'north-america',
        icon: 'globe',
        title: 'North America',
        description:
          'Reported institutional information includes Florida state registration and an academic listing in Wyoming, USA.',
      },
      {
        id: 'european-connections',
        icon: 'globe',
        title: 'European Connections',
        description:
          'The institution reports French distance education registration and membership connections within European academic networks.',
      },
      {
        id: 'africa-intl-networks',
        icon: 'globe',
        title: 'Africa and International Networks',
        description:
          'Reported connections include regional recognition information in Africa and international quality assurance affiliations.',
      },
    ],
  },
  gallery: {
    eyebrow: 'INSTITUTIONAL HIGHLIGHTS',
    title: 'A Closer Look at the Kennedy University Community',
    subtitle:
      "Explore different aspects of the university's international environment, professional community, and academic recognition activities.",
    cards: [
      {
        id: 'award-events',
        image: GRADUATES_PHOTO,
        title: 'Award Events',
        subtitle: 'Formal occasions celebrating professional accomplishments.',
      },
      {
        id: 'intl-community',
        image: galleryCommunity,
        title: 'International Community',
        subtitle: 'A diverse network of people from different countries.',
      },
      {
        id: 'professional-achievers',
        image: galleryRecipients,
        title: 'Professional Achievers',
        subtitle: 'Individuals recognised for their work and contributions.',
      },
      {
        id: 'academic-background',
        image: galleryHeritage,
        title: 'Academic Background',
        subtitle: "An overview of the institution's educational environment.",
      },
      {
        id: 'global-connections',
        image: galleryNetwork,
        title: 'Global Connections',
        subtitle: 'International relationships and institutional associations.',
      },
      {
        id: 'official-documents',
        image: galleryDocs,
        title: 'Official Documents',
        subtitle: 'Examples of formal academic and recognition materials.',
      },
    ],
  },
  credentials: {
    eyebrow: 'OFFICIAL AWARD DOCUMENT',
    title: 'Understanding the Honorary Doctorate Certificate',
    subtitle:
      "The certificate represents the formal distinction awarded to an approved candidate. It records the honorary recognition granted by Kennedy University and serves as supporting documentation of the individual's achievement.",
    certificate: {
      certNo: 'Certificate no : KUH20220143198',
      date: 'June 20, 2024',
      programName: 'Honorary Doctorate Recognition',
      university: 'Kennedy University',
      certificateImage: '/certificates/kennedy-honorary.png',
      certificateAlt:
        'Kennedy University Honorary Doctorate Recognition sample certificate',
      location: 'of Baptist',
      recipient: 'Dr. Johnson Doe',
      degreeLabel: 'the Honorary Degree of',
      degree: 'Doctor of Philosophy',
      conferralLine:
        'with all the rights, honors and privileges thereunto pertaining.',
      dateLine: 'Given at the University this twentieth day of June, 2024',
      leftSignatory: 'PRESIDENT OF THE UNIVERSITY',
      rightSignatory: 'CHIEF ACADEMIC OFFICER',
      sealText: 'KENNEDY UNIVERSITY GLOBAL',
      caption: 'Kennedy University Honorary Doctorate – Certificate Preview',
    },
  },
  faqsMeta: {
    eyebrow: 'HELPFUL INFORMATION',
    title: 'Questions About the Honorary Doctorate',
    subtitle:
      'Find answers to common questions about eligibility, nomination, documentation, and the recognition process at Kennedy University.',
  },
  faqs: [
    {
      id: 'hon-distinction-type',
      question: 'What type of honorary distinction does Kennedy University offer?',
      answer:
        'Kennedy University offers an Honorary Doctorate, also known as Doctor Honoris Causa. It is intended to recognise individuals for notable professional work, leadership, and contributions to society or their respective fields.',
    },
    {
      id: 'hon-standing',
      question:
        'What is the international standing of the honorary doctorate?',
      answer:
        'The institution reports several international registrations, memberships, and quality assurance affiliations. These have different purposes and should not automatically be treated as equivalent to government recognition or degree accreditation. Candidates should review the relevant details before applying.',
    },
    {
      id: 'hon-dr-title',
      question: 'Can an honorary doctorate holder use the Dr. title?',
      answer:
        'The use of an honorary doctorate title depends on institutional guidelines and the rules applicable in the country where it is used. An honorary distinction should not be presented as an earned academic research doctorate or professional qualification.',
    },
    {
      id: 'hon-duration',
      question: 'How long does the recognition process take?',
      answer:
        "The estimated process may take around 3–6 months. The actual duration depends on the completeness of the submitted documents and the university's review schedule.",
    },
    {
      id: 'hon-nomination-docs',
      question: 'Which documents are needed for nomination?',
      answer:
        'Candidates may need to provide a professional CV, personal biography, achievement details, recommendation letters, publication information, and supporting evidence of their work.',
    },
    {
      id: 'hon-campus-attendance',
      question: 'Does Kennedy University require campus attendance?',
      answer:
        'The honorary recognition process is described as globally accessible through remote arrangements. On-campus attendance is not generally required for the nomination process.',
    },
    {
      id: 'hon-physical-cert',
      question: 'Will candidates receive a physical certificate?',
      answer:
        'Physical certificate arrangements should be confirmed with the institution. Approved recipients can request information about the official certificate and accompanying award documentation.',
    },
    {
      id: 'hon-ceremonies',
      question: 'Are honorary doctorate ceremonies organised?',
      answer:
        'Ceremonial recognition options may be available in virtual or in-person formats. The available arrangements and details are confirmed after the institutional decision.',
    },
  ],
  closingCta: {
    eyebrow: 'KENNEDY UNIVERSITY',
    title: 'Take Your Next Step Towards Professional Recognition',
    subtitle:
      'Share your professional background and achievements with HazelBridge to explore the Kennedy University honorary doctorate nomination process. Start with an initial profile review, with no obligation to proceed.',
    primaryLabel: 'Request an Assessment',
    primaryTarget: { page: 'contact', hash: '#consultation-form' },
    secondaryLabel: 'Book a Consultation',
    secondaryTarget: { page: 'contact', hash: '#consultation-form' },
  },
};
