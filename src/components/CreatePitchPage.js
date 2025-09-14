import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreatePitchPage.css';

const CreatePitchPage = () => {
  const [shortDescription, setShortDescription] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  const navigate = useNavigate();

  const handleRefine = async () => {
    if (!shortDescription) return;
    setIsRefining(true);
    // Simulate AI refinement
    setTimeout(() => {
      setShortDescription(shortDescription + " (AI Refined!)");
      setIsRefining(false);
    }, 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Demo: Your pitch would be created.');
    navigate('/dashboard');
  };

  return (
    <div className="create-pitch">
      <div className="form-card">
        <h2>Launch a New Pitch</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Pitch Title</label>
            <input type="text" placeholder="e.g., AI-Powered Coffee Maker" required />
          </div>
          <div className="form-group">
            <label>Short Description</label>
            <textarea
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="A brief, catchy summary of your idea."
              required
              rows="4"
            />
            <button
              type="button"
              onClick={handleRefine}
              disabled={isRefining}
              className="refine-btn"
            >
              ✨ {isRefining ? 'Refining...' : 'Refine with AI'}
            </button>
          </div>
          <button type="submit" className="submit-btn">Submit Pitch</button>
        </form>
      </div>
    </div>
  );
};

export default CreatePitchPage;