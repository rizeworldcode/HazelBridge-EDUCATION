import galleryHeritage from '../assets/kennedy-phd-campus.jpg';
import galleryCommunity from '../assets/dcs-research-collab.jpg';
import galleryRecipients from '../assets/dcs-career-team.jpg';
import galleryNetwork from '../assets/sabal-edd-about.jpg';
import galleryDocs from '../assets/kennedy-phd-banner.jpg';

const GRADUATES_PHOTO =
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80';

export const KENNEDY_HONORARY_DATA = {
  theme: 'gold',
  metaPosition: 'above-banner',
  universityName: 'KENNEDY UNIVERSITY',
  universityShort: 'KU',
  universityAccent: '#166534',
  programmeBadge: 'Honorary Doctorate',
  eyebrow: 'KENNEDY UNIVERSITY · USA / FRANCE / MULTIPLE REGIONS',
  title: 'Honorary Doctorate Recognition For Global Leaders',
  subtitle:
    'A prestigious honorary doctorate from Kennedy University — recognising exceptional professional achievement, leadership, and meaningful contribution across international contexts.',
  primaryLabel: 'Apply Now',
  secondaryLabel: 'Download Brochure',
  thirdLabel: 'Speak With Advisor',
  bannerImage: GRADUATES_PHOTO,
  bannerAlt: 'Graduates celebrating academic achievement against a city skyline',
  meta: [
    { label: 'AWARD', value: 'Honorary Doctorate' },
    { label: 'COUNTRY', value: 'USA / France' },
    { label: 'DELIVERY', value: 'Global / Remote' },
    { label: 'TIMELINE', value: '3–6 Months' },
    { label: 'ENTRY', value: 'By Nomination' },
  ],
  institution: {
    theme: 'gold',
    eyebrow: 'ABOUT KENNEDY UNIVERSITY',
    title: 'Global Academic Institution With International Reach',
    campusImage: GRADUATES_PHOTO,
    campusAlt: 'Graduates celebrating Kennedy University international reach',
    factsTitle: 'Institutional Credentials',
    facts: [
      {
        id: 'qahe',
        icon: 'shield',
        title: 'QAHE Accreditation',
        description:
          'International Association for Quality Assurance in Higher Education',
      },
      {
        id: 'french-ministry',
        icon: 'check',
        title: 'French Ministry Registration',
        description:
          "Registered Centre d'enseignement à distance under French Education Code",
      },
      {
        id: 'un-desa',
        icon: 'ribbon',
        title: 'UN DESA Listing',
        description:
          'Listed in UN Department of Economic and Social Affairs database',
      },
      {
        id: 'graduates',
        icon: 'users',
        title: '5,000+ Graduates',
        description: 'Distributed across 18+ countries worldwide',
      },
    ],
  },
  eligibility: {
    eyebrow: 'ELIGIBILITY',
    title: 'Who Qualifies for Kennedy University Honorary Recognition',
    subtitle:
      'Kennedy evaluates candidates holistically. These are the key indicators of eligibility.',
    cards: [
      {
        id: 'excellence-15',
        icon: 'chart',
        title: '15+ Years of Excellence',
        description:
          'A career of sustained exceptional achievement at the highest professional levels.',
      },
      {
        id: 'intl-impact',
        icon: 'globe',
        title: 'International Impact',
        description:
          'Contributions recognised or felt across borders, not limited to a single market or region.',
      },
      {
        id: 'documented-innovation',
        icon: 'bolt',
        title: 'Documented Innovation',
        description:
          'A verifiable history of advancing a field, creating something new, or transforming a sector.',
      },
      {
        id: 'philanthropic',
        icon: 'users',
        title: 'Social or Philanthropic Contribution',
        description:
          'Meaningful commitment to community, society, or humanitarian causes.',
      },
      {
        id: 'public-presence',
        icon: 'book',
        title: 'Public or Published Presence',
        description:
          'Speaking engagements, published work, media presence, or academic contribution.',
      },
      {
        id: 'verifiable-record',
        icon: 'check',
        title: 'Verifiable Track Record',
        description:
          'A public, documentable record of achievement that can be independently assessed.',
      },
    ],
  },
  process: {
    eyebrow: 'STEP BY STEP',
    title: 'The Kennedy University Recognition Process',
    subtitle:
      'A structured, confidential process guided by HazelBridge Education from initial assessment to formal award.',
    steps: [
      {
        num: '01',
        tone: 'gold',
        title: 'Confidential Eligibility Assessment',
        description:
          "Submit your professional profile for a private assessment against Kennedy's nomination criteria.",
      },
      {
        num: '02',
        tone: 'blue',
        title: 'Profile Curation',
        description:
          'HazelBridge Education helps compile your professional milestones, press features, awards, and impact into a nomination dossier.',
      },
      {
        num: '03',
        tone: 'cyan',
        title: 'Institutional Submission',
        description:
          'Your curated nomination is formally submitted to the Kennedy University academic board.',
      },
      {
        num: '04',
        tone: 'gold',
        title: 'Board Review',
        description:
          'The academic board evaluates your nomination against institutional criteria for honorary conferment.',
      },
      {
        num: '05',
        tone: 'blue',
        title: 'Approval & Award Terms',
        description:
          'Upon approval, you receive formal confirmation and the terms of your honorary distinction.',
      },
      {
        num: '06',
        tone: 'cyan',
        title: 'Award Issuance & Ceremony',
        description:
          'Formal conferral of the Honorary Doctorate with certificate, documentation, and ceremonial recognition.',
      },
    ],
  },
  awardPackage: {
    eyebrow: 'AWARD PACKAGE',
    title: 'What You Receive',
    subtitle:
      'The Kennedy University honorary doctorate is delivered as a comprehensive recognition package.',
    cards: [
      {
        id: 'hon-cert',
        icon: 'ribbon',
        title: 'Honorary Doctorate Certificate',
        description:
          'Formally issued, signed and sealed certificate from Kennedy University.',
      },
      {
        id: 'citation',
        icon: 'book',
        title: 'Recognition Citation',
        description:
          'Written citation documenting the specific achievements being honoured.',
      },
      {
        id: 'record-entry',
        icon: 'check',
        title: 'Academic Record Entry',
        description:
          "Permanent entry in Kennedy University's official institutional records.",
      },
      {
        id: 'ceremonial',
        icon: 'cap',
        title: 'Ceremonial Recognition',
        description:
          'Invitation to a virtual or in-person recognition ceremony or convocation.',
      },
      {
        id: 'digital-creds',
        icon: 'globe',
        title: 'Digital Credentials',
        description:
          'Professional digital assets confirming the honorary award for online use.',
      },
      {
        id: 'verification-letter',
        icon: 'book',
        title: 'Verification Letter',
        description:
          'Official verification documentation for professional and academic use.',
      },
    ],
  },
  recognitionFields: {
    eyebrow: 'FIELDS OF EXCELLENCE',
    title: 'Areas of Honorary Recognition',
    subtitle:
      'Kennedy University awards honorary distinction across a wide spectrum of professional and public achievement.',
    items: [
      'Business Administration',
      'Social Impact & Community',
      'Academic Leadership',
      'Technology & Innovation',
      'Public Service',
      'Entrepreneurship',
      'International Relations',
      'Humanitarian Contribution',
    ],
  },
  partnerships: {
    eyebrow: 'INSTITUTIONAL REACH',
    title: 'Global Academic Partnerships',
    subtitle:
      "Kennedy University's international network of academic partnerships strengthens the global portability of its honorary awards.",
    cards: [
      {
        id: 'americas',
        icon: 'globe',
        title: 'Americas',
        description:
          'Florida State Registered · Wyoming Academic Listing · North American recognition framework',
      },
      {
        id: 'europe',
        icon: 'globe',
        title: 'Europe',
        description:
          'French Ministry of Education Registration · ECLBS Membership · European academic recognition',
      },
      {
        id: 'africa-beyond',
        icon: 'globe',
        title: 'Africa & Beyond',
        description:
          'Galmudug & Hirshabelle recognition · QAHE global accreditation · UN DESA listing',
      },
    ],
  },
  gallery: {
    eyebrow: 'RECOGNITION ENVIRONMENT',
    title: 'Kennedy University Gallery',
    cards: [
      {
        id: 'ceremonies',
        image: GRADUATES_PHOTO,
        title: 'Recognition Ceremonies',
        subtitle: 'Formal award events',
      },
      {
        id: 'community',
        image: galleryCommunity,
        title: 'Global Community',
        subtitle: '18+ countries',
      },
      {
        id: 'recipients',
        image: galleryRecipients,
        title: 'Distinguished Recipients',
        subtitle: 'Leaders & innovators',
      },
      {
        id: 'heritage',
        image: galleryHeritage,
        title: 'Academic Heritage',
        subtitle: '25+ years of excellence',
      },
      {
        id: 'network',
        image: galleryNetwork,
        title: 'International Network',
        subtitle: 'Partnerships worldwide',
      },
      {
        id: 'documentation',
        image: galleryDocs,
        title: 'Award Documentation',
        subtitle: 'Formal certification',
      },
    ],
  },
  credentials: {
    eyebrow: 'AWARD DOCUMENTATION',
    title: 'Recognition Certificate Preview',
    subtitle:
      'The formal Kennedy University Honorary Doctorate certificate — a permanent record of your distinction.',
    certificate: {
      certNo: 'Certificate no : KUH20220143198',
      date: 'June 20, 2024',
      programName: 'Honorary Doctorate Recognition',
      university: 'Kennedy University',
      certificateImage: '/certificates/kennedy-honorary.png',
      certificateAlt: 'Kennedy University Honorary Doctorate Recognition sample certificate',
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
      caption: 'Official Kennedy University Honorary Doctorate Certificate',
    },
  },
  faqs: [
    {
      id: 'hon-awards',
      question: 'What honorary awards does Kennedy University confer?',
      answer:
        'Kennedy University confers Honorary Doctorates (Hon.D. / Honorary PhD) recognising extraordinary professional leadership, academic impact, social contribution, and innovation across fields such as Business Administration, Academic Leadership, Public Service, Technology, and Humanitarian work.',
    },
    {
      id: 'hon-international',
      question:
        'Is the Kennedy University honorary doctorate internationally recognised?',
      answer:
        'Yes. Kennedy University holds QAHE accreditation, French Ministry registration as a distance learning institution, and UN DESA listing, supporting global recognition of its honorary distinctions.',
    },
    {
      id: 'hon-dr-title',
      question:
        'Can I use "Dr." after receiving a Kennedy University honorary doctorate?',
      answer:
        'Recipients may use the honorary title (such as Dr. with Hon. / Honorary Doctorate context) in ceremonial, biographical, speaking, and public settings in accordance with local customs and institutional guidelines.',
    },
    {
      id: 'hon-timeline',
      question: 'What is the typical timeline for the recognition process?',
      answer:
        'From confidential eligibility assessment and profile dossier curation through academic board evaluation and certificate issuance, the recognition process typically takes 3 to 6 months.',
    },
    {
      id: 'hon-docs',
      question: 'What documentation do I need to submit?',
      answer:
        'Candidates submit a comprehensive CV or professional biography, career milestone highlights, supporting evidence (awards, publications, press coverage, leadership track record), and valid government-issued identification.',
    },
    {
      id: 'hon-campus',
      question: 'Does Kennedy University have a physical campus?',
      answer:
        'Kennedy University operates primarily as an international distance and global academic network registered in Florida (USA) and France, bringing candidates together virtually and via global ceremonies.',
    },
    {
      id: 'hon-certificate',
      question: 'Will I receive a physical certificate?',
      answer:
        'Yes. Every honouree receives a formally printed, signed, and sealed Honorary Doctorate Certificate alongside a written Recognition Citation, Official Verification Letter, and digital credentials.',
    },
    {
      id: 'hon-ceremony',
      question: 'Is there a ceremony?',
      answer:
        'Yes. Honourees are invited to participate in formal virtual or in-person convocation and recognition ceremonies celebrating their distinction.',
    },
  ],
};
