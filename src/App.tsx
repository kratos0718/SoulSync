// src/App.tsx

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IndexPage from './pages/Index';
import AssessmentPage from './pages/Assessment';
import ResultsPage from './pages/Results';
import ChatPage from './pages/Chat';
import ResourcesPage from './pages/Resources';
import BookingPage from './pages/Booking';
import AuthPage from './pages/Auth';
import ProfilePage from './pages/Profile';
import SOSButton from './components/SOSbutton';
import SOSModal from './components/SOSModal'; // <-- This path is now correct
import ForumPage from './pages/Forum';
function App() {
  const [isSosModalOpen, setSosModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/forum" element={<ForumPage />} />
        <Route path="/" element={<IndexPage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/chatbot" element={<ChatPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>

      <SOSButton onClick={() => setSosModalOpen(true)} />
      {isSosModalOpen && <SOSModal onClose={() => setSosModalOpen(false)} />}
    </BrowserRouter>
  );
}

export default App;