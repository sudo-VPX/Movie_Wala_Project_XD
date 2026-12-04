import { useMemo, useState } from 'react'
import './App.css'

const movies = [
  {
    title: 'Dune: Part Two',
    year: 2024,
    genre: 'Sci-Fi',
    runtime: '2h 46m',
    rating: '8.8',
    poster:
      'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    color: '#b4783e',
    description: 'The journey continues across the sands of Arrakis.',
  },
  {
    title: 'Poor Things',
    year: 2023,
    genre: 'Drama',
    runtime: '2h 21m',
    rating: '8.1',
    poster:
      'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg',
    color: '#537b83',
    description: 'A curious new life, seen through curious new eyes.',
  },
  {
    title: 'Oppenheimer',
    year: 2023,
    genre: 'Drama',
    runtime: '3h 00m',
    rating: '8.6',
    poster:
      'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg',
    color: '#af6841',
    description: 'The story of the man who changed the world.',
  },
  {
    title: 'Spider-Man: Across the Spider-Verse',
    year: 2023,
    genre: 'Animation',
    runtime: '2h 20m',
    rating: '8.7',
    poster:
      'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    color: '#7242a2',
    description: 'Miles Morales swings into a universe of possibilities.',
  },
  {
    title: 'The Batman',
    year: 2022,
    genre: 'Action',
    runtime: '2h 56m',
    rating: '7.8',
    poster:
      'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    color: '#8a3d32',
    description: 'A new legend rises in the shadows of Gotham.',
  },
  {
    title: 'Everything Everywhere All at Once',
    year: 2022,
    genre: 'Sci-Fi',
    runtime: '2h 19m',
    rating: '7.8',
    poster:
      'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    color: '#6559aa',
    description: 'One woman. Infinite possibilities.',
  },
  {
    title: 'Past Lives',
    year: 2023,
    genre: 'Romance',
    runtime: '1h 46m',
    rating: '8.0',
    poster:
      'https://image.tmdb.org/t/p/w500/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg',
    color: '#607c81',
    description: 'Some connections are written across a lifetime.',
  },
  {
    title: 'John Wick: Chapter 4',
    year: 2023,
    genre: 'Action',
    runtime: '2h 49m',
    rating: '7.7',
    poster:
      'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
    color: '#395474',
    description: 'The road to freedom is paved in consequences.',
  },
]

const genres = ['All movies', 'Sci-Fi', 'Drama', 'Action', 'Animation', 'Romance']

function App() {
  const [query, setQuery] = useState('')
  const [activeGenre, setActiveGenre] = useState('All movies')

  const filteredMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return movies.filter((movie) => {
      const matchesQuery =
        !normalizedQuery ||
        `${movie.title} ${movie.year} ${movie.genre}`
          .toLowerCase()
          .includes(normalizedQuery)
      const matchesGenre =
        activeGenre === 'All movies' || movie.genre === activeGenre

      return matchesQuery && matchesGenre
    })
  }, [activeGenre, query])

  return (
    <main className="container">
      <h1>🎬 Movie Search</h1>

      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <input
          aria-label="Search movies"
          type="search"
          placeholder="Search for a movie..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="genre-list" aria-label="Filter by genre">
        {genres.map((genre) => (
          <button
            className={`genre-chip${activeGenre === genre ? ' genre-chip-active' : ''}`}
            key={genre}
            type="button"
            aria-pressed={activeGenre === genre}
            onClick={() => setActiveGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      <p className="movie-count" aria-live="polite">
        Showing {filteredMovies.length} {filteredMovies.length === 1 ? 'movie' : 'movies'}
      </p>

      {filteredMovies.length > 0 ? (
        <div className="movie-List">
          {filteredMovies.map((movie) => (
            <article className="movie" key={movie.title}>
              <img
                src={movie.poster}
                alt={`${movie.title} poster`}
                loading="lazy"
                style={{ backgroundColor: movie.color }}
              />
              <h2>{movie.title}</h2>
              <p>⭐ Rating: {movie.rating}</p>
              <p>Year: {movie.year}</p>
              <p>Genre: {movie.genre}</p>
              <p>Runtime: {movie.runtime}</p>
              <p className="movie-description">{movie.description}</p>
            </article>
          ))}
        </div>
      ) : (
        <section className="empty-state" role="status">
          <h2>No movies found</h2>
          <p>Try another title or choose a different genre.</p>
          <button
            className="clear-search"
            type="button"
            onClick={() => {
              setQuery('')
              setActiveGenre('All movies')
            }}
          >
            Clear filters
          </button>
        </section>
      )}
    </main>
  )
}

export default App