import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;
// Si el HTML viene pre-renderizado (Google y las IA ya ven el texto), React lo "hidrata";
// si no, lo pinta desde cero.
if (container.hasChildNodes()) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
