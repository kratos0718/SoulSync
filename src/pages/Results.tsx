// src/pages/Results.tsx

import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const getPhq9Severity = (score) => {
  if (score <= 4) return { level: "Minimal Depression", color: "#4caf50", advice: "Your score suggests you are not likely suffering from depression. Keep monitoring your mood and practicing self-care." };
  if (score <= 9) return { level: "Mild Depression", color: "#ffc107", advice: "You may be experiencing mild depression. Consider exploring our resources on stress management and mindfulness." };
  if (score <= 14) return { level: "Moderate Depression", color: "#ff9800", advice: "Your symptoms suggest moderate depression. It might be helpful to chat with our AI companion or consider booking a session with a counselor." };
  if (score <= 19) return { level: "Moderately Severe Depression", color: "#f44336", advice: "Your score indicates moderately severe depression. We strongly recommend talking to a professional. Please use the 'Book Session' feature." };
  return { level: "Severe Depression", color: "#b71c1c", advice: "Your score is in the severe range. It is very important to seek professional help immediately. Please book a session or use the SOS button if you are in crisis." };
};

const getGad7Severity = (score) => {
  if (score <= 4) return { level: "Minimal Anxiety", color: "#4caf50", advice: "Your score suggests a minimal level of anxiety. Continue with your current wellness routines." };
  if (score <= 9) return { level: "Mild Anxiety", color: "#ffc107", advice: "You may have mild anxiety. Simple relaxation techniques and the articles in our resource hub could be beneficial." };
  if (score <= 14) return { level: "Moderate Anxiety", color: "#ff9800", advice: "Your symptoms suggest moderate anxiety. Talking about your worries can help. Consider using the AI chatbot or booking a session." };
  return { level: "Severe Anxiety", color: "#f44336", advice: "Your score is in the severe range. We strongly encourage you to speak with a counselor to manage these symptoms. Please use the booking feature." };
};

export default function ResultsPage() {
  const [searchParams] = useSearchParams();
  const phq9Score = Number(searchParams.get('phq9') || 0);
  const gad7Score = Number(searchParams.get('gad7') || 0);
  const phq9Result = getPhq9Severity(phq9Score);
  const gad7Result = getGad7Severity(gad7Score);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '40px auto', padding: '30px', backgroundColor: '#f9f9f9', borderRadius: '10px', textAlign: 'center' }}>
      <h1 style={{ color: '#004d40', marginBottom: '40px' }}>Your Assessment Results</h1>

      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ color: '#00796b' }}>Depression (PHQ-9)</h2>
        <p style={{ fontSize: '3rem', fontWeight: 'bold', color: phq9Result.color, margin: '10px 0' }}>{phq9Score}</p>
        <p style={{ fontSize: '1.2rem', fontWeight: '500', color: phq9Result.color, marginTop: 0 }}>{phq9Result.level}</p>
        <p style={{ color: '#555', marginTop: '15px' }}>{phq9Result.advice}</p>
      </div>

      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', marginBottom: '40px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ color: '#00796b' }}>Anxiety (GAD-7)</h2>
        <p style={{ fontSize: '3rem', fontWeight: 'bold', color: gad7Result.color, margin: '10px 0' }}>{gad7Score}</p>
        <p style={{ fontSize: '1.2rem', fontWeight: '500', color: gad7Result.color, marginTop: 0 }}>{gad7Result.level}</p>
        <p style={{ color: '#555', marginTop: '15px' }}>{gad7Result.advice}</p>
      </div>
      
      <p style={{fontSize: '0.9rem', color: '#888', fontStyle: 'italic'}}>
        Disclaimer: This is a screening tool, not a diagnosis. Please consult a healthcare professional for a formal diagnosis.
      </p>

      <Link to="/" className="interactive-button" style={{ marginTop: '20px', display: 'inline-block' }}>
        Back to Home
      </Link>
    </div>
  );
}