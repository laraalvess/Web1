import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <App />
    </main>
  </StrictMode>,
)
