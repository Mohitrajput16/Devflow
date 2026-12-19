
import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { useEffect } from 'react';
import API from '../services/api';


function Projects() {


  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5;



useEffect(() => {
  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/projects', {
        params: {
          page: currentPage,
          limit,
          search: searchTerm,
          status: statusFilter,
          priority: priorityFilter,
        },
      });

      setProjects(response.data.projects);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      console.error(
        'Fetch projects error:',
        error.response?.data || error.message
      );
      setError(error.response?.data?.message || 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  fetchProjects();
}, [currentPage, searchTerm, statusFilter, priorityFilter]);




  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, priorityFilter]);


  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'Planning',
    priority: 'Medium',
    deadline: ''
  });


  const handleEdit = (project) => {
    setEditingId(project._id);

    setFormData({
      name: project.name,
      description: project.description,
      status: project.status,
      priority: project.priority,
      deadline: project.deadline
        ? project.deadline.substring(0, 10)
        : ''
    });
  };


const handleUpdate = async (e) => {
  e.preventDefault();

  if (!formData.name.trim()) {
    setError('Project name is required');
    return;
  }

  try {
    const response = await API.put(
      `/projects/${editingId}`,
      formData
    );

    setProjects(prev =>
      prev.map(project =>
        project._id === editingId
          ? response.data.project
          : project
      )
    );

    setEditingId(null);

    setFormData({
      name: '',
      description: '',
      status: 'Planning',
      priority: 'Medium',
      deadline: '',
    });

    setError('');

  } catch (error) {
    console.error('Update error:', error.response?.data || error.message);

    setError(
      error.response?.data?.message || 'Failed to update project'
    );
  }
};


  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'name') {
      setError('');
    }
  };

  // Create project
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // Update existing project
        console.log('Editing ID:', editingId);
        console.log('Form Data:', formData);
        const response = await API.put(
          `/projects/${editingId}`,
          formData
        );
        console.log('Update Response:', response.data);

        setProjects(prev =>
          prev.map(project =>
            project._id === editingId
              ? response.data.project
              : project
          )
        );

      } else {
        // Create new project
        const response = await API.post('/projects', formData);

setCurrentPage(1);      }

      // Reset form after successful operation
      setFormData({
        name: '',
        description: '',
        status: 'Planning',
        priority: 'Medium',
        deadline: ''
      });

      setEditingId(null);

    } catch (error) {
      console.error('Save project error:', error);

      alert(
        error.response?.data?.message || 'Failed to save project'
      );
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/projects/${id}`);

      setProjects(prev =>
        prev.filter(project => project._id !== id)
      );

    } catch (error) {
      console.error('Delete project error:', error);

      alert(
        error.response?.data?.message || 'Failed to delete project'
      );
    }
  };


  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            My Projects {projects.length}
          </h1>

          <p className="text-slate-500 mt-2">
            Create and manage your projects.
          </p>
        </div>
      </div>

      {/* Project Form */}
      <form
        onSubmit={editingId ? handleUpdate : handleSubmit}
        className="bg-white p-6 rounded-xl border shadow-sm space-y-4"
      >

        <h2 className="text-xl font-semibold">
          Create New Project
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Project name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
        {error && (
          <p className="text-red-600 text-sm">
            {error}
          </p>
        )}

        <textarea
          name="description"
          placeholder="Project description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border rounded-lg p-3"
          >
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="border rounded-lg p-3"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            min={new Date().toLocaleDateString('en-CA')}
            required
          />

        </div>

        <button
          type="submit"

          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
        >
          {editingId ? 'Update Project' : 'Create Project'}

        </button>

      </form>


      <div className="flex flex-wrap gap-4 mb-6 mt-6">
        <input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3 flex-1"
        />

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3"
        >
          <option value="All">All Statuses</option>
          <option value="Planning">Planning</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => {
            setPriorityFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg p-3"
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>


      {/* Project List */}
      <section className="mt-10">

        <h2 className="text-xl font-semibold mb-5">
          All Projects ({projects.length})
        </h2>

        {loading ? (
          <p className="text-slate-500">Loading projects...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : projects.length === 0 ? (
          <p className="text-slate-500 bg-white p-6 rounded-xl">
            No matching projects found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map(project => (
              <ProjectCard
                key={project._id}
                project={project}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
          </div>
        )}

      </section>

      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          onClick={() => setCurrentPage(prev => prev - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-40"
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(prev => prev + 1)}
          disabled={currentPage >= totalPages}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>


  );
}

export default Projects;
