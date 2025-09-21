// src/pages/Auth.tsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // This function doesn't check the password. It just saves the email.
  const handleMockLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email) {
      alert('Please enter an email address.');
      return;
    }

    // Save the entered email to the browser's local storage
    localStorage.setItem('soulsync-user-email', email);

    // Redirect to the profile page
    navigate('/profile');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%)' }}>
      <div style={{ width: '400px', padding: '40px', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#004d40' }}>Proceed to Profile</h2>
        <p style={{textAlign: 'center', color: '#555', marginTop: '-20px', marginBottom: '30px'}}>Enter any email and password to continue.</p>
        
        <form onSubmit={handleMockLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }}
              required
            />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }}
              required
            />
          </div>
          <button type="submit" className="interactive-button" style={{ width: '100%', padding: '15px' }}>
            View My Profile
          </button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Link to="/" style={{ color: '#00796b', textDecoration: 'none' }}>Back to Home</Link>
        </div>
      </div>
    </div>
  );
}