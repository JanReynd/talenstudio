import { useState } from 'preact/hooks';
import banner from '../../assets/banner.svg';
import { filterTiles, noFilter, type Subject, type TileFilter } from '../../domain/tiles';
import { Icon } from '../shared/Icon';
import { TileCard } from './TileCard';
import { useApps } from './useApps';
import './Werkplek.css';

const subjects: [Subject, string][] = [
  ['all', 'Beide vakken'],
  ['nl', 'Nederlands'],
  ['en', 'Engels'],
];

export function Werkplek() {
  const apps = useApps();
  const [filter, setFilter] = useState(noFilter);
  const change = (part: Partial<TileFilter>) => setFilter((old) => ({ ...old, ...part }));

  const file = apps?.file;
  const tiles = file ? filterTiles(file.tiles, filter) : [];
  // Only categories that hold at least one tile.
  const categories = file?.categories.filter((name) =>
    file.tiles.some((tile) => tile.category === name),
  );

  return (
    <>
      <div class="bar">
        <h1>Mijn werkplek</h1>
        <div class="segments" role="group" aria-label="Vak">
          {subjects.map(([subject, label]) => (
            <button
              key={subject}
              type="button"
              aria-pressed={filter.subject === subject}
              onClick={() => change({ subject })}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section class="hero">
        <div>
          <h2>Digitaal klasbord</h2>
          <p>Zet je les klaar en projecteer ze op het bord.</p>
          <a class="button" href="#/klasbord">
            <Icon name="Presentation" />
            Open klasbord
          </a>
        </div>
        <img src={banner} alt="" />
      </section>

      {apps?.problems.length ? (
        <div class="problems" role="alert">
          <strong>Niet alle tegels zijn geladen</strong>
          <ul>
            {apps.problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div class="bar">
        <h2>
          Mijn apps{' '}
          <span class="count" role="status">
            {tiles.length}
          </span>
        </h2>
        <label class="search">
          <Icon name="Search" />
          <input
            type="search"
            aria-label="Zoek een app"
            placeholder="Zoek een app…"
            value={filter.query}
            onInput={(event) => change({ query: event.currentTarget.value })}
          />
        </label>
      </div>

      <div class="filters">
        <div class="chips" role="group" aria-label="Categorie">
          {['', ...(categories ?? [])].map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter.category === category}
              onClick={() => change({ category })}
            >
              {category || 'Alles'}
            </button>
          ))}
        </div>
        <select
          aria-label="Leerjaar"
          value={filter.year}
          onChange={(event) => change({ year: event.currentTarget.value })}
        >
          <option value="all">Alle jaren</option>
          {file?.years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div class="tiles">
        {tiles.map((tile) => (
          <TileCard key={tile.id} tile={tile} />
        ))}
      </div>
      {apps && file?.tiles.length && !tiles.length ? (
        <div class="empty">
          <p>Geen apps in deze selectie.</p>
          <button type="button" class="button button-light" onClick={() => setFilter(noFilter)}>
            Wis filters
          </button>
        </div>
      ) : null}
    </>
  );
}
