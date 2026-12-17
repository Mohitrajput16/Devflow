
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';

function ProjectDetails() {
  const { projectId } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await API.get(`/projects/${projectId}`);
        setProject(response.data);
      } catch (error) {
        setError('Project not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId]);

  if (loading) {
    return <p className="p-8">Loading project...</p>;
  }

  if (error || !project) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold">
          Project Not Found
        </h2>

        <Link
          to="/projects"
          className="text-indigo-600 underline mt-4 inline-block"
        >
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8">
      <Link
        to="/projects"
        className="text-indigo-600"
      >
        ← Back to Projects
      </Link>

      <div className="bg-white rounded-xl border p-6 mt-6">
        <h1 className="text-3xl font-bold">
          {project.name}
        </h1>

        <p className="text-gray-600 mt-3">
          {project.description}
        </p>

        <p className="mt-4">
          Status: {project.status}
        </p>

        <p className="mt-2">
          Priority: {project.priority}
        </p>

        <p className="mt-2">
          Deadline: {project.deadline
            ? new Date(project.deadline).toLocaleDateString()
            : 'Not specified'}
        </p>
      </div>
    </div>
  );
}

export default ProjectDetails;
