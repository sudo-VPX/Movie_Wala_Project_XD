import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  it('renders the movie search page and initial movie collection', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /Movie Search/ })).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: 'Search movies' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dune: Part Two' })).toBeInTheDocument()
    expect(screen.getByText(/Showing\s+8\s+movies/)).toBeInTheDocument()
  })

  it('filters movies by search and genre', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByRole('searchbox', { name: 'Search movies' }), 'Dune')
    expect(screen.getByRole('heading', { name: 'Dune: Part Two' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Poor Things' })).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox', { name: 'Search movies' }))
    await user.click(screen.getByRole('button', { name: 'Action' }))
    expect(screen.getByRole('heading', { name: 'The Batman' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Dune: Part Two' })).not.toBeInTheDocument()
  })

  it('shows an empty state and clears filters', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByRole('searchbox', { name: 'Search movies' }), 'unreleased title')
    expect(screen.getByRole('status')).toHaveTextContent('No movies found')

    await user.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(screen.getByRole('heading', { name: 'Dune: Part Two' })).toBeInTheDocument()
  })
})
