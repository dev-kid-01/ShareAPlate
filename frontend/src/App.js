import React from 'react';
import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap-css-only/css/bootstrap.min.css';
import 'mdbreact/dist/css/mdb.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { useAuth } from './hooks/auth-hook';
import { AuthContext } from './context/auth-context';
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';

import Home from './screens/Home';
import AboutUs from './screens/AboutUs';
import Dashboard from './screens/Dashboard';
import Donate from './screens/Donate';
import ReqForFood from './screens/ReqForFood';
import ReqViewFood from './screens/ReqViewFood';
import Contributors from './screens/Contributors';
import Contact from './screens/Contact';
import ViewProfile from './screens/ViewProfile';
import EditProfile from './screens/EditProfile';
import Signup from './screens/Signup';
import Login from './screens/Login';
import ResetPassword from './screens/ResetPassword';
import NewPassword from './screens/NewPassword';
import UserRecFood from './screens/UserRecFood';
import DetailUserRecFood from './screens/DetailUserRecFood';
import UserDonFood from './screens/UserDonFood';
import DetailUserDonFood from './screens/DetailUserDonFood';

function App() {
  const { token, login, logout, userId, userName, userEmail, userType } = useAuth();
  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        token,
        userId,
        userName,
        userEmail,
        userType,
        login,
        logout
      }}
    >
      <Router>
        <Switch>
          {/* Public Routes */}
          <Route path="/" exact component={Home} />
          <Route path="/home" exact component={Home} />
          <Route path="/about" exact component={AboutUs} />
          <Route path="/contributors" exact component={Contributors} />
          <Route path="/contact" exact component={Contact} />
          <Route path="/reqforfood" exact component={ReqForFood} />
          <Route path="/food/:foodId/:userId" exact component={ReqViewFood} />

          {/* Auth Routes */}
          <Route
            path="/login"
            exact
            render={() => (isLoggedIn ? <Redirect to="/dashboard" /> : <Login />)}
          />
          <Route
            path="/signup"
            exact
            render={() => (isLoggedIn ? <Redirect to="/dashboard" /> : <Signup />)}
          />
          <Route path="/reset-password" exact component={ResetPassword} />
          <Route path="/reset-password/:token" exact component={NewPassword} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            exact
            render={() => (isLoggedIn ? <Dashboard /> : <Redirect to="/login" />)}
          />
          <Route
            path="/donate"
            exact
            render={() => (isLoggedIn ? <Donate /> : <Redirect to="/login" />)}
          />
          <Route
            path="/userdonfood"
            exact
            render={() => (isLoggedIn ? <UserDonFood /> : <Redirect to="/login" />)}
          />
          <Route
            path="/userrecfood"
            exact
            render={() => (isLoggedIn ? <UserRecFood /> : <Redirect to="/login" />)}
          />
          <Route
            path="/detailuserdonfood/:foodId/:userId"
            exact
            render={() => (isLoggedIn ? <DetailUserDonFood /> : <Redirect to="/login" />)}
          />
          <Route
            path="/detailuserrecfood/:foodId/:userId"
            exact
            render={() => (isLoggedIn ? <DetailUserRecFood /> : <Redirect to="/login" />)}
          />
          <Route
            path="/viewprofile"
            exact
            render={() => (isLoggedIn ? <ViewProfile /> : <Redirect to="/login" />)}
          />
          <Route
            path="/editprofile"
            exact
            render={() => (isLoggedIn ? <EditProfile /> : <Redirect to="/login" />)}
          />

          {/* Fallback */}
          <Redirect to="/" />
        </Switch>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
