import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import './App.css';
import Dashboard from './components/dashboard';
import Login from './components/login';
import Signup from './components/signup';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={
          <div className="auth-container">
            <div className="auth-card" style={{ textAlign: 'center' }}>
              <h2>404 - Not Found</h2>
              <p>The page you are looking for does not exist.</p>
              <div className="auth-link"><Link to="/login">Go to Login</Link></div>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
};

export default App;