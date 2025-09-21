// src/pages/Home.tsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const motivationalQuotes = [
  "The first step towards getting somewhere is to decide you're not going to stay where you are.",
  "It does not matter how slowly you go as long as you do not stop.",
  "Your present circumstances don't determine where you can go; they merely determine where you start.",
  "Believe you can and you're halfway there.",
  "The secret of getting ahead is getting started."
];

export default function HomePage() {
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
      {/* Header */}
      <header style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 5%' }}>
        <h2 style={{ color: '#004d40' }}>SoulSync ❤️</h2>
        <Link to="/login" className="interactive-button">Sign In</Link>
      </header>
      
      {/* Main Hero Section */}
      <main style={{ textAlign: 'center', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 className="fade-in-title" style={{ fontSize: '3.5rem', color: '#004d40', marginBottom: '1rem' }}>
          SoulSync
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#00796b', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
          Your comprehensive mental health companion for students. Professional support, AI guidance, and wellness tools - all in one place.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
          <Link to="/assessment" className="interactive-button">Take Assessment</Link>
          <Link to="/resources" className="interactive-button-secondary">Learn More</Link>
        </div>
        
        {/* Quote Section */}
        <p style={{ fontStyle: 'italic', color: '#004d40' }}>"{quote}"</p>
      </main>

      {/* Features Section */}
      <section style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', width: '100%', maxWidth: '1200px', padding: '2rem 0' }}>
        <div className="feature-card">
          <h3>🧠 Mental Health Screening</h3>
          <p>Take this valuable PHQ-9 and GAD-7 assessments to understand your mental health.</p>
        </div>
        <div className="feature-card">
          <h3>🧑‍⚕️ Professional </h3>
          <p>Book sessions with licensed counselors and get the help you need.</p>
        </div>
        <div className="feature-card">
          <h3>🤖 24/7 AI Support</h3>
          <p>Chat with AI companion for immediate support and excellent guidance.</p>
        </div>
      </section>
    </div>
  );
}