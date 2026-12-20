import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>

// Dev serves an empty #root (prerender only runs on build), so hydrating there
// just produces mismatch warnings. Production always has prerendered markup.
// hydrateRoot takes children, createRoot takes them via .render().
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
