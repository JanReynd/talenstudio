import { toolIds, type AppsFile, type Tile, type TileTarget } from './tiles';

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim() !== '';
const isTextList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(isText);

/** Allows https:// addresses and relative paths to an .html file, nothing else. */
export function isSafeLink(url: string): boolean {
  if (/[\s\\]/.test(url) || url.startsWith('/')) return false;
  if (/^https:\/\//i.test(url)) return URL.canParse(url);
  return !url.includes(':') && /\.html?([?#].*)?$/i.test(url);
}

function readTarget(value: unknown): TileTarget | string {
  if (!isObject(value)) return '"target" ontbreekt';
  if (value.kind === 'tool') {
    const tool = toolIds.find((id) => id === value.tool);
    return tool ? { kind: 'tool', tool } : `onbekende tool "${String(value.tool)}"`;
  }
  if (value.kind === 'link') {
    if (!isText(value.url) || !isSafeLink(value.url))
      return `ongeldige link "${String(value.url)}" (gebruik https://… of een pad naar een .html-bestand)`;
    return { kind: 'link', url: value.url, newTab: value.newTab !== false };
  }
  return '"target.kind" moet "tool" of "link" zijn';
}

function readTile(value: unknown, categories: string[], years: string[]): Tile | string {
  if (!isObject(value)) return 'is geen object';
  const { id, title, description = '', category, subject, year, art, color, tags = [] } = value;
  if (!isText(id) || !/^[a-z0-9-]+$/.test(id))
    return '"id" mag enkel kleine letters, cijfers en streepjes bevatten';
  if (!isText(title)) return '"title" ontbreekt';
  if (typeof description !== 'string') return '"description" is geen tekst';
  if (!isText(category) || !categories.includes(category))
    return `onbekende categorie "${String(category)}"`;
  if (subject !== 'all' && subject !== 'nl' && subject !== 'en')
    return '"subject" moet "all", "nl" of "en" zijn';
  if (!isText(year) || (year !== 'all' && !years.includes(year)))
    return `onbekend leerjaar "${String(year)}"`;
  if (!isText(art)) return '"art" ontbreekt';
  if (!isText(color) || !/^#[0-9a-f]{6}$/i.test(color))
    return '"color" moet een kleur zoals #d9d4ff zijn';
  if (!isTextList(tags)) return '"tags" moet een lijst van woorden zijn';
  const target = readTarget(value.target);
  if (typeof target === 'string') return target;
  return { id, title, description, category, subject, year, target, art, color, tags };
}

export interface AppsResult {
  file: AppsFile;
  /** Problems in Dutch. Tiles with a problem are left out, the others still work. */
  problems: string[];
}

export function readAppsFile(value: unknown): AppsResult {
  const file: AppsFile = { schema: 1, categories: [], years: [], tiles: [] };
  if (!isObject(value) || value.schema !== 1 || !Array.isArray(value.tiles))
    return { file, problems: ['apps.json heeft niet de juiste opbouw.'] };
  if (!isTextList(value.categories) || !isTextList(value.years))
    return { file, problems: ['"categories" en "years" moeten lijsten van woorden zijn.'] };

  file.categories = value.categories;
  file.years = value.years;
  const problems: string[] = [];
  const seen = new Set<string>();
  value.tiles.forEach((item: unknown, index) => {
    const tile = readTile(item, file.categories, file.years);
    const name =
      isObject(item) && isText(item.title) ? `Tegel "${item.title}"` : `Tegel ${index + 1}`;
    if (typeof tile === 'string') problems.push(`${name}: ${tile}.`);
    else if (seen.has(tile.id)) problems.push(`${name}: het id "${tile.id}" bestaat al.`);
    else {
      seen.add(tile.id);
      file.tiles.push(tile);
    }
  });
  return { file, problems };
}
