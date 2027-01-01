import { useEffect } from 'react';
import { RouterProvider } from './context/RouterContext';
import { useRouter } from './context/useRouter';
import { IB_DEFAULT_TITLE, IB_SEO_TITLES } from './data/nextGenIbData';
import { useScrollMotion } from './utils/useScrollMotion';
import AboutPage from './pages/AboutPage';
import AgenticAiPage from './pages/AgenticAiPage';
import AiBusinessLeadersPage from './pages/AiBusinessLeadersPage';
import AllDbaPage from './pages/AllDbaPage';
import AllPhdPage from './pages/AllPhdPage';
import AllUpgradPage from './pages/AllUpgradPage';
import ContactPage from './pages/ContactPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import CorporateTrainingPage from './pages/CorporateTrainingPage';
import CybersecurityPage from './pages/CybersecurityPage';
import DcsPage from './pages/DcsPage';
import DunsterDbaPage from './pages/DunsterDbaPage';
import DunsterHonoraryPage from './pages/DunsterHonoraryPage';
import DunsterPhdPage from './pages/DunsterPhdPage';
import EddPage from './pages/EddPage';
import EdgewoodDbaPage from './pages/EdgewoodDbaPage';
import EsgciDbaPage from './pages/EsgciDbaPage';
import FloridaCoastalDbaPage from './pages/FloridaCoastalDbaPage';
import GguGenAiDbaPage from './pages/GguGenAiDbaPage';
import GguSfDbaPage from './pages/GguSfDbaPage';
import HomePage from './pages/HomePage';
import HonoraryOverviewPage from './pages/HonoraryOverviewPage';
import IbAdmissionsPage from './pages/IbAdmissionsPage';
import IbCareersPage from './pages/IbCareersPage';
import IbCurriculumPage from './pages/IbCurriculumPage';
import IbProgramPage from './pages/IbProgramPage';
import IiitbIimuCtoPage from './pages/IiitbIimuCtoPage';
import InvestmentBankingPage from './pages/InvestmentBankingPage';
import KennedyDbaPage from './pages/KennedyDbaPage';
import KennedyHonoraryPage from './pages/KennedyHonoraryPage';
import KennedyPhdPage from './pages/KennedyPhdPage';
import LsbsHonoraryPage from './pages/LsbsHonoraryPage';
import PartnerUniversitiesPage from './pages/PartnerUniversitiesPage';
import PostDoctoratePage from './pages/PostDoctoratePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import RefundPolicyPage from './pages/RefundPolicyPage';
import RushfordDbaPage from './pages/RushfordDbaPage';
import SabalDbaPage from './pages/SabalDbaPage';
import SabalEddPage from './pages/SabalEddPage';
import SsbmDbaPage from './pages/SsbmDbaPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import WaterlooCtoPage from './pages/WaterlooCtoPage';

const PAGE_COMPONENTS = {
  home: HomePage,
  about: AboutPage,
  contact: ContactPage,
  'agentic-ai': AgenticAiPage,
  'cybersecurity-ai': CybersecurityPage,
  'ai-business-leaders': AiBusinessLeadersPage,
  'corporate-training': CorporateTrainingPage,
  'investment-banking': InvestmentBankingPage,
  'ib-program': IbProgramPage,
  'ib-curriculum': IbCurriculumPage,
  'ib-careers': IbCareersPage,
  'ib-admissions': IbAdmissionsPage,
  'kennedy-dba': KennedyDbaPage,
  'dunster-dba': DunsterDbaPage,
  'florida-coastal-dba': FloridaCoastalDbaPage,
  'sabal-dba': SabalDbaPage,
  dcs: DcsPage,
  edd: EddPage,
  'sabal-edd': SabalEddPage,
  'kennedy-phd': KennedyPhdPage,
  'dunster-phd': DunsterPhdPage,
  'kennedy-honorary': KennedyHonoraryPage,
  'dunster-honorary': DunsterHonoraryPage,
  'lsbs-honorary': LsbsHonoraryPage,
  'all-dba': AllDbaPage,
  'all-phd': AllPhdPage,
  'honorary-overview': HonoraryOverviewPage,
  'post-doctorate': PostDoctoratePage,
  'iiitb-iimu-cto': IiitbIimuCtoPage,
  'waterloo-ai-cto': WaterlooCtoPage,
  'esgci-paris-dba': EsgciDbaPage,
  'ggu-genai-dba': GguGenAiDbaPage,
  'ssbm-global-dba': SsbmDbaPage,
  'edgewood-dba': EdgewoodDbaPage,
  'ggu-sf-dba': GguSfDbaPage,
  'rushford-dba': RushfordDbaPage,
  'all-upgrad': AllUpgradPage,
  'partner-universities': PartnerUniversitiesPage,
  'privacy-policy': PrivacyPolicyPage,
  'terms-and-conditions': TermsConditionsPage,
  'refund-policy': RefundPolicyPage,
  'cookie-policy': CookiePolicyPage,
};

function AppRoutes() {
  const { page } = useRouter();
  useScrollMotion(page);

  useEffect(() => {
    document.title = IB_SEO_TITLES[page] || IB_DEFAULT_TITLE;
  }, [page]);

  const ActivePage = PAGE_COMPONENTS[page] || HomePage;
  return <ActivePage key={page} />;
}

/**
 * Root application component wrapped with lightweight SPA navigation.
 */
export default function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  );
}
