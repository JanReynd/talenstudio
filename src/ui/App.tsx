import { Komt } from './komt/Komt';
import { Header } from './shared/Header';
import { useRoute } from './shared/useRoute';
import { Werkplek } from './werkplek/Werkplek';

export function App() {
  const route = useRoute();
  return (
    <>
      <Header route={route} />
      <main>{route === 'werkplek' ? <Werkplek /> : <Komt route={route} />}</main>
    </>
  );
}
