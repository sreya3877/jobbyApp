// src/components/HomeRoute/index.js
import React from 'react'
import {Link} from 'react-router-dom'

class HomeRoute extends React.Component {
  render() {
    return (
      <div className="home-route-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="home-logo"
        />
        <h1>Find The Job That Fits Your Life</h1>
        <p>
          Millions of people are searching for jobs, maybe you are one of them
        </p>
        <Link to="/jobs">
          <button type="button">Find Jobs</button>
        </Link>
      </div>
    )
  }
}

export default HomeRoute
