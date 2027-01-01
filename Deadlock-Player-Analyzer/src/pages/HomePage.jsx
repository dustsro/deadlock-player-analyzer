import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './HomePage.css'

export function HomePage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    const playerName = searchTerm.trim() || 'Example Player'
    navigate(`/player?name=${encodeURIComponent(playerName)}`)
  }

  return (
    <main className="home-page">
      <section className="home-search" aria-labelledby="home-title">
        <h1 id="home-title">Deadlock Player Analytic</h1>
        <form className="player-search" onSubmit={handleSearch}>
          <svg
            className="player-search__icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <label className="visually-hidden" htmlFor="home-player-search">
            Search for a player
          </label>
          <input
            id="home-player-search"
            type="search"
            name="player"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by player name or Steam ID"
            autoComplete="off"
          />
          <button className="player-search__submit" type="submit">
            <kbd className="player-search__hint">ENTER</kbd>
          </button>
        </form>
      </section>
    </main>
  )
}