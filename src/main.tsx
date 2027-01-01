import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ErrorBoundary from './components/ui/ErrorBoundary.tsx'
import { bootstrapSharedState } from './store/shareLink'

// Sdílený přehled z odkazu zpracujeme jednou před renderem. Kdyby byl odkaz
// poškozený, nesmí to shodit celý start aplikace.
try {
  bootstrapSharedState()
} catch (e) {
  console.error('Nepodařilo se načíst sdílený přehled z odkazu:', e)
}

// Odkazy z příkladů nesou jen volbu průvodce. Po obnovení už ji neopakujeme.
const url = new URL(window.location.href);
const start = url.searchParams.get('start');
if (start !== null) {
  url.searchParams.delete('start');
  window.history.replaceState(window.history.state, '', url);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App start={start} />
    </ErrorBoundary>
  </StrictMode>,
)
