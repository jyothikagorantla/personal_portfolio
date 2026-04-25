import React from 'react';
import './SkillBadge.css';

const SkillBadge = ({ skill }) => {
  return (
    <div className="skill-badge glass">
      <div className="skill-info">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-percent">{skill.proficiency}%</span>
      </div>
      <div className="skill-bar-bg">
        <div 
          className="skill-bar-fill" 
          style={{ width: `${skill.proficiency}%` }}
        ></div>
      </div>
    </div>
  );
};

export default SkillBadge;
