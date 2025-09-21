// src/pages/Assessment.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const phq9Questions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
  "Trouble concentrating on things, such as reading the newspaper or watching television",
  "Moving or speaking so slowly that other people could have noticed? Or the opposite - being so fidgety or restless that you have been moving around a lot more than usual",
  "Thoughts that you would be better off dead, or of hurting yourself in some way",
];

const gad7Questions = [
  "Feeling nervous, anxious, or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
  "Trouble relaxing",
  "Being so restless that it is hard to sit still",
  "Becoming easily annoyed or irritable",
  "Feeling afraid, as if something awful might happen",
];

const options = [
  { label: "Not at all", value: 0 },
  { label: "Several days", value: 1 },
  { label: "More than half the days", value: 2 },
  { label: "Nearly every day", value: 3 },
];

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [phq9Answers, setPhq9Answers] = useState({});
  const [gad7Answers, setGad7Answers] = useState({});

  const handleAnswerChange = (setter, questionIndex, value) => {
    setter(prev => ({ ...prev, [questionIndex]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Object.keys(phq9Answers).length !== phq9Questions.length || Object.keys(gad7Answers).length !== gad7Questions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    const phq9Score = Object.values(phq9Answers).reduce((sum: number, val: number) => sum + val, 0);
    const gad7Score = Object.values(gad7Answers).reduce((sum: number, val: number) => sum + val, 0);
    
    navigate(`/results?phq9=${phq9Score}&gad7=${gad7Score}`);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '40px auto', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px' }}>
      <h1 style={{ textAlign: 'center', color: '#004d40' }}>Mental Wellness Assessment</h1>
      <p style={{ textAlign: 'center', color: '#555', marginBottom: '40px' }}>Over the last 2 weeks, how often have you been bothered by any of the following problems?</p>

      <form onSubmit={handleSubmit}>
        <h2 style={{ color: '#00796b' }}>Depression Screening (PHQ-9)</h2>
        {phq9Questions.map((q, i) => (
          <div key={`phq-${i}`} style={{ marginBottom: '25px', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
            <p style={{ fontWeight: 'bold' }}>{i + 1}. {q}</p>
            <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
              {options.map(opt => (
                <label key={opt.value} style={{ margin: '5px' }}>
                  <input type="radio" name={`phq-${i}`} value={opt.value} onChange={() => handleAnswerChange(setPhq9Answers, i, opt.value)} required style={{ marginRight: '5px' }}/>
                  {opt.label}
                </label>
              ))}
            </div>
          </div>
        ))}

        <h2 style={{ color: '#00796b', marginTop: '50px' }}>Anxiety Screening (GAD-7)</h2>
        {gad7Questions.map((q, i) => (
          <div key={`gad-${i}`} style={{ marginBottom: '25px', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
            <p style={{ fontWeight: 'bold' }}>{i + 1}. {q}</p>
            <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
              {options.map(opt => (
                <label key={opt.value} style={{ margin: '5px' }}>
                  <input type="radio" name={`gad-${i}`} value={opt.value} onChange={() => handleAnswerChange(setGad7Answers, i, opt.value)} required style={{ marginRight: '5px' }}/>
                  {opt.label}
                </label>
              ))}
            </div>
          </div>
        ))}
        
        <button type="submit" className="interactive-button" style={{ width: '100%', padding: '15px', fontSize: '1.2rem', marginTop: '30px' }}>
          See My Results
        </button>
      </form>
    </div>
  );
}