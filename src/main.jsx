

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

import AOS from 'aos'
import 'aos/dist/aos.css'

import './index.css'
import App from './App.jsx'

AOS.init({
  duration: 800,
  once: true,
  offset: 80,
  easing: 'ease-out-cubic',
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
