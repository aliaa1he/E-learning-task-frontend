import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AnnouncementDetails from './pages/AnnouncementDetails.jsx'
import QuizDetails from './pages/QuizDetails.jsx'
import requireAuth from './auth/withAuth.jsx'
import LanguageSwitcher from './components/LanguageSwitcher.jsx'

const ProtectedDashboard = requireAuth(Dashboard)
const ProtectedAnnouncement = requireAuth(AnnouncementDetails)
const ProtectedQuiz = requireAuth(QuizDetails)

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<ProtectedDashboard />} />
        <Route path="/announcement/:id" element={<ProtectedAnnouncement />} />
        <Route path="/quiz/:id" element={<ProtectedQuiz />} />
      </Routes>
      <LanguageSwitcher />
    </>
  )
}

export default App
