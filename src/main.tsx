import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.scss';


const root = document.getElementById('root');

if (!root) {
  throw new Error('В index.html отсутствует элемент #root');
}

createRoot(root).render(<App />);