import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import components
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AuthPage from './components/AuthPage';
import DashboardPage from './components/DashboardPage';
import BatchesPage from './components/BatchesPage';
import CreatePitchPage from './components/CreatePitchPage';
import PitchDetailPage from './components/PitchDetailPage';
import MentorMarketplace from './components/MentorMarketplace';

function App() {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setIsLoading(false);
  }, []);

  const handleAuth = (email, password, userType) => {
    const fakeUser = { uid: `fake-${Date.now()}`, email };
    const profileData = { email, userType, name: email.split('@')[0] };
    setUser(fakeUser);
    setUserProfile(profileData);
  };

  const handleLogout = () => {
    setUser(null);
    setUserProfile(null);
  };

  if (isLoading) {
    return <div className="loading-spinner">Loading...</div>;
  }

  return (
    <Router>
      <div className="app">
        <Header user={user} userProfile={userProfile} handleLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<AuthPage handleAuth={handleAuth} />} />
            <Route path="/dashboard" element={<DashboardPage userProfile={userProfile} />} />
            <Route path="/batches" element={<BatchesPage />} />
            <Route path="/create-pitch" element={<CreatePitchPage />} />
            <Route path="/pitch/:id" element={<PitchDetailPage />} />
            <Route path="/mentors" element={<MentorMarketplace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
