import './HomePage.css'
import remImage from '../assets/Rem.png'

export function HomePage() {
  return (
    <main className="home-page">
      <button className="rem" type="button" aria-label="Rem" title="Rem">
        <img src={remImage} alt="" />
      </button>
      <section className="home-search" aria-labelledby="home-title">

        <h1 id="home-title">Deadlock Player Analytic</h1>

        <label className="player-search">
          <svg
            className="player-search__icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <span className="visually-hidden">Search for a player</span>
          <input
            type="search"
            name="player"
            placeholder="Search by player name or Steam ID"
            autoComplete="off"
          />
          <kbd className="player-search__hint">ENTER</kbd>
        </label>
      </section>
    </main>
  )
}