export type Subject = 'all' | 'nl' | 'en';

export const toolIds = [
  'picker',
  'groups',
  'order',
  'rotate',
  'exam',
  'rubric',
  'lists',
  'board',
  'qr',
  'timer',
  'points',
] as const;
export type ToolId = (typeof toolIds)[number];

export type TileTarget =
  { kind: 'tool'; tool: ToolId } | { kind: 'link'; url: string; newTab: boolean };

export interface Tile {
  id: string;
  title: string;
  description: string;
  category: string;
  subject: Subject;
  /** 'all' or one of AppsFile.years */
  year: string;
  target: TileTarget;
  /** Illustration or icon name */
  art: string;
  /** #rrggbb */
  color: string;
  tags: string[];
}

export interface AppsFile {
  schema: 1;
  categories: string[];
  years: string[];
  tiles: Tile[];
}

export interface TileFilter {
  query: string;
  subject: Subject;
  /** '' means every category */
  category: string;
  /** 'all' means every year */
  year: string;
}

export const noFilter: TileFilter = { query: '', subject: 'all', category: '', year: 'all' };

/** Lower case without accents, so "cafe" finds "Café". */
function plain(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

/** Tiles for one subject or year always include the tiles that apply to all of them. */
export function filterTiles(tiles: Tile[], filter: TileFilter): Tile[] {
  const words = plain(filter.query).split(/\s+/).filter(Boolean);
  return tiles.filter((tile) => {
    if (filter.subject !== 'all' && tile.subject !== 'all' && tile.subject !== filter.subject)
      return false;
    if (filter.year !== 'all' && tile.year !== 'all' && tile.year !== filter.year) return false;
    if (filter.category && tile.category !== filter.category) return false;
    const text = plain(
      [tile.title, tile.description, tile.category, tile.year, ...tile.tags].join(' '),
    );
    return words.every((word) => text.includes(word));
  });
}
