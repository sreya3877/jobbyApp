import React from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

class JobsRoute extends React.Component {
  state = {
    profile: null,
    jobsList: [],
    isLoading: true,
    searchInput: '',
    selectedEmploymentTypes: [],
    selectedSalaryRange: '',
    profileFetchError: false,
    jobsFetchError: false,
  }

  componentDidMount() {
    this.fetchProfile()
    this.fetchJobs()
  }

  fetchProfile = async () => {
    this.setState({isLoading: true, profileFetchError: false})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {headers: {Authorization: `Bearer ${jwtToken}`}}

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok) {
        this.setState({profile: data.profile_details, isLoading: false})
      } else {
        this.setState({profileFetchError: true, isLoading: false})
      }
    } catch (error) {
      this.setState({profileFetchError: true, isLoading: false})
    }
  }

  fetchJobs = async () => {
    this.setState({isLoading: true, jobsFetchError: false})
    const {searchInput, selectedEmploymentTypes, selectedSalaryRange} =
      this.state
    const jwtToken = Cookies.get('jwt_token')
    const employmentTypeQuery = selectedEmploymentTypes.join(',')
    const url =
      `https://apis.ccbp.in/jobs?employment_type=${employmentTypeQuery}` +
      `&minimum_package=${selectedSalaryRange}&search=${searchInput}`
    const options = {headers: {Authorization: `Bearer ${jwtToken}`}}

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok) {
        this.setState({jobsList: data.jobs, isLoading: false})
      } else {
        this.setState({jobsFetchError: true, isLoading: false})
      }
    } catch (error) {
      this.setState({jobsFetchError: true, isLoading: false})
    }
  }

  onSearchInputChange = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearchClick = () => {
    this.fetchJobs()
  }

  onEmploymentTypeChange = event => {
    const {value, checked} = event.target
    this.setState(
      prevState => {
        const selected = checked
          ? [...prevState.selectedEmploymentTypes, value]
          : prevState.selectedEmploymentTypes.filter(item => item !== value)
        return {selectedEmploymentTypes: selected}
      },
      () => {
        this.fetchJobs()
      },
    )
  }

  onSalaryRangeChange = event => {
    this.setState({selectedSalaryRange: event.target.value}, this.fetchJobs)
  }

  render() {
    const {
      profile,
      jobsList,
      isLoading,
      searchInput,
      profileFetchError,
      jobsFetchError,
    } = this.state
    const {employmentTypesList, salaryRangesList} = this.props

    if (isLoading) {
      return (
        <div className="loader-container" data-testid="loader">
          Loading…
        </div>
      )
    }

    if (profileFetchError) {
      return (
        <div className="failure-view-profile">
          <button type="button" onClick={this.fetchProfile}>
            Retry
          </button>
        </div>
      )
    }

    if (jobsFetchError) {
      return (
        <div className="failure-view-jobs">
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
            role="img"
          />
          <h1 role="heading">Oops! Something Went Wrong</h1>
          <p>We cannot seem to find the page you are looking for</p>
          <button type="button" onClick={this.fetchJobs}>
            Retry
          </button>
        </div>
      )
    }

    // Successful fetch branch:
    return (
      <div className="jobs-route-container">
        <h1>{profile.name}</h1>
        <p>{profile.short_bio}</p>

        <ul className="profile-details-list">
          <li>
            <img src={profile.profile_image_url} alt="profile" />
          </li>
          <li>{profile.name}</li>
        </ul>

        <div className="filters-search">
          <div className="employment-filter">
            <h1>Type of Employment</h1>
            <ul className="employment-types-list">
              {employmentTypesList.map(type => (
                <li key={type.employmentTypeId}>
                  <input
                    type="checkbox"
                    id={type.employmentTypeId}
                    value={type.employmentTypeId}
                    onChange={this.onEmploymentTypeChange}
                  />
                  <label htmlFor={type.employmentTypeId}>{type.label}</label>
                </li>
              ))}
            </ul>
          </div>

          <div className="salary-filter">
            <h1>Salary Range</h1>
            <ul className="salary-ranges-list">
              {salaryRangesList.map(range => (
                <li key={range.salaryRangeId}>
                  <input
                    type="radio"
                    name="salary"
                    id={range.salaryRangeId}
                    value={range.salaryRangeId}
                    onChange={this.onSalaryRangeChange}
                  />
                  <label htmlFor={range.salaryRangeId}>{range.label}</label>
                </li>
              ))}
            </ul>
          </div>

          <div className="search-box">
            <input
              type="search"
              placeholder="Search"
              aria-label="Search Jobs"
              role="searchbox"
              value={searchInput}
              onChange={this.onSearchInputChange}
            />
            <button
              type="button"
              data-testid="searchButton"
              onClick={this.onSearchClick}
            >
              Search
            </button>
          </div>
        </div>

        {jobsList.length === 0 ? (
          <div className="no-jobs">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
              alt="no jobs"
              role="img"
            />
            <h1 role="heading">No Jobs Found</h1>
            <p>We could not find any jobs. Try other filters</p>
          </div>
        ) : (
          <ul className="jobs-list">
            {jobsList.map(job => (
              <li key={job.id}>
                <Link to={`/jobs/${job.id}`}>
                  <img src={job.company_logo_url} alt="company logo" />
                  <h1>{job.title}</h1>
                  <p>{job.rating}</p>
                  <p>{job.location}</p>
                  <p>{job.employment_type}</p>
                  <p>{job.job_description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default withRouter(JobsRoute)
