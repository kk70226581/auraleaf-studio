import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/jost/latin-400.css'
import '@fontsource/jost/latin-500.css'
import './styles/site.css'
import './styles/cover.css'
import './styles/services.css'
import './styles/showcase.css'
import './styles/studio.css'
import './styles/projects.css'
import './styles/navigation.css'
import './styles/edition.css'
import './styles/footer.css'
import './styles/artwork.css'
import './styles/info.css'
import './styles/motion.css'
import './styles/studio-offer.css'
import './styles/flow.css'
import './styles/context.css'
import './styles/films.css'
import App from './App'

const Router = location.protocol === 'file:' ? HashRouter : BrowserRouter
const app = (
  <Router>
    <App />
  </Router>
)
const root = document.getElementById('root')
// Static HTML contains the default gallery, journal and brief. Shared links
// can open a different selection, which needs its own initial render.
const params = new URLSearchParams(location.search)
const customView =
  location.hash.startsWith('#story-') ||
  (location.pathname === '/' && params.has('slide')) ||
  [
    'plan',
    'timing',
    'view',
    'type',
    'q',
    'saved',
    'service',
    'offering',
    'project',
    'item',
  ].some((key) => params.has(key))
if (
  !customView &&
  root.dataset.page === (location.pathname.replace(/\/+$/, '') || '/')
)
  hydrateRoot(root, app)
else createRoot(root).render(app)
