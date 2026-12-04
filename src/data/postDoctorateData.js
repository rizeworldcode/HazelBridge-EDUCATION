import { ALL_DBA_DATA } from './allDbaData';

export const POST_DOCTORATE_DATA = {
  hero: {
    eyebrow: 'ADVANCED ACADEMIC DISTINCTION',
    title: 'Post-Doctoral Fellowship',
    subtitle: 'Advanced academic distinction for existing doctoral holders.',
    primaryLabel: 'Book Consultation',
    secondaryLabel: 'View All Pathways',
  },
  overview: {
    paragraphs: [
      'The Post-Doctoral Fellowship is for professionals who already hold a doctorate and wish to formalise advanced research contributions, secure institutional affiliation, and position themselves at the highest level of academic recognition. This pathway represents the transition from qualified academic to institutional authority.',
      "If you hold a PhD or DBA and are seeking further academic recognition, the Post-Doctoral Fellowship represents the next level. It's designed for scholars who have completed their doctoral work and are ready to deepen their research contribution and academic standing.",
    ],
    snapshotCard: {
      title: 'PROGRAMME SNAPSHOT',
      metrics: [
        { label: 'DURATION', value: '1–2 Years' },
        { label: 'DELIVERY FORMAT', value: 'Research Contribution' },
        { label: 'FOCUS AREA', value: 'Advanced Research' },
      ],
      idealTitle: 'IDEAL FOR',
      idealFor: [
        'Existing PhD or DBA holders',
        'Professionals seeking institutional academic affiliation',
        'Researchers preparing for academic appointments',
        'Scholars contributing to their field beyond the initial doctorate',
      ],
    },
  },
  achieve: {
    eyebrow: 'ADVANCED RECOGNITION',
    title: "What you'll achieve",
    subtitle:
      'Post-Doctoral Fellowship elevates your academic standing and institutional affiliation.',
    items: [
      'Formal post-doctoral designation from a partner institution',
      'Advanced research recognition and publication pathway',
      'Institutional affiliation and academic appointment readiness',
      'International academic standing at the highest scholarly level',
      'Access to Honorary distinction and professorial pathways',
    ],
    card: {
      eyebrow: 'PROGRESSION PATHWAYS',
      lead: 'After your Post-Doctoral Fellowship, you can advance to:',
      roles:
        'Honorary Professorship, Academic chair positions, Senior institutional advisory roles',
    },
  },
  guidance: {
    eyebrow: 'PARTNERSHIP OPPORTUNITIES',
    title: 'Post-Doctoral Fellowship Universities',
    subtitle:
      'The Post-Doctoral Fellowship is available through select partner institutions. Contact us to discuss which partner is the best fit for your research area and goals.',
    cardTitle: 'Customized Partnership Guidance',
    cardDescription:
      'Post-Doctoral Fellowships are available at our premier partner institutions. We match candidates with the institution and supervision structure best aligned with their research focus.',
    ctaLabel: 'Book a Consultation',
  },
  accreditations: {
    ...ALL_DBA_DATA.accreditations,
    title: 'Our Partner Institutions',
  },
  sampleCertificate: {
    preview: {
      heading: 'Your Certificate',
      cardLabel: 'Sample Certificate',
      bannerText: 'Certificate Preview',
      caption:
        'This is what your Doctor of Business Administration certificate will look like',
    },
  },
  eligibility: {
    eyebrow: 'ENTRY REQUIREMENTS',
    title: 'Post-Doctoral Fellowship Eligibility',
    subtitle:
      'The Post-Doctorate is exclusively for holders of existing doctoral qualifications.',
    lead: {
      title: 'Essential Qualification',
      description:
        'You must hold either a PhD or DBA from an accredited institution. Your existing doctorate serves as the foundation for the Post-Doctoral Fellowship, which builds upon your proven research capability and scholarly achievement.',
    },
    cards: [
      {
        id: 'postdoc-focus',
        title: 'Research Focus',
        description: 'Clear research interests and proposed contribution',
      },
      {
        id: 'postdoc-pub',
        title: 'Publication Record',
        description:
          'Evidence of scholarly contribution and academic engagement',
      },
      {
        id: 'postdoc-standing',
        title: 'Professional Standing',
        description: 'Demonstrated expertise and reputation in your field',
      },
    ],
  },
  process: {
    eyebrow: 'YOUR JOURNEY',
    title: 'The Fellowship Application Process',
    subtitle: 'From initial consultation to formal affiliation.',
    steps: [
      {
        step: 1,
        title: 'Consultation',
        description:
          'Clarify your goals, timeline, professional profile, and ideal pathway.',
      },
      {
        step: 2,
        title: 'Eligibility Review',
        description:
          'Assess academic background, experience, and recognition fit.',
      },
      {
        step: 3,
        title: 'Program Selection',
        description:
          'Choose the program route aligned with your career and authority goals.',
      },
      {
        step: 4,
        title: 'Enrollment & Guidance',
        description:
          'Receive structured next steps and ongoing academic support.',
      },
    ],
  },
  faqs: [
    {
      id: 'postdoc-faq-phd',
      question:
        'Is a Post-Doctoral Fellowship available if I already hold a PhD?',
      answer:
        'Yes. The Post-Doctoral Fellowship is specifically designed for scholars and professionals who already hold an earned PhD or DBA from an accredited institution and wish to formalise advanced post-doctoral research contributions and institutional affiliation.',
    },
    {
      id: 'postdoc-faq-dba',
      question:
        'Can DBA holders also apply for a Post-Doctoral Fellowship?',
      answer:
        'Yes. Holders of either a PhD or a Doctor of Business Administration (DBA) are eligible, provided they bring a defined research focus, scholarly publication or practitioner impact record, and strong professional standing.',
    },
    {
      id: 'postdoc-faq-duration',
      question: 'How long does the Post-Doctoral Fellowship take?',
      answer:
        'The fellowship typically spans 1 to 2 years depending on your research scope, publication objectives, and partner institution supervision milestones.',
    },
    {
      id: 'postdoc-faq-outcomes',
      question: 'What academic progression follows a Post-Doctoral Fellowship?',
      answer:
        'Fellows build formal institutional affiliation, advanced peer-reviewed publication output, and readiness for Honorary Professorships, Academic Chair roles, and senior institutional advisory appointments.',
    },
    {
      id: 'postdoc-faq-matching',
      question: 'How are partner universities selected for my fellowship?',
      answer:
        'During consultation, our academic advisory team reviews your completed doctorate and research proposal to match you with the accredited partner university and supervision structure best aligned with your domain.',
    },
  ],
};
