
function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            {task.title}
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            {task.description || 'No description'}
          </p>
        </div>

        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${
            task.priority === 'High'
              ? 'bg-red-100 text-red-700'
              : task.priority === 'Medium'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-green-100 text-green-700'
          }`}
        >
          {task.priority}
        </span>
      </div>

      <div className="mt-4">
        <label className="text-xs text-slate-500">
          Task Status
        </label>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="block w-full mt-1 border border-slate-300 rounded-lg p-2 text-sm"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {task.dueDate && (
        <p className="text-sm text-slate-500 mt-3">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => onEdit(task)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="text-red-600 hover:text-red-800 text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
