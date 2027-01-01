import { Link, useSearchParams } from 'react-router-dom'
import './PlayerPage.css'

//Need to add a way stats are read in!!
const recentMatches = [
  { hero: 'Infernus', result: 'Victory', kda: '18 / 5 / 12', duration: '32:14' },
  { hero: 'Wraith', result: 'Defeat', kda: '12 / 8 / 9', duration: '28:47' },
  { hero: 'Seven', result: 'Victory', kda: '21 / 6 / 14', duration: '35:02' },
  { hero: 'Abrams', result: 'Victory', kda: '10 / 4 / 16', duration: '26:31' },
]

const playerStats = [
  { label: 'Win rate', value: '62.5%', detail: 'Last 20 matches' },
  { label: 'Matches played', value: '128', detail: 'All time' },
  { label: 'Average K / D / A', value: '2.4 / 1.2 / 7.8', detail: 'Per match' },
  { label: 'Average souls', value: '31.6k', detail: 'Per match' },
]

export function PlayerPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const playerName = searchParams.get('name') || 'Example Player'

  function handleSearch(event) {
    event.preventDefault()
    const submittedName = new FormData(event.currentTarget).get('player')
    const name =
      typeof submittedName === 'string' ? submittedName.trim() : ''
    setSearchParams({ name: name || 'Example Player' })
  }

  return (
    <main className="player-page">
      <div className="player-page__controls">
        <Link className="player-page__home-link" to="/">
          <span aria-hidden="true">←</span> Home
        </Link>
        <form
          key={playerName}
          className="player-page__search"
          onSubmit={handleSearch}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <label className="visually-hidden" htmlFor="profile-player-search">
            Search for a player
          </label>
          <input
            id="profile-player-search"
            name="player"
            type="search"
            defaultValue={playerName}
            placeholder="Search by player name or Steam ID"
            autoComplete="off"
          />
          <button type="submit" aria-label="Search">
            <kbd>ENTER</kbd>
          </button>
        </form>
      </div>

      <div className="player-page__content">
        <section className="player-profile" aria-labelledby="player-name">
          <div className="player-profile__avatar" aria-hidden="true">
            {playerName.slice(0, 1).toUpperCase()}
          </div>
          <div className="player-profile__identity">
            <p className="player-profile__eyebrow">PLAYER PROFILE</p>
            <h1 id="player-name">{playerName}</h1>
            <p className="player-profile__id">Steam ID: 76561198000000000</p>
          </div>
          <div className="player-profile__rank-display">
            <div
              className="player-profile__rank-image"
              role="img"
              aria-label="Example rank image placeholder"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
                <circle cx="9" cy="10" r="1.5" />
                <path d="m5 17 4-4 3 3 2-2 5 4" />
              </svg>
            </div>
            <span className="player-profile__rank">Example Rank</span>
          </div>
        </section>

        <section className="player-stats" aria-label="Player statistics">
          {playerStats.map((stat) => (
            <article className="player-stat" key={stat.label}>
              <p>{stat.label}</p>
              <strong>{stat.value}</strong>
              <span>{stat.detail}</span>
            </article>
          ))}
        </section>

        <section className="recent-matches" aria-labelledby="recent-matches-title">
          <div className="recent-matches__heading">
            <div>
              <p className="player-profile__eyebrow">PERFORMANCE</p>
              <h2 id="recent-matches-title">Recent matches</h2>
            </div>
            <span>Last 4 matches</span>
          </div>
          <div className="recent-matches__table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Hero</th>
                  <th scope="col">Result</th>
                  <th scope="col">K / D / A</th>
                  <th scope="col">Duration</th>
                </tr>
              </thead>
              <tbody>
                {recentMatches.map((match) => (
                  <tr key={`${match.hero}-${match.duration}`}>
                    <td>
                      <span className="recent-match__hero">
                        <span
                          className="recent-match__hero-placeholder"
                          aria-hidden="true"
                        >
                          <svg viewBox="0 0 24 24">
                            <rect
                              x="3.5"
                              y="4.5"
                              width="17"
                              height="15"
                              rx="2"
                            />
                            <circle cx="9" cy="10" r="1.5" />
                            <path d="m5 17 4-4 3 3 2-2 5 4" />
                          </svg>
                        </span>
                        {match.hero}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`match-result match-result--${match.result.toLowerCase()}`}
                      >
                        {match.result}
                      </span>
                    </td>
                    <td>{match.kda}</td>
                    <td>{match.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}