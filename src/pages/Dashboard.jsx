import React, { useEffect, useState } from 'react'
import './Dashboard.css'
import { FaTachometerAlt, FaCalendarAlt, FaBook, FaClipboardList, FaChartBar, FaBullhorn, FaBell, FaEnvelope, FaUser } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const [announcements, setAnnouncements] = useState([])
  const [quizzes, setQuizzes] = useState([])
  const [showAllAnnouncements, setShowAllAnnouncements] = useState(false)
  const [showAllQuizzes, setShowAllQuizzes] = useState(false)

  useEffect(() => {
    fetch('http://localhost:3000/api/announcement/getAllannouncement')
      .then(res => res.json())
      .then(data => setAnnouncements(data))
      .catch(() => setAnnouncements([]))
    fetch('http://localhost:3000/api/quizzes/getAllQuizzes')
      .then(res => res.json())
      .then(data => setQuizzes(data))
      .catch(() => setQuizzes([]))
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    navigate('/')
  }

  const handleAnnouncementClick = (id) => {
    navigate(`/announcement/${id}`)
  }
  const handleQuizClick = (id) => {
    navigate(`/quiz/${id}`)
  }

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="logo">E-Learning</div>
        <nav>
          <ul>
            <li className="active"><FaTachometerAlt /> Dashboard</li>
            <li><FaCalendarAlt /> Schedule</li>
            <li><FaBook /> Courses</li>
            <li><FaClipboardList /> Gradebook</li>
            <li><FaChartBar /> Performance</li>
            <li><FaBullhorn /> Announcement</li>
          </ul>
        </nav>
        <button
          className="card-btn logout-btn"
          onClick={handleLogout}
        >
           Logout
        </button>
      </aside>
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div className="welcome">Welcome Student,</div>
          <div className="header-actions">
            <input type="text" placeholder="Search" />
            <button className="icon-btn icon-badge" aria-label="Notifications">
              <FaBell />
              <span className="badge">3</span>
            </button>
            <button className="icon-btn icon-badge" aria-label="Messages">
              <FaEnvelope />
              <span className="badge">5</span>
            </button>
            <button className="icon-btn" aria-label="Profile">
              <FaUser />
            </button>
          </div>
        </div>
        <section className="dashboard-card">
          <div className="card-title">EXAMS TIME</div>
          <div className="card-desc">
            Here we are. Are you ready to fight? Don’t worry, we prepared some tips to be ready for your exams.
            <br /><span style={{ color: '#8e9aad', fontSize: '0.95em' }}>
              “Nothing happens until something moves” - Albert Einstein
            </span>
          </div>
          <button className="card-btn">View exams tips</button>
        </section>
        <div style={{ display: 'flex', gap: 24 }}>
          <section className="dashboard-card" style={{ flex: 2, minHeight: 200 }}>
            <div className="section-header">
              <div className="card-title">Announcements</div>
              {announcements.length > 3 && (
                <button className="see-all-btn" onClick={() => setShowAllAnnouncements(v => !v)}>
                  {showAllAnnouncements ? 'Show less' : 'See all'}
                </button>
              )}
            </div>
            <ul className="dashboard-list announcement-list">
              {announcements.length === 0 && <li>No announcements found.</li>}
              {(showAllAnnouncements ? announcements : announcements.slice(0, 3)).map(a => (
                <li key={a._id} className="dashboard-list-item announcement-item" onClick={() => handleAnnouncementClick(a._id)}>
                  <div className="announcement-avatar">
                    <span className="avatar-circle">{a && a.title && a.title[0] ? a.title[0] : 'A'}</span>
                  </div>
                  <div className="announcement-content">
                    <div className="list-title">{a.title || 'Untitled'}</div>
                    <div className="list-desc">{a && a.content ? a.content.slice(0, 90) : ''}</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="dashboard-card" style={{ flex: 1, minHeight: 200 }}>
            <div className="section-header">
              <div className="card-title">What's due</div>
              {quizzes.length > 3 && (
                <button className="see-all-btn" onClick={() => setShowAllQuizzes(v => !v)}>
                  {showAllQuizzes ? 'Show less' : 'See all'}
                </button>
              )}
            </div>
            <ul className="dashboard-list quiz-list">
              {quizzes.length === 0 && <li>No quizzes found.</li>}
              {(showAllQuizzes ? quizzes : quizzes.slice(0, 3)).map(q => (
                <li key={q._id} className="dashboard-list-item quiz-item" onClick={() => handleQuizClick(q._id)}>
                  <div className="quiz-title">{q.title || q.name || 'Quiz'}</div>
                  <div className="quiz-meta">
                    <div className="quiz-topic">{q.topic || ''}</div>
                  </div>
                  <button className="quiz-action-btn">{q.type === 'assignment' ? 'Solve Assignment' : 'Start Quiz'}</button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Dashboard


