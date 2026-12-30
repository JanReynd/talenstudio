import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { isIcon } from '../ui/shared/Icon';
import { isSafeLink, readAppsFile } from './validate';

const tile = {
  id: 'test',
  title: 'Test',
  category: 'Evaluatie',
  subject: 'nl',
  year: '5DA',
  target: { kind: 'link', url: 'https://example.com/' },
  art: 'boek',
  color: '#d9d4ff',
};
const file = (...tiles: unknown[]) => ({
  schema: 1,
  categories: ['Evaluatie'],
  years: ['5DA'],
  tiles,
});

describe('isSafeLink', () => {
  it.each(['https://janreynd.github.io/Nederlands5DA/', 'sites/engels-5da/index.html'])(
    'accepts %s',
    (url) => expect(isSafeLink(url)).toBe(true),
  );
  it.each([
    'javascript:alert(1)',
    'JavaScript:alert(1)//.html',
    'data:text/html,x.html',
    'http://example.com/',
    '//example.com/x.html',
    '/index.html',
    'https://',
    'https://a b.com/',
    'map\\bestand.html',
    'document.pdf',
    '',
  ])('refuses "%s"', (url) => expect(isSafeLink(url)).toBe(false));
});

describe('readAppsFile', () => {
  it('reads a valid tile and fills in the defaults', () => {
    const { file: result, problems } = readAppsFile(file(tile));
    expect(problems).toEqual([]);
    expect(result.tiles[0]).toMatchObject({ description: '', tags: [], target: { newTab: true } });
  });
  it.each([
    [{ id: 'Met Spatie' }, 'id'],
    [{ title: '' }, 'title'],
    [{ category: 'Onbekend' }, 'categorie'],
    [{ year: '4DA' }, 'leerjaar'],
    [{ color: 'red' }, 'color'],
    [{ target: { kind: 'tool', tool: 'bestaat-niet' } }, 'tool'],
    [{ target: { kind: 'link', url: 'javascript:alert(1)' } }, 'link'],
  ])('leaves out a tile with %o and keeps the others', (fault, word) => {
    const { file: result, problems } = readAppsFile(file({ ...tile, ...fault }, tile));
    expect(result.tiles.map((found) => found.id)).toEqual(['test']);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain(word);
  });
  it('refuses a duplicate id', () => {
    expect(readAppsFile(file(tile, tile)).problems[0]).toContain('bestaat al');
  });
  it.each([null, [], 'tekst', {}, { schema: 2, tiles: [] }])('survives %o', (value) => {
    expect(readAppsFile(value).problems).toHaveLength(1);
  });
});

// A mistake in apps.json stops the release instead of reaching the classroom.
describe('public/apps.json', () => {
  const { file: apps, problems } = readAppsFile(
    JSON.parse(readFileSync('public/apps.json', 'utf8')),
  );
  it('has no problems', () => expect(problems).toEqual([]));
  it('only uses existing illustrations and icons', () => {
    const art = readdirSync('src/assets/art').map((name) => name.replace('.svg', ''));
    expect(apps.tiles.filter((t) => !art.includes(t.art) && !isIcon(t.art))).toEqual([]);
  });
});
