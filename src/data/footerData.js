import { DOCTORAL_MEGA_MENU } from './doctoralMenuData';
import { NAV_LINKS } from './navigation';

const LABEL_OVERRIDES = {
  'ggu-genai-dba': 'Golden Gate University (Generative AI DBA)',
  'ggu-sf-dba': 'Golden Gate University (San Francisco DBA)',
  'kennedy-honorary': 'Kennedy University (Honorary)',
  'dunster-honorary': 'Dunster Business School (Honorary)',
  'lsbs-honorary': 'LSBS (Honorary)',
};

const toFooterLink = (item) => ({
  label: LABEL_OVERRIDES[item.page] || item.label || item.title,
  href: item.href,
  page: item.page,
});

const getDoctoralCategory = (id) =>
  (DOCTORAL_MEGA_MENU.categories.find((cat) => cat.id === id)?.items || []).map(
    toFooterLink,
  );

const OVERVIEW_LINKS = getDoctoralCategory('overview');
const findOverview = (page) => OVERVIEW_LINKS.find((item) => item.page === page);

export const FOOTER_DIRECTORY_GROUPS = [
  {
    id: 'programs',
    title: 'Programs',
    links: (NAV_LINKS.find((l) => l.label === 'Programs')?.items || []).map(toFooterLink),
  },
  {
    id: 'dba',
    title: 'DBA Pathways',
    links: [findOverview('all-dba'), ...getDoctoralCategory('dba')].filter(Boolean),
  },
  {
    id: 'phd-dcs-edd',
    title: 'PhD, DCS & Ed.D.',
    links: [
      findOverview('all-phd'),
      ...getDoctoralCategory('phd'),
      ...getDoctoralCategory('dcs-edd'),
      findOverview('post-doctorate'),
    ].filter(Boolean),
  },
  {
    id: 'honorary',
    title: 'Honorary & Universities',
    links: [
      findOverview('honorary-overview'),
      ...getDoctoralCategory('honorary'),
      { label: 'Partner Universities', href: '/universities', page: 'partner-universities' },
      { label: 'About HazelBridge', href: '/about', page: 'about' },
      { label: 'Contact Us', href: '/contact', page: 'contact' },
    ].filter(Boolean),
  },
  {
    id: 'upgrad',
    title: 'upGrad Programmes',
    links: [
      ...getDoctoralCategory('upgrad-dba').filter((i) => i.page === 'all-upgrad'),
      ...getDoctoralCategory('upgrad-leadership'),
      ...getDoctoralCategory('upgrad-dba').filter((i) => i.page !== 'all-upgrad'),
    ],
  },
];

export const FOOTER_EXPLORE_LINKS = [
  { label: 'Home', href: '/', page: 'home' },
  { label: 'About HazelBridge Education', href: '/about', page: 'about' },
  { label: 'Programs', href: '/', page: 'home', hash: '#programs' },
  { label: 'Universities', href: '/universities', page: 'partner-universities' },
  { label: 'Doctoral Pathways', href: '/doctoral/dba', page: 'all-dba' },
  { label: 'HazelBridge Education x upGrad', href: '/programs/all-upgrad', page: 'all-upgrad' },
  { label: 'Honorary Recognition', href: '/doctoral/honorary', page: 'honorary-overview' },
  { label: 'AI & Technology', href: '/programs/agentic-ai', page: 'agentic-ai' },
  { label: 'Success Stories', href: '/', page: 'home', hash: '#stories' },
  { label: 'Contact Us', href: '/contact', page: 'contact' },
];

export const FOOTER_OFFICES = [
  {
    id: 'us',
    heading: 'UNITED STATES',
    code: 'US',
    entity: 'HazelBridge Education LLC',
    email: 'hazelbridgeedu.com',
    phone: '+1 213 534 7859',
    address: '5911 Balcones Drive, Suite 100, Austin, Texas, 78731',
  },
  {
    id: 'uk',
    heading: 'UNITED KINGDOM',
    code: 'GB',
    entity: 'HazelBridge Education Ltd',
    email: 'hazelbridgeedu.com',
    phone: '+44 7465 278021',
    address: 'Office 1256, 85 Dunstall Hill, Wolverhampton, WV6 0SR, United Kingdom',
  },
  {
    id: 'in',
    heading: 'INDIA',
    code: 'IN',
    entity: 'REBB Ventures Private Limited',
    email: 'hazelbridgeedu.com',
    phone: '+91 8502065088',
    address: 'H-190, Sector 63 Noida 201301, Uttar Pradesh, India',
  },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy', page: 'privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions', page: 'terms-and-conditions' },
  { label: 'Refund Policy', href: '/refund-policy', page: 'refund-policy' },
  { label: 'Cookie Policy', href: '/cookie-policy', page: 'cookie-policy' },
];

export const FOOTER_ENTITIES = [
  'USA Entity: HazelBridge Education LLC - Austin, Texas, United States',
  'UK Entity: HazelBridge Education Ltd - Wolverhampton, United Kingdom',
  'India Operational Entity: REBB Ventures Private Limited - Noida, UP, India',
];
