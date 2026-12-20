import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Project from './models/Project.js';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

import {
  notFound,
  errorHandler
} from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();


app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.use('/api/auth', authRoutes);

app.use('/api/projects', projectRoutes);

app.use('/api/tasks', taskRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// app.use(express.json());

let projects = [
  {
    id: 1,
    name: 'DevFlow',
    description: 'Project and team management platform',
    status: 'In Progress',
    priority: 'High'
  },
  {
    id: 2,
    name: 'AI Planner',
    description: 'AI-powered travel planner',
    status: 'Planning',
    priority: 'Medium'
  },
  {
    id: 3,
    name: 'AI',
    description: 'AI-powered travel planner',
    status: 'Planning',
    priority: 'Medium'
  }
];

const PORT = 5000;

app.get('/', (req, res) => {
  res.send('DevFlow Backend is running!');
});

// app.get('/api/projects', async (req, res) => {
//   try {
//     const projects = await Project.find();

//     res.status(200).json(projects);
//   } catch (error) {
//     res.status(500).json({
//       message: 'Failed to fetch projects',
//       error: error.message
//     });
//   }
// });

// app.get('/api/projects/:id', async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id);

//     if (!project) {
//       return res.status(404).json({
//         message: 'Project not found'
//       });
//     }

//     res.status(200).json(project);

//   } catch (error) {
//     res.status(400).json({
//       message: 'Invalid project ID',
//       error: error.message
//     });
//   }
// });

// app.post('/api/projects', async (req, res) => {
//   try {
//     const { name, description, status, priority, deadline } = req.body;

//     if (!name || !name.trim()) {
//       return res.status(400).json({
//         message: 'Project name is required'
//       });
//     }

//     const newProject = await Project.create({
//       name,
//       description,
//       status,
//       priority,
//       deadline
//     });

//     res.status(201).json({
//       message: 'Project created successfully',
//       project: newProject
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: 'Failed to create project',
//       error: error.message
//     });
//   }
// });


// app.delete('/api/projects/:id', async (req, res) => {
//   try {
//     const deletedProject = await Project.findByIdAndDelete(
//       req.params.id
//     );

//     if (!deletedProject) {
//       return res.status(404).json({
//         message: 'Project not found'
//       });
//     }

//     res.status(200).json({
//       message: 'Project deleted successfully',
//       project: deletedProject
//     });

//   } catch (error) {
//     res.status(400).json({
//       message: 'Invalid project ID',
//       error: error.message
//     });
//   }
// });

// app.put('/api/projects/:id', async (req, res) => {
//   try {
//     const { name, description, status, priority, deadline } = req.body;

//     if (!name || !name.trim()) {
//       return res.status(400).json({
//         message: 'Project name is required'
//       });
//     }

//     const updatedProject = await Project.findByIdAndUpdate(
//       req.params.id,
//       {
//         name,
//         description,
//         status,
//         priority,
//         deadline
//       },
//       {
//         new: true,
//         runValidators: true
//       }
//     );

//     if (!updatedProject) {
//       return res.status(404).json({
//         message: 'Project not found'
//       });
//     }

//     res.status(200).json({
//       message: 'Project updated successfully',
//       project: updatedProject
//     });

//   } catch (error) {
//     res.status(400).json({
//       message: 'Failed to update project',
//       error: error.message
//     });
//   }
// });



const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();