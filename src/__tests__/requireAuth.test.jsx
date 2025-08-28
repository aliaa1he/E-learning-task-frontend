import { describe, it, expect, beforeEach } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { render, screen } from '@testing-library/react'
import requireAuth from '../auth/withAuth.jsx'

function Dashboard() {
  return <div>Dashboard</div>
}
function Home() {
  return <div>Home</div>
}

const Protected = requireAuth(Dashboard)

describe('requireAuth HOC', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('redirects to home when not authenticated', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Protected />} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText('Home')).toBeInTheDocument()
  })

  it('renders dashboard when authenticated', () => {
    localStorage.setItem('isAuthenticated', 'true')
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Protected />} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })
})


