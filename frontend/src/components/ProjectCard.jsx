import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card glass">
      <div className="project-image-container">
        <img 
          src={project.imageUrl || 'https://via.placeholder.com/400x250'} 
          alt={project.title} 
          className="project-image"
        />
        <div className="project-overlay">
          <a href={project.link} target="_blank" rel="noreferrer" className="btn-view">View Live</a>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-github">GitHub</a>
          )}
        </div>
      </div>
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tech">
          {project.technologies?.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
