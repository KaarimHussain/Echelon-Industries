import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { InitialDataContext, type InitialData } from './lib/initial-data'

const root = document.getElementById('root')!
const path = window.location.pathname.replace(/(.)\/$/, '$1')
// The build writes the page address on the root element. See scripts/prerender.mjs.
// Old /products?category= links open a different page from the one in the HTML.
const isOldProductLink = path === '/products' && new URLSearchParams(window.location.search).has('category')
const isPrerendered = root.dataset.path === path && !isOldProductLink

const stored = document.getElementById('initial-data')?.textContent
const initialData: InitialData = isPrerendered && stored ? JSON.parse(stored) : {}

const app = (
  <StrictMode>
    <InitialDataContext value={initialData}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </InitialDataContext>
  </StrictMode>
)

if (isPrerendered) {
  hydrateRoot(root, app)
} else {
  // Another page's HTML was served for this address, so drop it and its search tags.
  root.replaceChildren()
  document.head
    .querySelectorAll('title, link[rel="canonical"], meta[name="description"], meta[name="robots"], meta[name^="twitter:"], meta[property^="og:"], meta[property^="article:"]')
    .forEach((tag) => tag.remove())
  createRoot(root).render(app)
}
