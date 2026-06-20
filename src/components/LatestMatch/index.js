import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props

  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchDetails

  return (
    <div className="latest-match-details-container">
      <div className="team-details-container">
        <div className="team-details">
          <p className="team-name">{competingTeam}</p>
          <p className="date">{date}</p>
          <p className="venue">{venue}</p>
          <p className="status">{result}</p>
        </div>
      </div>
      <div className="competing-team-logo-container">
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="competing-team-logo"
        />
      </div>
      <div className="innings-details-container">
        <h1 className="sub-heading">First Innings</h1>
        <p className="innings-details">{firstInnings}</p>
        <h1 className="sub-heading">Second Innings</h1>
        <p className="innings-details">{secondInnings}</p>
        <h1 className="sub-heading">Man Of The Match</h1>
        <p className="innings-details">{manOfTheMatch}</p>
        <h1 className="sub-heading">Umpires</h1>
        <p className="innings-details">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
