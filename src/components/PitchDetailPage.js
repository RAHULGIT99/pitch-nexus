import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './PitchDetailPage.css';

const PitchDetailPage = () => {
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const pitch = {
    id,
    title: 'AI-Powered Coffee Maker',
    shortDescription: 'The smartest coffee maker on the planet.',
    fullDescription: 'Our product uses advanced AI algorithms to learn user preferences, predict coffee needs, and automatically order beans before they run out. It integrates with smart home systems and provides a personalized coffee experience unlike any other.',
    fundingAmount: 50000,
    equityOffered: 10,
    entrepreneurName: 'Demo User',
    pitchGoal: 'Funding',
    batch: "Winter '25"
  };

  const handleAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setAiAnalysis(`STRENGTHS:
- Innovative use of AI in a large, everyday market.
- Potential for recurring revenue through bean subscriptions.

RISKS:
- High competition from established appliance brands.
- Hardware manufacturing and supply chain complexities.

QUESTIONS:
- What is your customer acquisition strategy?
- Can you elaborate on the core AI technology?`);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="pitch-detail">
      <button onClick={() => navigate('/dashboard')} className="back-btn">
        ← Back to Marketplace
      </button>
      <div className="pitch-card">
        <div className="pitch-header">
          <div>
            <h1>{pitch.title}</h1>
            <p>by {pitch.entrepreneurName}</p>
          </div>
          <div className="batch-badge">Batch: {pitch.batch}</div>
        </div>
        <p className="full-description">{pitch.fullDescription}</p>
        <div className="actions">
          <button className="action-btn">🤝 Request Introduction</button>
        </div>
      </div>

      <div className="ai-analysis">
        <h2>✨ AI Pitch Analysis</h2>
        {aiAnalysis ? (
          <div className="analysis-content">{aiAnalysis}</div>
        ) : (
          <button onClick={handleAnalysis} disabled={isAnalyzing} className="analyze-btn">
            {isAnalyzing ? 'Analyzing...' : 'Generate AI Analysis'}
          </button>
        )}
      </div>
    </div>
  );
};

export default PitchDetailPage;