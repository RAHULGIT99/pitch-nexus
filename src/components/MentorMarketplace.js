import React from 'react';
import './MentorMarketplace.css';

const MentorMarketplace = () => {
  const mentors = [
    { id: 1, name: 'Jane Doe', skills: ['React', 'Firebase', 'Product Management'] },
    { id: 2, name: 'John Smith', skills: ['Marketing', 'SEO', 'Growth Hacking'] },
    { id: 3, name: 'Alex Ray', skills: ['UI/UX Design', 'Figma', 'User Research'] },
  ];

  return (
    <div className="mentor-marketplace">
      <h2>Find a Mentor or Co-Founder</h2>
      <div className="mentor-grid">
        {mentors.map(mentor => (
          <div key={mentor.id} className="mentor-card">
            <h3>{mentor.name}</h3>
            <div className="skills">
              {mentor.skills.map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
            <button className="request-btn">Request Mentorship</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MentorMarketplace;