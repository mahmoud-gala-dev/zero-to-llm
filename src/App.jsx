import React, { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import GlossaryPage from './components/GlossaryPage.jsx'
import Header from './components/Header.jsx'
import { FontBar } from './components/FontControl.jsx'
import Sidebar from './components/Sidebar.jsx'
import Home from './components/Home.jsx'
import LessonPage from './components/LessonPage.jsx'
import PhasePage from './components/PhasePage.jsx'
import TimelinePage from './components/TimelinePage.jsx'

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
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lesson/:num" element={<LessonPage key={loc.pathname} />} />
            <Route path="/phase/:id" element={<PhasePage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
      <FontBar />
    </div>
  )
}
