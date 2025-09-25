import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import { useAuth } from '../context/MockAuthContext';

const Dashboard: React.FC = () => {
    const { currentUser, signOut } = useAuth(); 
    const navigate = useNavigate();

    const handleSignOut = () => {
        signOut();
        navigate('/login');
    };

    if (!currentUser) {
        navigate('/login');
        return <div className="dashboard-container"><h1>Redirecting...</h1></div>;
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-card">
                <h1>Welcome, {currentUser.email}!</h1>

                <div className="dashboard-info">
                    <p>You've successfully logged in. This is your private area.</p>
                    <p>
                        Logged in as:
                        <strong>{currentUser.email}</strong>
                    </p>
                    <p>
                        User ID:
                        <strong>{currentUser.uid}</strong>
                    </p>
                </div>

                <button
                    onClick={handleSignOut}
                    className="btn btn-logout"
                >
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default Dashboard;