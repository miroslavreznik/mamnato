import { createRoot } from 'react-dom/client';
import ThemeToggle from './components/ui/ThemeToggle';

// Text, příklady i navigace fungují bez JS a bez načtení uloženého plánu.
createRoot(document.getElementById('theme')!).render(<ThemeToggle />);
