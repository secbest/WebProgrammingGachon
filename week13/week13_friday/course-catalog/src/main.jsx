import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { SavedProvider } from './SavedContext.jsx'
import './styles.css'

// HashRouter so the built demo also works when index.html is opened from disk or a static host.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <SavedProvider>
        <App />
      </SavedProvider>
    </HashRouter>
  </StrictMode>,
)
