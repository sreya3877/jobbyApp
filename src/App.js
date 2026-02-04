import React from 'react'
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from 'react-router-dom'
import Cookies from 'js-cookie'

import Header from './components/Header'
import LoginRoute from './components/LoginRoute'
import HomeRoute from './components/HomeRoute'
import JobsRoute from './components/JobsRoute'
import JobItemDetailsRoute from './components/JobItemDetailsRoute'
import NotFoundRoute from './components/NotFoundRoute'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

class App extends React.Component {
  render() {
    const jwtToken = Cookies.get('jwt_token')
    return (
      <Router>
        {jwtToken && <Header />}
        <Switch>
          <Route
            exact
            path="/login"
            render={() => (jwtToken ? <Redirect to="/" /> : <LoginRoute />)}
          />
          <ProtectedRoute exact path="/" component={HomeRoute} />
          <ProtectedRoute
            exact
            path="/jobs"
            component={() => (
              <JobsRoute
                employmentTypesList={employmentTypesList}
                salaryRangesList={salaryRangesList}
              />
            )}
          />
          <ProtectedRoute
            exact
            path="/jobs/:id"
            component={JobItemDetailsRoute}
          />
          <Route exact path="/not-found" component={NotFoundRoute} />
          <Route render={() => <Redirect to="/not-found" />} />
        </Switch>
      </Router>
    )
  }
}

export default App
