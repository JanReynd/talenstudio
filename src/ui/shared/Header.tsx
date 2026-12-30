import logo from '../../assets/logo.png';
import { Icon, type IconName } from './Icon';
import type { Route } from './useRoute';
import './Header.css';

const items: { route: Route; label: string; icon: IconName }[] = [
  { route: 'werkplek', label: 'Werkplek', icon: 'LayoutGrid' },
  { route: 'klasbord', label: 'Klasbord', icon: 'Presentation' },
  { route: 'klas', label: 'Klasbeheer', icon: 'UsersRound' },
  { route: 'beheer', label: 'Beheer', icon: 'Settings2' },
];

export function Header({ route }: { route: Route }) {
  return (
    <header class="header">
      <div class="header-inner">
        <a class="header-logo" href="#/werkplek">
          <img src={logo} width="468" height="74" alt="Mariagaarde secundair" />
        </a>
        <nav aria-label="Hoofdnavigatie">
          {items.map((item) => (
            <a
              key={item.route}
              href={`#/${item.route}`}
              aria-current={item.route === route ? 'page' : undefined}
            >
              <Icon name={item.icon} />
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
