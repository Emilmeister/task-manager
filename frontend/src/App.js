import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Switch, Route, Link, useHistory } from 'react-router-dom';
import './App.css';
import AuthService from './services/auth.service';
import Login from './components/Login';
import Register from './components/Register';
import TaskList from './components/TaskList';
import TaskDetail from './components/TaskDetail';
import CreateTask from './components/CreateTask';
import EditTask from './components/EditTask';
import Profile from './components/Profile';

function App() {
  const [currentUser, setCurrentUser] = useState(undefined);
  const history = useHistory();

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const logout = () => {
    AuthService.logout();
    setCurrentUser(undefined);
    history.push('/login');
  };

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="container">
            <Link to="/" className="navbar-brand">Task Manager</Link>
            <div className="navbar-nav">
              {currentUser ? (
                <>
                  <Link to="/tasks" className="nav-link">Tasks</Link>
                  <Link to="/profile" className="nav-link">Profile</Link>
                  <button onClick={logout} className="btn btn-link nav-link">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-link">Login</Link>
                  <Link to="/register" className="nav-link">Register</Link>
                </>
              )}
            </div>
          </div>
        </nav>

        <div className="container mt-3">
          <Switch>
            <Route exact path={["/", "/login"]} component={Login} />
            <Route exact path="/register" component={Register} />
            <Route exact path="/tasks" component={TaskList} />
            <Route exact path="/tasks/new" component={CreateTask} />
            <Route exact path="/tasks/:id" component={TaskDetail} />
            <Route exact path="/tasks/:id/edit" component={EditTask} />
            <Route exact path="/profile" component={Profile} />
          </Switch>
        </div>
      </div>
    </Router>
  );
}

export default App;