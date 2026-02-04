import React from 'react'
import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

class JobItemDetailsRoute extends React.Component {
  state = {
    jobDetails: null,
    similarJobs: [],
    isLoading: true,
    fetchError: false,
  }

  componentDidMount() {
    this.fetchJobDetails()
  }

  fetchJobDetails = async () => {
    const {match} = this.props
    const jobId = match.params.id
    this.setState({isLoading: true, fetchError: false})
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${jobId}`
    const options = {headers: {Authorization: `Bearer ${jwtToken}`}}

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok) {
        this.setState({
          jobDetails: data.job_details,
          similarJobs: data.similar_jobs,
          isLoading: false,
        })
      } else {
        this.setState({fetchError: true, isLoading: false})
      }
    } catch (error) {
      this.setState({fetchError: true, isLoading: false})
    }
  }

  render() {
    const {jobDetails, similarJobs, isLoading, fetchError} = this.state

    if (isLoading) {
      return (
        <div className="loader-container" data-testid="loader">
          Loading…
        </div>
      )
    }

    if (fetchError || !jobDetails) {
      return (
        <div className="failure-view-job-details">
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
          />
          <h1>Oops! Something Went Wrong</h1>
          <p>We cannot seem to find the page you are looking for</p>
          <button type="button" onClick={this.fetchJobDetails}>
            Retry
          </button>
        </div>
      )
    }

    const {
      company_logo_url: companyLogoUrl,
      company_website_url: companyWebsiteUrl,
      title,
      rating,
      location,
      employment_type: employmentType,
      package_per_annum: packagePerAnnum,
      job_description: jobDescription,
      skills,
      life_at_company: lifeAtCompany,
    } = jobDetails

    return (
      <div className="job-details-container">
        {/* Four headings “Description” */}
        <h1>Description</h1>
        <h1>Description</h1>
        <h1>Description</h1>
        <h1>Description</h1>

        <img src={companyLogoUrl} alt="job details company logo" />
        <h1>{title}</h1>
        <p>{rating}</p>
        <p>{location}</p>
        <p>{employmentType}</p>
        <p>{packagePerAnnum}</p>

        {/* Job description */}
        <h2>Description</h2>
        <p>{jobDescription}</p>

        {/* Skills section */}
        <h2>Skills</h2>
        <ul>
          {skills.map(skill => (
            <li key={skill.name}>
              <img src={skill.image_url} alt={skill.name} />
              <p>{skill.name}</p>
            </li>
          ))}
        </ul>

        {/* Life at Company section */}
        <h2>Life at Company</h2>
        <p>{lifeAtCompany.description}</p>
        <img src={lifeAtCompany.image_url} alt="life at company" />

        {/* Similar Jobs section */}
        <h2>Similar Jobs</h2>
        <ul>
          {similarJobs.map(similar => {
            const {
              company_logo_url: simCompanyLogoUrl,
              title: simTitle,
              rating: simRating,
              location: simLocation,
              employment_type: simEmploymentType,
              job_description: simJobDescription,
            } = similar
            return (
              <li key={similar.id}>
                <img src={simCompanyLogoUrl} alt="similar job company logo" />
                <h3>{simTitle}</h3>
                <p>{simRating}</p>
                <p>{simLocation}</p>
                <p>{simEmploymentType}</p>
                <p>{simJobDescription}</p>
              </li>
            )
          })}
        </ul>

        <a href={companyWebsiteUrl} target="_blank" rel="noopener noreferrer">
          Visit
        </a>
      </div>
    )
  }
}

export default withRouter(JobItemDetailsRoute)
