
import { useEffect, useState } from 'react';
import API from '../services/api';
import TaskCard from '../components/TaskCard';

function Tasks() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('');
  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'To Do',
    priority: 'Medium',
    dueDate: '',
  });

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await API.get('/projects');
        const projectList = response.data.projects;

        setProjects(projectList);

        if (projectList.length > 0) {
          setSelectedProject(projectList[0]._id);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch projects');
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Fetch tasks whenever selected project changes
  useEffect(() => {
    if (!selectedProject) {
      setTasks([]);
      setLoading(false);
      return;
    }

    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await API.get('/tasks', {
          params: { projectId: selectedProject },
        });

        setTasks(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch tasks');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [selectedProject]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'To Do',
      priority: 'Medium',
      dueDate: '',
    });
    setEditingId(null);
  };

  // Create or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError('');

      const taskData = {
        ...formData,
        project: selectedProject,
        dueDate: formData.dueDate || undefined,
      };

      if (editingId) {
        const response = await API.put(
          `/tasks/${editingId}`,
          taskData
        );

        setTasks((prev) =>
          prev.map((task) =>
            task._id === editingId ? response.data : task
          )
        );
      } else {
        const response = await API.post('/tasks', taskData);
        setTasks((prev) => [response.data, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save task');
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingId(task._id);

    setFormData({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : '',
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await API.delete(`/tasks/${id}`);

      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    }
  };

  // Update task status
  const handleStatusChange = async (id, status) => {
    try {
      const response = await API.put(`/tasks/${id}`, { status });

      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? response.data : task
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-800">
        Task Management
      </h1>

      <p className="text-slate-500 mt-2 mb-6">
        Create, organize and track your project tasks.
      </p>

      {projects.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Select Project
          </label>

          <select
            value={selectedProject}
            onChange={(e) => {
              resetForm();
              setSelectedProject(e.target.value);
            }}
            className="w-full md:w-1/2 border rounded-lg p-3"
          >
            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {projects.length === 0 && !loading && (
        <p className="text-slate-500 mb-6">
          Create a project first before adding tasks.
        </p>
      )}

      {selectedProject && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-sm border mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Task' : 'Create New Task'}
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Task title"
              required
              className="border rounded-lg p-3"
            />

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="border rounded-lg p-3"
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border rounded-lg p-3"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />
          </div>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Task description"
            rows="3"
            className="border rounded-lg p-3 w-full mt-4"
          />

          <div className="flex gap-3 mt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              {editingId ? 'Update Task' : 'Create Task'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-slate-200 px-5 py-2 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {error && (
        <p className="text-red-600 bg-red-50 p-3 rounded-lg mb-4">
          {error}
        </p>
      )}

      <h2 className="text-xl font-semibold mb-4">
        Your Tasks ({tasks.length})
      </h2>

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="text-slate-500">
          No tasks found for this project. Create your first task!
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;
