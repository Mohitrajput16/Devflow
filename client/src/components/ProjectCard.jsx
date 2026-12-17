import { Link } from 'react-router-dom';



function ProjectCard({ project , onDelete,onEdit }) {


  const priorityColors = {
    High: "bg-red-100 text-red-700",       // or style={{ color: 'red' }}
    Medium: "bg-yellow-100 text-yellow-700", // or style={{ color: 'orange' }}
    Low: "bg-green-100 text-green-700"     // or style={{ color: 'green' }}
  };
  return (
    <div className="bg-white rounded-xl border p-5 shadow-sm">

      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-slate-800">
          {project.name}
        </h3>

        <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
          {project.status}
        </span>
      </div>

      <p className="text-slate-500 mt-3 text-sm">
        {project.description}
      </p>

      <div className="flex justify-between mt-5 text-sm">
        <span className={`px-2 py-1 rounded ${priorityColors[project.priority]}`}>
          {project.priority}
        </span>

        <span className="text-slate-600">
          Due: {project.deadline}
        </span>

        <button
  onClick={() => onEdit(project)}
  className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
>
  Edit
</button>
        <button
        onClick={() => onDelete(project._id)}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg"
      >
        Delete
      </button>

      <Link
  to={`/projects/${project._id}`}
  className="text-indigo-600 font-medium hover:underline"
>
  View Details →
</Link>
      </div>

    </div>
  );

}

export default ProjectCard;
