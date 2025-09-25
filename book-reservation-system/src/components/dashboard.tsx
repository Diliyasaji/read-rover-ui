import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut, onAuthStateChanged, type User } from 'firebase/auth'; // Real Firebase
import { auth } from '../firebase/config';
import '../App.css';

const Dashboard: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setCurrentUser(user);
            } else {
                navigate('/login');
            }
        });
        return () => unsubscribe(); 
    }, [navigate]);

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            navigate('/login');
        } catch (error) {
            console.error('Sign out error:', error);
            alert('Failed to sign out. Check console.');
        }
    };

    if (!currentUser) {
        return <div className="dashboard-container"><h1>Loading session...</h1></div>;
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