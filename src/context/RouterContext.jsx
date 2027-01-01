import { useCallback, useEffect, useState } from 'react';
import { isPagePaused } from '../data/pausedPages';
import { RouterContext } from './routerInstance';

const PAGE_TO_PATH = {
  home: '/',
  about: '/about',
  contact: '/contact',
  'agentic-ai': '/programs/agentic-ai',
  'cybersecurity-ai': '/programs/cybersecurity-ai',
  'ai-business-leaders': '/programs/ai-business-leaders',
  'corporate-training': '/programs/corporate-training',
  'investment-banking': '/programs/investment-banking',
  'ib-program': '/investment-banking/program',
  'ib-curriculum': '/investment-banking/curriculum',
  'ib-careers': '/investment-banking/careers',
  'ib-admissions': '/investment-banking/admissions',
  'kennedy-dba': '/doctoral/kennedy-dba',
  'dunster-dba': '/doctoral/dunster-dba',
  'florida-coastal-dba': '/doctoral/florida-coastal-dba',
  'sabal-dba': '/doctoral/sabal-dba',
  dcs: '/doctoral/dcs',
  edd: '/doctoral/edd',
  'sabal-edd': '/doctoral/sabal-edd',
  'kennedy-phd': '/doctoral/kennedy-phd',
  'dunster-phd': '/doctoral/dunster-phd',
  'kennedy-honorary': '/doctoral/kennedy-honorary',
  'dunster-honorary': '/doctoral/dunster-honorary',
  'lsbs-honorary': '/doctoral/lsbs-honorary',
  'all-dba': '/doctoral/dba',
  'all-phd': '/doctoral/phd',
  'honorary-overview': '/doctoral/honorary',
  'post-doctorate': '/doctoral/post-doctorate',
  'iiitb-iimu-cto': '/programs/iiitb-iimu-cto',
  'waterloo-ai-cto': '/programs/waterloo-ai-cto',
  'esgci-paris-dba': '/programs/esgci-paris-dba',
  'ggu-genai-dba': '/programs/ggu-genai-dba',
  'ssbm-global-dba': '/programs/ssbm-global-dba',
  'edgewood-dba': '/programs/edgewood-dba',
  'ggu-sf-dba': '/programs/ggu-sf-dba',
  'rushford-dba': '/programs/rushford-dba',
  'all-upgrad': '/programs/all-upgrad',
  'partner-universities': '/universities',
  'privacy-policy': '/privacy-policy',
  'terms-and-conditions': '/terms-and-conditions',
  'refund-policy': '/refund-policy',
  'cookie-policy': '/cookie-policy',
};

const PATH_TO_PAGE = Object.fromEntries(
  Object.entries(PAGE_TO_PATH).map(([key, path]) => [path, key]),
);

function getPageFromLocation() {
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const matched = PATH_TO_PAGE[normalizedPath] || 'home';
  return isPagePaused(matched) ? 'home' : matched;
}

function getPathForPage(targetPage) {
  return PAGE_TO_PATH[targetPage] || '/';
}

/**
 * Lightweight SPA router supporting Home, About, and Contact pages
 * with section hash scrolling and browser back/forward history.
 */
export function RouterProvider({ children }) {
  const [page, setPage] = useState(getPageFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      setPage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((targetPage, hash = '') => {
    const safePage = isPagePaused(targetPage) ? 'home' : targetPage;
    const nextPath = getPathForPage(safePage);

    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }

    setPage(safePage);

    if (hash && hash.startsWith('#')) {
      const targetId = hash.slice(1);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ page, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
