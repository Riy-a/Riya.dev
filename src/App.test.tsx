import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('portfolio app', () => {
  it('renders the main portfolio sections', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Riya Singh.' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Systems and applications' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download Resume' })).toHaveAttribute('download', 'Riya_Singh_Resume.pdf')
  })
})
