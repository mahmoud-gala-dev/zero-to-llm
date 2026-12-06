import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { StoreProvider } from './lib/store.jsx'
import './styles/base.css'
import './styles/lesson.css'

// GitHub Pages 404 fallback hands the deep link back as ?p=/lesson/12
const params = new URLSearchParams(window.location.search)
const redirected = params.get('p')
if (redirected) {
  const clean = redirected.replace(/^\//, '')
  window.history.replaceState(null, '', '/zero-to-llm/' + clean)
}

// نشيل الهيكل العظمي اللي في HTML قبل ما رياكت ترسم
const bootSk = document.getElementById('boot-sk')
if (bootSk) bootSk.remove()

// فشل تحميل أي ملف ديناميكي: إعادة تحميل واحدة فقط (بحارس زمني)
window.addEventListener('vite:preloadError', (e) => {
  const key = 'z2l-chunk-reload'
  const last = Number(sessionStorage.getItem(key) || 0)
  if (Date.now() - last > 15000) {
    e.preventDefault()
    sessionStorage.setItem(key, String(Date.now()))
    window.location.reload()
  }
})

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/zero-to-llm">
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </React.StrictMode>
)
