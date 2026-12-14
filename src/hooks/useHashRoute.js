import { useState, useEffect, useCallback } from 'react';

function parseHash() {
  const raw = (window.location.hash || '#/').replace(/^#/, '');
  const path = raw.startsWith('/') ? raw : `/${raw}`;

  if (path.startsWith('/projects/')) {
    const slug = decodeURIComponent(path.slice('/projects/'.length));
    return { route: 'project-detail', slug };
  }

  const validRoutes = ['/', '/skills', '/projects', '/cv', '/contact'];
  if (validRoutes.includes(path)) {
    return { route: path, slug: null };
  }

  return { route: '/', slug: null };
}

export function useHashRoute() {
  const [location, setLocation] = useState(parseHash);

  useEffect(() => {
    const onHashChange = () => {
      setLocation(parseHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to) => {
    const target = to.startsWith('#') ? to : `#${to.startsWith('/') ? to : `/${to}`}`;
    if (window.location.hash === target) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = target;
  }, []);

  return { ...location, navigate };
}