// src/pages/Profile.tsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const friends = [
  { name: 'Rohan Sharma', avatar: 'https://i.pravatar.cc/150?img=1' },
  { name: 'Priya Patel', avatar: 'https://i.pravatar.cc/150?img=2' },
  { name: 'Amit Singh', avatar: 'https://i.pravatar.cc/150?img=3' },
];

export default function ProfilePage() {
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    // Get the saved email from the browser's local storage
    const savedEmail = localStorage.getItem('soulsync-user-email');
    if (savedEmail) {
      setUserEmail(savedEmail);
    }
  }, []);

  // Show a message if no email was found (user hasn't "logged in")
  if (!userEmail) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
        <h1>No Profile Found</h1>
        <p>Please go back to the login page to enter your details.</p>
        <Link to="/login" className="interactive-button">Go to Login</Link>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f0f4f8', minHeight: '100vh', padding: '40px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
          <img src={'"C:\Users\Abhinav\Downloads\WhatsApp Image 2025-09-19 at 16.25.24_9d899938.jpg"' + userEmail} alt="User Avatar" style={{ width: '100px', height: '100px', borderRadius: '50%', marginRight: '30px' }} />
          <div>
            <h1 style={{ margin: 0, color: '#004d40' }}>Demo User</h1>
            <p style={{ margin: '5px 0 0 0', color: '#00796b' }}>Academic Year: 3rd Year</p>
            {/* Display the email from local storage */}
            <p style={{ margin: '5px 0 0 0', color: '#555' }}>{userEmail}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          <div>
            <div className="feature-card">
              <h3>Privacy Settings</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label>Show my profile to others</label>
                <input type="checkbox" defaultChecked style={{ transform: 'scale(1.5)' }} />
              </div>
            </div>
            <div className="feature-card" style={{ marginTop: '30px', textAlign: 'center' }}>
              <h3 style={{ color: '#004d40' }}>Quote of the Day</h3>
              <p style={{ fontStyle: 'italic', fontSize: '1.1rem', color: '#00796b' }}>"The journey of a thousand miles begins with a single step."</p>
            </div>
          </div>

          <div className="feature-card">
            <h3>Connect with Friends</h3>
            {friends.map(friend => (
              <div key={friend.name} style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <img src={friend.avatar} alt={friend.name} style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '15px' }} />
                <span>{friend.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link to="/" className="interactive-button-secondary">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}