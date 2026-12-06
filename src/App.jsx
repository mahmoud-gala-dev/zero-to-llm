import React, { Suspense, lazy, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import { FontBar } from './components/FontControl.jsx'
import Sidebar from './components/Sidebar.jsx'
import Home from './components/Home.jsx'
import LessonPage from './components/LessonPage.jsx'
import PhasePage from './components/PhasePage.jsx'
import SettingsPage from './components/SettingsPage.jsx'
import { SkeletonPage } from './components/Skeleton.jsx'

// صفحات قليلة الزيارة: بتتحمّل في ملف منفصل، فالهيكل العظمي بيظهر بدل شاشة فاضية
// لو الملف المطلوب اتشال من السيرفر (نشر جديد)، نعيد تحميل الصفحة مرة واحدة بس عشان ناخد النسخة الجديدة
function lazyWithReload(loader) {
  return lazy(() =>
    loader().catch((err) => {
      const key = 'z2l-chunk-reload'
      const last = Number(sessionStorage.getItem(key) || 0)
      if (Date.now() - last > 15000) {
        sessionStorage.setItem(key, String(Date.now()))
        window.location.reload()
        return new Promise(() => {})
      }
      throw err
    })
  )
}
const TimelinePage = lazyWithReload(() => import('./components/TimelinePage.jsx'))
const GlossaryPage = lazyWithReload(() => import('./components/GlossaryPage.jsx'))

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const loc = useLocation()

  return (
    <div className="app-shell">
      <Header onToggleSidebar={() => setSidebarOpen((o) => !o)} />
      <div className="body-grid">
        <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
        {sidebarOpen ? <div className="scrim show" onClick={() => setSidebarOpen(false)} aria-hidden="true" /> : null}
        <main className="main">
          <Suspense fallback={<SkeletonPage />}>
            <div className="route-stage" key={loc.pathname}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/lesson/:num" element={<LessonPage key={loc.pathname} />} />
                <Route path="/phase/:id" element={<PhasePage />} />
                <Route path="/timeline" element={<TimelinePage />} />
                <Route path="/glossary" element={<GlossaryPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </div>
          </Suspense>
        </main>
      </div>
      <FontBar />
    </div>
  )
}
