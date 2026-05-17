import { useState } from "react";
// import { useAppContext } from "../App";
import { Project, Task } from "../types/project";
import useModal from "../hooks/useModal";
import useProject from "../hooks/useProjekt";

interface TodoBoardProps {
  project: Project;
}

function TodoBoard({ project }: TodoBoardProps) {
  // const  dispatchContext = useAppContext();

  // const {dispatch, setModalType} = dispatchContext;
  const setModalType = useModal((state) => state.setModalType);
  const dispatch = useProject((state) => state.dispatch);

  const [task, setTask] = useState<string>("");
  const [descriptionTask, setDescriptionTask] = useState<string>("");
  const onAddTask = () => {
    if (!task.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        projectId: project.id,
        text: task,
        description: descriptionTask.trim(),
      },
    });
    setTask("");
    setDescriptionTask("");
  };

  const onDeleteProject = () => {
    dispatch({
      type: "DELETE_PROJECT",
      payload: project.id,
    });
  };

  const onDeleteTask = (taskId: string) => {
    dispatch({
      type: "DELETE_TASK",
      payload: {
        projectId: project.id,
        taskId,
      },
    });
  };

  const onCompletedTask = (taskId: string, completed: boolean) => {
    dispatch({
      type: "COMPLETED_TASK",
      payload: {
        projectId: project.id,
        taskId,
        completed,
      },
    });
  };

  function setSelectedTaskId(id: string) {
    dispatch({
      type: "SELECT_TASK",
      payload: id,
    });
    setTimeout(() => setModalType("editTask"), 0);
  }
  return (


      <div className="w-full max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow p-4 md:p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-4 gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold break-words">
                {project.title}
              </h2>
              <p className="text-sm text-stone-400 mt-1">{project.date}</p>
              <p className="mt-2 text-stone-600 break-words">
                {project.description}
              </p>
              <button
                type="button"
                onClick={() => setModalType("editProject")}
              >
                Edit
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={onDeleteProject}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
          {/* Task */}
          <div className="mt-6">
            <h3 className="font-semibold mb-3">Tasks</h3>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                maxLength={50}
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                className="flex-1 border border-stone-300 rounded-lg px-3 py-2"
              />

              <input
                maxLength={50}
                type="text"
                value={descriptionTask}
                onChange={(e) => setDescriptionTask(e.target.value)}
                className="flex-1 border border-stone-300 rounded-lg px-3 py-2"
              />

              <button
                className="bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-700"
                disabled={!task.trim()}
                type="button"
                onClick={onAddTask}
              >
                Add Task
              </button>
            </div>
            <ul className="mt-4 space-y-2">

              {project.tasks.length === 0 && (
                <p className="text-gray-400">No tasks yet</p>
              )}

              {project.tasks.map((t: Task) => (
                <li
                  key={t.id}
                  className="flex justify-between items-center bg-stone-100 px-3 py-2 rounded-lg gap-3"
                >
                  <span>{t.text}</span>
                  <span>{t.description}</span>
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={(e) => onCompletedTask(t.id, e.target.checked)}
                  />
                  <button
                  type="button" 
                    onClick={() => {
                      setSelectedTaskId(t.id);
                    }}
                    className="text-red-400 hover:text-red-600"
                  >
                    Edit
                  </button>
                  <button
                  type="button" 
                    onClick={() => onDeleteTask(t.id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
  );
}

export default TodoBoard;
 