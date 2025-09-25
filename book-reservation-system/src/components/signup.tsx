import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/MockAuthContext';
import '../App.css';

const Signup: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const { login } = useAuth(); // We still use login() here to simulate the *creation* of a session that the user would verify later

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        login(email);

        navigate('/login');
    };

    return (
        <div className="auth-container">
            <div className="auth-card signup-card">
                <h2>Create Account</h2>
                <p>Start your journey with us!</p>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimum 6 characters"
                            required
                        />
                    </div>

                    {error && <p style={{ color: '#dc3545', textAlign: 'center', fontSize: '0.9rem' }}>{error}</p>}

                    <button
                        type="submit"
                        className="btn btn-signup"
                    >
                        Register Account
                    </button>
                </form>

                <div className="auth-link">
                    <span>Already have an account? </span>
                    <Link to="/login">Log In here</Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;