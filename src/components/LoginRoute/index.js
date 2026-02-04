import React from 'react'
import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

class LoginRoute extends React.Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const {history} = this.props

    if (username.trim() === '' || password.trim() === '') {
      this.setState({errorMsg: 'Username or password is invalid'})
      return
    }

    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, {expires: 30})
        history.replace('/')
      } else {
        this.setState({errorMsg: data.error_msg})
      }
    } catch (error) {
      this.setState({errorMsg: 'Something went wrong. Please try again.'})
    }
  }

  render() {
    const {username, password, errorMsg} = this.state
    return (
      <div className="login-route-container">
        <form className="login-form" onSubmit={this.submitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
          />
          <label htmlFor="username">USERNAME</label>
          <input
            id="username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={this.onChangeUsername}
          />
          <label htmlFor="password">PASSWORD</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={this.onChangePassword}
          />
          <button type="submit">Login</button>
          {errorMsg && (
            <p className="error-message" role="alert">
              {errorMsg}
            </p>
          )}
        </form>
      </div>
    )
  }
}

export default withRouter(LoginRoute)
