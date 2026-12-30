import { useEffect, useState } from 'preact/hooks';

export const routes = ['werkplek', 'klasbord', 'klas', 'beheer'] as const;
export type Route = (typeof routes)[number];

function current(): Route {
  const name = location.hash.replace(/^#\/?/, '').split('/')[0];
  return routes.find((route) => route === name) ?? 'werkplek';
}

export function useRoute(): Route {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    const update = () => {
      setRoute(current());
      scrollTo(0, 0);
    };
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, []);
  return route;
}
