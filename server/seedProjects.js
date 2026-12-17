
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Project from './models/Project.js';

dotenv.config();

const dummyProjects = [
  {
    name: 'E-Commerce Platform',
    description: 'Online shopping platform with cart and payment features.',
    status: 'In Progress',
    priority: 'High',
    deadline: '2027-01-15'
  },
  {
    name: 'Task Management App',
    description: 'Productivity application for managing daily tasks.',
    status: 'Planning',
    priority: 'Medium',
    deadline: '2027-02-10'
  },
  {
    name: 'Portfolio Website',
    description: 'Personal developer portfolio.',
    status: 'Completed',
    priority: 'Low',
    deadline: '2027-01-20'
  },
  {
    name: 'Learning Management System',
    description: 'Online courses and student progress tracking.',
    status: 'In Progress',
    priority: 'High',
    deadline: '2027-03-05'
  },
  {
    name: 'Expense Tracker',
    description: 'Track income, expenses and monthly budgets.',
    status: 'Planning',
    priority: 'Medium',
    deadline: '2027-01-30'
  },
  {
    name: 'Food Delivery App',
    description: 'Restaurant discovery and food ordering.',
    status: 'In Progress',
    priority: 'High',
    deadline: '2027-02-25'
  },
  {
    name: 'Employee Management System',
    description: 'Employee profiles, attendance and payroll.',
    status: 'Completed',
    priority: 'Medium',
    deadline: '2027-02-28'
  },
  {
    name: 'Blog Platform',
    description: 'Create, edit and publish articles.',
    status: 'Planning',
    priority: 'Low',
    deadline: '2027-04-10'
  },
  {
    name: 'Real-Time Chat App',
    description: 'Messaging application using Socket.IO.',
    status: 'In Progress',
    priority: 'High',
    deadline: '2027-03-20'
  },
  {
    name: 'Weather Dashboard',
    description: 'Weather dashboard using an external API.',
    status: 'Completed',
    priority: 'Low',
    deadline: '2027-03-30'
  },
  {
    name: 'Inventory Management',
    description: 'Manage product stock and suppliers.',
    status: 'Planning',
    priority: 'Medium',
    deadline: '2027-05-01'
  },
  {
    name: 'AI Project Assistant',
    description: 'AI-powered project planning assistant.',
    status: 'In Progress',
    priority: 'High',
    deadline: '2027-04-15'
  }
];

const seedProjects = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const response = await fetch('http://localhost:5000/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dummyProjects[0])
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    console.log('First project created:', await response.json());

    for (const project of dummyProjects.slice(1)) {
      const result = await fetch('http://localhost:5000/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(project)
      });

      if (!result.ok) {
        throw new Error(await result.text());
      }

      console.log('Created:', project.name);
    }

  } catch (error) {
    console.error('Seeding failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedProjects();
