import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { ThemeProvider } from './contexts/ThemeContext'

// Remove a tela inicial estática assim que o React assume
const boot = document.getElementById('boot')
if (boot) requestAnimationFrame(() => { boot.style.opacity = '0'; setTimeout(() => boot.remove(), 400) })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
