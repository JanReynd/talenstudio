import { Icon, type IconName } from '../shared/Icon';
import type { Route } from '../shared/useRoute';
import './Komt.css';

const screens: Record<Exclude<Route, 'werkplek'>, { title: string; icon: IconName; text: string }> =
  {
    klasbord: {
      title: 'Klasbord',
      icon: 'Presentation',
      text: 'Hier komt het bord met timers, lesplanning, QR-code en projectie.',
    },
    klas: {
      title: 'Klasbeheer',
      icon: 'UsersRound',
      text: 'Hier komen de klaslijsten, de groepsmaker, de naamkiezer en de spreekrubric.',
    },
    beheer: {
      title: 'Beheer',
      icon: 'Settings2',
      text: 'Hier komen de back-ups, je eigen tegels en de import uit de eerste versie.',
    },
  };

/** Placeholder for the screens that are built in a later phase. */
export function Komt({ route }: { route: Exclude<Route, 'werkplek'> }) {
  const screen = screens[route];
  return (
    <section class="komt">
      <Icon name={screen.icon} size={44} />
      <h1>{screen.title}</h1>
      <p>{screen.text}</p>
      <p>Dit onderdeel is nog in opbouw. Gebruik voorlopig de eerste versie van Talenstudio.</p>
      <a class="button" href="#/werkplek">
        Naar de werkplek
      </a>
    </section>
  );
}
