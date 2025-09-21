// src/pages/Chat.tsx

import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your AI mental wellness companion. How are you feeling today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  // --- UPDATED LOGIC TO CALL GOOGLE AI DIRECTLY ---
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage, { text: "...", sender: 'ai' }]);
    setInput('');

    // Get the API Key from your .env file
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      const errorResponse = { text: "AI API Key is missing.", sender: 'ai' };
      setMessages(prev => [...prev.slice(0, -1), errorResponse]);
      return;
    }

    const systemMessage = `You are SoulSync, a friendly and supportive mental wellness coach for students. You are empathetic, patient, and provide guidance based on cognitive-behavioral techniques. Keep your responses concise and encouraging. If a user expresses thoughts of self-harm, suicide, or crisis, you MUST immediately respond with this exact message and nothing else: "It sounds like you are going through a very difficult time. Please reach out for help immediately. You can contact a crisis hotline or speak with a professional. Your safety is the most important thing."`;

    const geminiMessages = messages.map(msg => ({
      role: msg.sender === 'ai' ? 'model' : 'user',
      parts: [{ text: msg.text }],
    }));

    try {
      const apiURL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
      
      const response = await fetch(apiURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [...geminiMessages, { role: 'user', parts: [{ text: userMessage.text }] }],
          systemInstruction: { parts: [{ text: systemMessage }] }
        }),
      });

      if (!response.ok) throw new Error(`API request failed with status ${response.status}`);

      const data = await response.json();
      const aiMessage = data.candidates[0].content.parts[0].text;
      const aiResponse = { text: aiMessage, sender: 'ai' };

      setMessages(prev => [...prev.slice(0, -1), aiResponse]);

    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorResponse = { text: "Sorry, I'm having trouble connecting to the AI service.", sender: 'ai' };
      setMessages(prev => [...prev.slice(0, -1), errorResponse]);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#f0f4f8' }}>
      <header style={{ padding: '15px 20px', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#004d40', margin: 0, fontSize: '1.5rem' }}>AI Wellness Chat</h1>
        <Link to="/" className="interactive-button-secondary">Back to Home</Link>
      </header>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start', marginBottom: '15px' }}>
            <div style={{ maxWidth: '70%', padding: '10px 15px', borderRadius: '18px', backgroundColor: msg.sender === 'user' ? '#00796b' : 'white', color: msg.sender === 'user' ? 'white' : 'black' }}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', padding: '20px', backgroundColor: 'white' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{ flex: 1, padding: '15px', border: '1px solid #ddd', borderRadius: '25px', marginRight: '10px', fontSize: '1rem' }}
        />
        <button type="submit" className="interactive-button" style={{ borderRadius: '25px' }}>Send</button>
      </form>
    </div>
  );
}