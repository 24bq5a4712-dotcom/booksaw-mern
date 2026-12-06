// Minimal client-side router: ordinary <a href> links are handled without a page reload.
import { useEffect, useState } from 'react';

export function navigate(to) {
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

const current = () => ({ path: window.location.pathname, search: window.location.search });

export function useRoute() {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    const update = () => setRoute((old) => {
      const next = current();
      return old.path === next.path && old.search === next.search ? old : next;
    });
    const click = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target.closest('a[href]');
      if (!link || link.target) return;
      const href = link.getAttribute('href');
      if (href.startsWith('#') && href.length > 1) {
        if (window.location.pathname === '/') return; // normal in-page scroll
        event.preventDefault();
        navigate(`/${href}`);
      } else if (href.startsWith('/')) {
        event.preventDefault();
        navigate(href);
        if (!href.includes('#')) window.scrollTo(0, 0);
      }
    };
    window.addEventListener('popstate', update);
    document.addEventListener('click', click);
    return () => { window.removeEventListener('popstate', update); document.removeEventListener('click', click); };
  }, []);
  return route;
}
