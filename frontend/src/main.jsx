import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/jost/latin-400.css'
import '@fontsource/jost/latin-500.css'
import './styles/site.css'
import App from './App'

const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
const root = document.getElementById('root')
if (root.dataset.page === (location.pathname.replace(/\/+$/, '') || '/'))
  hydrateRoot(root, app)
else createRoot(root).render(app)
