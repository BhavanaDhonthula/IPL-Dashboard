import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import './index.css'
import MatchCard from '../MatchCard'
import RenderPieChart from '../RenderPieChart'

class TeamMatches extends Component {
  state = {
    matchDetails: {},
    latestMatchDetails: {},
    recentMatchesDetails: [],
    isLoading: true,
  }

  // #region Sample data

  componentDidMount() {
    this.getMatchDetails()
  }

  getMatchDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches,
    }

    const {latestMatchDetails} = updatedData

    const updatedLatestMatchDetails = {
      umpires: latestMatchDetails.umpires,
      result: latestMatchDetails.result,
      manOfTheMatch: latestMatchDetails.man_of_the_match,
      id: latestMatchDetails.id,
      date: latestMatchDetails.date,
      venue: latestMatchDetails.venue,
      competingTeam: latestMatchDetails.competing_team,
      competingTeamLogo: latestMatchDetails.competing_team_logo,
      firstInnings: latestMatchDetails.first_innings,
      secondInnings: latestMatchDetails.second_innings,
      matchStatus: latestMatchDetails.match_status,
    }

    const {recentMatches} = updatedData

    const updatedRecentMatches = recentMatches.map(eachMatch => ({
      umpires: eachMatch.umpires,
      result: eachMatch.result,
      manOfTheMatch: eachMatch.man_of_the_match,
      id: eachMatch.id,
      date: eachMatch.date,
      venue: eachMatch.venue,
      competingTeam: eachMatch.competing_team,
      competingTeamLogo: eachMatch.competing_team_logo,
      firstInnings: eachMatch.first_innings,
      secondInnings: eachMatch.second_innings,
      matchStatus: eachMatch.match_status,
    }))

    this.setState({
      matchDetails: updatedData,
      latestMatchDetails: updatedLatestMatchDetails,
      recentMatchesDetails: updatedRecentMatches,
      isLoading: false,
    })
  }

  onClickNavigateToHome = () => {
    const {history} = this.props
    history.replace('/')
  }

  render() {
    const {
      isLoading,
      matchDetails,
      latestMatchDetails,
      recentMatchesDetails,
    } = this.state
    const {teamBannerUrl} = matchDetails
    console.log(teamBannerUrl)

    return (
      <>
        <div className="back-btn-container">
          <button
            onClick={this.onClickNavigateToHome}
            type="button"
            className="back-btn"
          >
            Back
          </button>
        </div>
        <div>
          {isLoading ? (
            <div data-testid="loader">
              <Loader type="Oval" color="#ffffff" height={50} width={50} />
            </div>
          ) : (
            <div className="team-matches-container">
              <div className="banner-img-container">
                <img
                  src={teamBannerUrl}
                  alt="team banner"
                  className="team-banner"
                />
              </div>
              <div className="latest-matches-container">
                <p className="latest-matches-text">Latest Matches</p>

                <LatestMatch latestMatchDetails={latestMatchDetails} />
              </div>

              <div className="pie-chart-container">
                <RenderPieChart recentMatchDetails={recentMatchesDetails} />
              </div>

              <ul className="recent-match-cards-container">
                {recentMatchesDetails.map(eachRecentMatch => (
                  <MatchCard
                    recentMatchDetails={eachRecentMatch}
                    key={eachRecentMatch.id}
                  />
                ))}
              </ul>
            </div>
          )}
        </div>
      </>
    )
  }
}

export default TeamMatches
