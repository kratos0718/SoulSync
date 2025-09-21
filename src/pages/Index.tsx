// src/pages/Index.tsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const motivationalQuotes = [
  "The first step towards getting somewhere is to decide you're not going to stay where you are.",
  "It does not matter how slowly you go as long as you do not stop.",
  "Your present circumstances don't determine where you can go; they merely determine where you start.",
  "Believe you can and you're halfway there.",
  "The secret of getting ahead is getting started."
];

export default function IndexPage() {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    setQuote(motivationalQuotes[randomIndex]);
  }, []);

  return (
    <div style={{
      background: 'linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%)',
      minHeight: '100vh',
      fontFamily: 'sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px',
      boxSizing: 'border-box'
    }}>
      
      <header style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 5%', marginBottom: '20px' }}>
        <h2 style={{ color: '#004d40' }}>SoulSync ❤️</h2>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link to="/profile" className="interactive-button-secondary">Profile</Link>
          <Link to="/login" className="interactive-button">Sign In</Link>
        </div>
      </header>
      
      <main style={{ textAlign: 'center', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 className="fade-in-title" style={{
          fontSize: '8rem',
          fontWeight: 'bold',
          color: '#004d40',
          textShadow: '3px 3px 5px rgba(0,0,0,0.1)'
        }}>
          SoulSync🧬
        </h1>
        <p style={{ fontSize: '2.2rem', color: '#161712', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
          Your comprehensive mental health companion for students. Professional support, AI guidance, and wellness tools - all in one place.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <Link to="/assessment" className="interactive-button">Take Assessment</Link>
          <Link to="/chatbot" className="interactive-button">Chat with AI</Link>
          <Link to="/booking" className="interactive-button">Book Session</Link>
          <Link to="/resources" className="interactive-button-secondary">Relax and Destress</Link>
        </div>
        
        {/* --- ADDED THE NEW FORUM BUTTON HERE --- */}
        <div style={{ marginTop: '20px', marginBottom: '2.5rem' }}>
          <Link to="/forum" className="forum-button">Join the Community Forum ✨</Link>
        </div>
        
        <p style={{ fontStyle: 'italic', color: '#004d40' }}>"{quote}"</p>
      </main>

      <section style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', width: '100%', maxWidth: '1200px', padding: '2rem 0' }}>
        <div className="feature-card">
          <h3>🧠 Mental Health Screening</h3>
          <p>Take validated PHQ-9 and GAD-7 assessments to understand your mental health.</p>
        </div>
        <div className="feature-card">
          <h3>🧑‍⚕️ Professional Support</h3>
          <p>Book sessions with licensed counselors and get the help you need.</p>
        </div>
        <div className="feature-card">
          <h3>🤖 24/7 AI Support</h3>
          <p>Chat with our AI companion for immediate support and guidance.</p>
        </div>
      </section>
    </div>
  );
}