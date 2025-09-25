import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';
import { useAuth } from '../context/MockAuthContext';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const { login } = useAuth();

    const MOCK_PASSWORD = 'uniqueTestKey123';

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (email === 'password@gmail.com' && password === MOCK_PASSWORD) {
            login(email);
            navigate('/dashboard');
        } else {
            setError(`Invalid credentials. Try using any email and "${MOCK_PASSWORD}".`);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card login-card">
                <h2>Welcome Back</h2>
                <p>Sign in to continue</p>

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
                            placeholder={`Use: ${MOCK_PASSWORD}`}
                            required
                        />
                    </div>

                    {error && <p style={{ color: '#dc3545', textAlign: 'center', fontSize: '0.9rem' }}>{error}</p>}

                    <button
                        type="submit"
                        className="btn btn-login"
                    >
                        Sign In
                    </button>
                </form>

                <div className="auth-link">
                    <span>Don't have an account? </span>
                    <Link to="/signup">Sign Up here</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;