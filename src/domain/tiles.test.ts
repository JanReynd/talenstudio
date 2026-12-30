import { describe, expect, it } from 'vitest';
import { filterTiles, noFilter, type Tile } from './tiles';

const tile = (part: Partial<Tile>): Tile => ({
  id: 'x',
  title: 'Titel',
  description: '',
  category: 'Evaluatie',
  subject: 'all',
  year: 'all',
  target: { kind: 'tool', tool: 'points' },
  art: 'boek',
  color: '#ffffff',
  tags: [],
  ...part,
});
const tiles = [
  tile({ id: 'algemeen', title: 'Groepsmaker' }),
  tile({ id: 'nl5', title: 'Nederlands 5DA', subject: 'nl', year: '5DA', tags: ['poëzie'] }),
  tile({ id: 'en6', title: 'English 6DA', subject: 'en', year: '6DA', category: 'Lesmateriaal' }),
];
const ids = (filter: object) =>
  filterTiles(tiles, { ...noFilter, ...filter }).map((found) => found.id);

describe('filterTiles', () => {
  it('shows everything without a filter', () => {
    expect(ids({})).toEqual(['algemeen', 'nl5', 'en6']);
  });
  it('keeps general tiles when a subject or year is chosen', () => {
    expect(ids({ subject: 'nl' })).toEqual(['algemeen', 'nl5']);
    expect(ids({ year: '6DA' })).toEqual(['algemeen', 'en6']);
  });
  it('filters on category', () => {
    expect(ids({ category: 'Lesmateriaal' })).toEqual(['en6']);
  });
  it('searches title and tags, all words, without case or accents', () => {
    expect(ids({ query: 'POEZIE' })).toEqual(['nl5']);
    expect(ids({ query: '5da nederlands' })).toEqual(['nl5']);
    expect(ids({ query: 'nederlands 6da' })).toEqual([]);
  });
});
