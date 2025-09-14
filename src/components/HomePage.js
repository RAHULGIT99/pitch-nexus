import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="hero">
        <h1>The AI-Powered Accelerator.</h1>
        <p>Join the next batch of elite startups. Get AI-powered feedback, mentorship, funding, and launch your company on a global stage.</p>
        <button onClick={() => navigate('/batches')} className="cta-btn">
          Apply to the Next Batch
        </button>
      </div>
    </div>
  );
};

export default HomePage;