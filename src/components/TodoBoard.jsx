import { useState } from "react";

function TodoBoard({
  project,
  handleDeleteProject,
  handleAddTask,
  handleDeleteTask,
}) {
  const [task, setTask] = useState("");
  const onAddTask = () => {
    if (!task.trim()) return;

    handleAddTask(project.id, task);
    setTask("");
  };
  return (
    <div>
      <div className="flex flex-row justify-between p-5 border-b-2">
        <div>
          <h2 className="font-bold text-2xl">{project.title}</h2>
          <p className="text-xs font-medium text-gray-400">{project.date}</p>
          <p className="text-sm font-medium">{project.description}</p>
        </div>
        <div>
          <button onClick={() => handleDeleteProject(project.id)}>
            Delete
          </button>
        </div>
      </div>
      <div className="p-5">
        <h2>Task</h2>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={onAddTask}>Add Task</button>
        <ul>
          {project.tasks.map((t) => (
            <li key={t.id} className="mt-2 flex justify-between ">
              {t.text}
              <button onClick={() => handleDeleteTask(project.id, t.id)}>
                delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoBoard;
