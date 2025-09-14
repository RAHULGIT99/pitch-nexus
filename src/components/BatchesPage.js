import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './BatchesPage.css';

const BatchesPage = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const demoDayDate = new Date('2025-12-15T10:00:00Z');
    const timer = setInterval(() => {
      const now = new Date();
      const distance = demoDayDate - now;
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentBatch = [
    { id: 'fake-1', title: 'AI-Powered Coffee Maker', shortDescription: 'The smartest coffee maker on the planet.', pitchGoal: 'Funding', category: 'AI', batch: "Winter '25" },
    { id: 'fake-2', title: 'Decentralized Social Network', shortDescription: 'A new social paradigm on the blockchain.', pitchGoal: 'Funding', category: 'Web3', batch: "Winter '25" },
  ];

  return (
    <div className="batches-page">
      <div className="hero-section">
        <h1>PitchNexus Batches</h1>
        <p>The world's most promising startups, curated and accelerated.</p>
      </div>

      <div className="countdown-section">
        <h3>Demo Day is Coming!</h3>
        <p>The Winter '25 batch will present to investors live.</p>
        <div className="countdown">
          <div>
            <span>{timeLeft.days}</span>
            <p>Days</p>
          </div>
          <div>
            <span>{timeLeft.hours}</span>
            <p>Hours</p>
          </div>
          <div>
            <span>{timeLeft.minutes}</span>
            <p>Minutes</p>
          </div>
          <div>
            <span>{timeLeft.seconds}</span>
            <p>Seconds</p>
          </div>
        </div>
      </div>

      <div className="batch-showcase">
        <h2>Current Batch: Winter '25</h2>
        <div className="pitch-grid">
          {currentBatch.map(pitch => <PitchCard key={pitch.id} pitch={pitch} onClick={() => navigate(`/pitch/${pitch.id}`)} />)}
        </div>
      </div>

      <div className="apply-section">
        <button onClick={() => alert("Application submitted!")} className="apply-btn">
          Apply to the Summer '26 Batch
        </button>
      </div>
    </div>
  );
};

const PitchCard = ({ pitch, onClick }) => (
  <div className="pitch-card" onClick={onClick}>
    {pitch.batch && <div className="batch-badge">Batch: {pitch.batch}</div>}
    <h3>{pitch.title}</h3>
    <p>{pitch.shortDescription}</p>
  </div>
);

export default BatchesPage;