import { DOCTORAL_MEGA_MENU } from './doctoralMenuData';

export const NAV_LINKS = [
  { label: 'Home', href: '/', page: 'home' },
  {
    label: 'Programs',
    href: '/programs/all-upgrad',
    featuredHeader: {
      eyebrow: 'PROGRAMS',
      description:
        'Executive education, AI mastery, and professional development programmes.',
    },
    items: [
      {
        label: 'Agentic AI & Automation Mastery',
        description: 'Build AI agents, automate workflows, and deploy real projects.',
        href: '/programs/agentic-ai',
        page: 'agentic-ai',
      },
      {
        label: 'Cybersecurity & AI Mastery',
        description: 'Industry-focused cybersecurity training with career acceleration.',
        href: '/programs/cybersecurity-ai',
        page: 'cybersecurity-ai',
      },
      {
        label: 'AI for Business Leaders',
        description: 'Strategic AI decision-making for executives and founders.',
        href: '/programs/ai-business-leaders',
        page: 'ai-business-leaders',
      },
      {
        label: 'Corporate Training',
        description: 'Custom AI and leadership learning for organisations.',
        href: '/programs/corporate-training',
        page: 'corporate-training',
      },
      {
        label: 'Investment Banking',
        description: 'Corporate finance, valuation, M&A, and capital markets.',
        href: '/programs/investment-banking',
        page: 'investment-banking',
      },
    ],
  },
  {
    label: 'Doctoral',
    href: '/doctoral/dba',
    splitMenu: DOCTORAL_MEGA_MENU,
    items: [
      { label: 'DBA Pathways', href: '/doctoral/dba', page: 'all-dba' },
      { label: 'PhD Pathways', href: '/doctoral/phd', page: 'all-phd' },
      { label: 'Honorary Doctorate', href: '/doctoral/honorary', page: 'honorary-overview' },
      { label: 'upGrad Doctorate (DBA)', href: '/programs/all-upgrad', page: 'all-upgrad' },
    ],
  },
  {
    label: 'Universities',
    href: '/universities',
    featuredHeader: {
      eyebrow: 'UNIVERSITIES',
      description: 'International pathways, verification, and academic clarity.',
    },
    items: [
      {
        label: 'Partner Universities',
        description: 'Explore the global academic network.',
        href: '/universities',
        page: 'partner-universities',
      },
      {
        label: 'Academic Recognition',
        description: 'Understanding international positioning and fit.',
        href: '/universities',
        page: 'partner-universities',
      },
      {
        label: 'Global Network',
        description: 'Geographic reach and regional pathways.',
        href: '/universities',
        page: 'partner-universities',
      },
    ],
  },
  { label: 'About', href: '/about', page: 'about' },
  { label: 'Contact', href: '/contact', page: 'contact' },
];
