import { useEffect, useState } from 'preact/hooks';
import { readAppsFile, type AppsResult } from '../../domain/validate';

/** Reads apps.json from the server on every visit; undefined while loading. */
export function useApps(): AppsResult | undefined {
  const [apps, setApps] = useState<AppsResult>();
  useEffect(() => {
    fetch('apps.json', { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then((json: unknown) => setApps(readAppsFile(json)))
      .catch(() =>
        setApps({
          ...readAppsFile({ schema: 1, categories: [], years: [], tiles: [] }),
          problems: ['De tegels konden niet geladen worden. Vernieuw de pagina.'],
        }),
      );
  }, []);
  return apps;
}
