import './index.css'

const MatchCard = props => {
  const {recentMatchDetails} = props
  const {
    result,
    competingTeam,
    competingTeamLogo,
    matchStatus,
  } = recentMatchDetails

  const className = matchStatus === 'Won' ? 'green' : 'red'

  return (
    <li className="recent-match-card-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="recent-competing-team-logo"
      />
      <p className="recent-competing-team">{competingTeam}</p>
      <p className="result">{result}</p>
      <p className={`${className}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
