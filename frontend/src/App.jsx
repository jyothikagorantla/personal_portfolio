import React, { useState, useEffect } from 'react';
import ProjectCard from './components/ProjectCard';
import SkillBadge from './components/SkillBadge';

const API_URL = 'http://localhost:5000/api';

const MOCK_PROJECTS = [
  {
    _id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce application with secure checkout.',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800',
    link: '#',
    githubUrl: '#',
    technologies: ['React', 'Node.js', 'MongoDB']
  },
  {
    _id: '2',
    title: 'AI Dashboard',
    description: 'Real-time dashboard for AI model analytics and metrics.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    link: '#',
    githubUrl: '#',
    technologies: ['Vue.js', 'Python', 'Flask']
  }
];

const MOCK_SKILLS = [
  { _id: '1', name: 'JavaScript', category: 'Frontend', proficiency: 90 },
  { _id: '2', name: 'React', category: 'Frontend', proficiency: 85 },
  { _id: '3', name: 'Node.js', category: 'Backend', proficiency: 80 },
  { _id: '4', name: 'MongoDB', category: 'Database', proficiency: 75 },
  { _id: '5', name: 'CSS', category: 'Frontend', proficiency: 95 }
];

function App() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, skillsRes] = await Promise.all([
          fetch(`${API_URL}/projects`),
          fetch(`${API_URL}/skills`)
        ]);

        if (!projectsRes.ok || !skillsRes.ok) throw new Error('API fetch failed');

        const projectsData = await projectsRes.json();
        const skillsData = await skillsRes.json();
        
        setProjects(projectsData.length ? projectsData : MOCK_PROJECTS);
        setSkills(skillsData.length ? skillsData : MOCK_SKILLS);
      } catch (error) {
        console.warn('Backend not reachable, using mock data.', error);
        setProjects(MOCK_PROJECTS);
        setSkills(MOCK_SKILLS);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'white' }}>Loading...</div>;
  }

  return (
    <div className="app-container">
      <header>
        <h1>Creative Developer</h1>
        <p>Building beautiful, interactive, and highly performant web applications with modern technologies.</p>
      </header>

      <main>
        <section id="projects">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map(project => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        </section>

        <section id="skills">
          <h2 className="section-title">Core Skills</h2>
          <div className="skills-container">
            {skills.map(skill => (
              <SkillBadge key={skill._id} skill={skill} />
            ))}
          </div>
        </section>
      </main>

      <footer style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', marginTop: '4rem' }}>
        <p>&copy; {new Date().getFullYear()} Personal Portfolio. Built with React & Node.js.</p>
      </footer>
    </div>
  );
}

export default App;
