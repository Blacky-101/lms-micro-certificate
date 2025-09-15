import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Quiz from './quiz';
import Result from './result';
import Login from './login';
import './App.css';



class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      result: null,
    };
    this.setUser = this.setUser.bind(this);
    this.setResult = this.setResult.bind(this);
    this.handleLogout = this.handleLogout.bind(this);
  }

  setUser(user) {
    this.setState({ user });
  }

  setResult(result) {
    this.setState({ result });
  }

  handleLogout() {
    this.setState({ user: null, result: null });
  }

  render() {
    const { user, result } = this.state;
    return (
      <Router>
        <div className="app-container">
          <header>
            <nav>
              <Link to="/">Home</Link>
              {user && <span>Welcome, {user.name}</span>}
              {user ? (
                <button onClick={this.handleLogout}>Logout</button>
              ) : (
                <Link to="/login">Login</Link>
              )}
            </nav>
          </header>
          <main>
            <Routes>
              <Route path="/login" element={<Login setUser={this.setUser} />} />
              <Route path="/quiz/:quizId" element={<Quiz user={user} setResult={this.setResult} />} />
              <Route path="/result" element={<Result result={result} />} />
            </Routes>
          </main>
        </div>
      </Router>
    );
  }
}

export default App;