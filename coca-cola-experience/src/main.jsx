import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Remove StrictMode to prevent double-mounting effects with GSAP
createRoot(document.getElementById('root')).render(
  <App />
)
