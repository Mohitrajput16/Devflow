import { useState } from 'react';

function TaskManager() {

    // TODO 1: Create a state variable called tasks.
    // Its initial value should be an empty array.
    const [tasks, setTasks] = useState([]);
    const [taskInput, setTaskInput] = useState("");
    // TODO 2: Create a state variable called taskInput.
    // Its initial value should be an empty string.

    // TODO 3: Create a function called addTask.
    // It should add taskInput to the tasks array.

        // setTasks([...tasks, taskInput]);
        const addTask = () => {
            if (!taskInput.trim()) return;  

            const newTask = {
                id: Date.now(),
                title: taskInput.trim(),
                completed: false
            };

            setTasks([...tasks, newTask]);
            setTaskInput('');
        };

       
     const toggleTask = (id) => {
            setTasks(tasks =>
                tasks.map(task =>
                    task.id === id
                        ? { ...task, completed: !task.completed }
                        : task
                )
            );
        };

        const deleteTask = (id) => {
            setTasks(prevTasks =>
                prevTasks.filter(task => task.id !== id)
            );
        };
    return (
        <div className="bg-white p-6 rounded-xl mt-8 shadow-sm">

            <h2 className="text-xl font-semibold mb-4">
                My Tasks
            </h2>

            {/* Task input */}
            <div className="flex gap-3">
                <input
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    type="text"
                    placeholder="Enter a task..."
                    className="border rounded-lg p-3 flex-1"
                />

                <button
                    onClick={addTask}
                    className="bg-indigo-600 text-white px-5 rounded-lg">
                    Add Task
                </button>
            </div>

            {/* Task list will appear here */}

            {/* {tasks.map((task, idx) => (
                <p key={idx}>{task}</p>
            ))} */}

                
            <div className="mt-6 space-y-3">
                
                {tasks.map(task => (
                    <div
                        key={task.id}
                        className="flex items-center justify-between border p-4 rounded-lg"
                    >   
                        <div className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => toggleTask(task.id)}
                            />

                            <span className={task.completed ? "line-through text-slate-400" : ""}>
                                {task.title}
                            </span>
                        </div>

                        <button
                            onClick={() => deleteTask(task.id)}
                            className="text-red-600 hover:text-red-800"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default TaskManager;