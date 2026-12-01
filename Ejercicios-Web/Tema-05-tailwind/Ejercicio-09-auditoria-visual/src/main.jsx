import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Arranca en oscuro si el sistema lo prefiere; después manda el botón de tema
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.classList.add('dark')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <App />
    </main>
  </StrictMode>,
)
