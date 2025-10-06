import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { UserProvider } from './context/UserContext'
import { TranscriptProvider } from './context/TranscriptContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import TranscriptPage from './pages/TranscriptPage'
import ArchivePage from './pages/ArchivePage'
import PricingPage from './pages/PricingPage'

function App() {
  return (
    <UserProvider>
      <TranscriptProvider>
        <div className="min-h-screen bg-bg text-text">
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/transcript/:id" element={<TranscriptPage />} />
              <Route path="/archive" element={<ArchivePage />} />
              <Route path="/pricing" element={<PricingPage />} />
            </Routes>
          </Layout>
        </div>
      </TranscriptProvider>
    </UserProvider>
  )
}

export default App