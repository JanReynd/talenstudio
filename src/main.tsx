import '@fontsource-variable/rubik/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import { render } from 'preact';
import { App } from './ui/App';

render(<App />, document.getElementById('app')!);
