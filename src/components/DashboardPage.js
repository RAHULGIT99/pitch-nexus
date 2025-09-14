import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DashboardPage.css';

const DashboardPage = ({ userProfile }) => {
  const [pitches, setPitches] = useState([]);
  const navigate = useNavigate();

  const currentBatch = [
    { id: 'fake-1', title: 'AI-Powered Coffee Maker', shortDescription: 'The smartest coffee maker on the planet.', pitchGoal: 'Funding', category: 'AI', batch: "Winter '25" },
    { id: 'fake-2', title: 'Decentralized Social Network', shortDescription: 'A new social paradigm on the blockchain.', pitchGoal: 'Funding', category: 'Web3', batch: "Winter '25" },
  ];

  useEffect(() => {
    const allPitches = [
      { id: 'fake-3', title: 'Fitness App for Seniors', shortDescription: 'Helping the elderly stay active.', pitchGoal: 'Mentorship', category: 'HealthTech' },
      { id: 'fake-4', title: 'Artisanal Cheese Subscription', shortDescription: 'Curated cheese delivered to your door.', pitchGoal: 'Funding', category: 'E-commerce' },
    ];
    setPitches(allPitches);
  }, []);

  return (
    <div className="dashboard">
      <div className="batch-section">
        <h3>Current Batch: Winter '25</h3>
        <p>Meet the elite startups selected for our current accelerator program.</p>
        <div className="pitch-grid">
          {currentBatch.map(pitch => <PitchCard key={pitch.id} pitch={pitch} onClick={() => navigate(`/pitch/${pitch.id}`)} />)}
        </div>
        <button onClick={() => navigate('/batches')} className="view-all-btn">
          View All Batches
        </button>
      </div>

      <h2>General Marketplace</h2>
      <p>Discover other promising startups seeking funding and mentorship.</p>
      <div className="pitch-grid">
        {pitches.map(pitch => <PitchCard key={pitch.id} pitch={pitch} onClick={() => navigate(`/pitch/${pitch.id}`)} />)}
      </div>
    </div>
  );
};

const PitchCard = ({ pitch, onClick }) => (
  <div className="pitch-card" onClick={onClick}>
    {pitch.batch && <div className="batch-badge">Batch: {pitch.batch}</div>}
    <h3>{pitch.title}</h3>
    <p>{pitch.shortDescription}</p>
    {pitch.pitchGoal === 'Funding' && (
      <div className="funding-info">
        <div>
          <p>Funding Goal</p>
          <p>${pitch.fundingGoal || 'N/A'}</p>
        </div>
        <div>
          <p>Equity</p>
          <p>{pitch.equityOffered || 'N/A'}%</p>
        </div>
      </div>
    )}
  </div>
);

export default DashboardPage;