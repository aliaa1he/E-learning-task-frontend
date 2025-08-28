import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import '../i18n'
import Home from '../pages/Home.jsx'

describe('Home', () => {
  it('renders translated title', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )
    expect(screen.getByText(/Transform Your Learning Journey|طوّر رحلتك التعليمية/i)).toBeInTheDocument()
  })
})


