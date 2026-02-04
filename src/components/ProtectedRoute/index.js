import React from 'react'
import {Route, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

class ProtectedRoute extends React.Component {
  render() {
    const jwtToken = Cookies.get('jwt_token')
    const {component: Component, ...rest} = this.props
    return (
      <Route
        {...rest}
        render={props =>
          jwtToken ? <Component {...props} /> : <Redirect to="/login" />
        }
      />
    )
  }
}

export default ProtectedRoute
