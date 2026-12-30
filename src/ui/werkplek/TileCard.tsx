import type { Tile } from '../../domain/tiles';
import { illustrations } from '../shared/art';
import { Icon, isIcon } from '../shared/Icon';
import './TileCard.css';

function Art({ name }: { name: string }) {
  const url = illustrations.get(name);
  if (url) return <img src={url} alt="" />;
  return <Icon name={isIcon(name) ? name : 'LayoutGrid'} size={56} />;
}

const subjects = { all: '', nl: 'NL', en: 'EN' };

export function TileCard({ tile }: { tile: Tile }) {
  const { target } = tile;
  const details = [subjects[tile.subject], tile.year === 'all' ? '' : tile.year].filter(Boolean);
  const body = (
    <>
      <div class="tile-art" style={{ backgroundColor: tile.color }}>
        <Art name={tile.art} />
      </div>
      <div class="tile-text">
        <h3>
          {tile.title}
          {target.kind === 'link' && <Icon name="ArrowUpRight" />}
        </h3>
        <p>{tile.description}</p>
        <div class="tile-foot">
          <span class="tag">{target.kind === 'link' ? tile.category : 'In opbouw'}</span>
          {details.join(' · ')}
        </div>
      </div>
    </>
  );

  // The tools themselves are built in phases 5 and 6.
  if (target.kind === 'tool') return <article class="tile tile-later">{body}</article>;
  return (
    <article class="tile">
      <a href={target.url} target={target.newTab ? '_blank' : undefined} rel="noopener">
        {body}
      </a>
    </article>
  );
}
