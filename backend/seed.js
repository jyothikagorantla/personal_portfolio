const mongoose = require('mongoose');
const Project = require('./models/Project');
const Skill = require('./models/Skill');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for seeding');

    await Project.deleteMany();
    await Skill.deleteMany();

    await Project.create([
      {
        title: 'E-Commerce Platform',
        description: 'A full-stack e-commerce application with secure checkout.',
        imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800',
        link: '#',
        githubUrl: '#',
        technologies: ['React', 'Node.js', 'MongoDB']
      },
      {
        title: 'AI Dashboard',
        description: 'Real-time dashboard for AI model analytics and metrics.',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
        link: '#',
        githubUrl: '#',
        technologies: ['Vue.js', 'Python', 'Flask']
      }
    ]);

    await Skill.create([
      { name: 'JavaScript', category: 'Frontend', proficiency: 90 },
      { name: 'React', category: 'Frontend', proficiency: 85 },
      { name: 'Node.js', category: 'Backend', proficiency: 80 },
      { name: 'MongoDB', category: 'Database', proficiency: 75 },
      { name: 'CSS', category: 'Frontend', proficiency: 95 }
    ]);

    console.log('Data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
