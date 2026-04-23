import { useState } from "react";
import { createPortal } from "react-dom";
import AddProjects from "./components/AddProjects";
import Modal from "./components/Modal";
import NoTodo from "./components/NoTodo";
import TodoBoard from "./components/TodoBoard";
function App() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [projects, setProjects] = useState([]);
  const handleAddProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      ...projectData,
    };
    setProjects((prev) => [...prev, newProject]);
    setSelectedProjectId(newProject.id);
  };

  const handleSelectProject = (id) => {
    setSelectedProjectId(id);
  };

  const handleClick = () => {
    setShowModal(true);
  };

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );
  const handleDeleteProject = (id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
    setSelectedProjectId(null);
  };

  const handleAddTask = (projectId, taskText) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? {
              ...project,
              tasks: [...project.tasks, { id: Date.now(), text: taskText }],
            }
          : project
      )
    );
  };

  const handleDeleteTask = (projectId, taskId) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? {
              ...project,
              tasks: project.tasks.filter((t) => t.id !== taskId),
            }
          : project
      )
    );
  };

  return (
    <>
      <div className="bg-black text-white pt-20 pl-10 pr-10 pb-20 rounded-xl h-screen">
        <h2 className="font-bold text-lg">YOUR PROJECTS</h2>
        <AddProjects AddProject={handleClick} />
        <ul>
          {projects.map((project) => (
            <li
              key={project.id}
              onClick={() => handleSelectProject(project.id)}
              className="mt-2 cursor-pointer"
            >
              {project.title}
            </li>
          ))}
        </ul>
      </div>

      {showModal &&
        createPortal(
          <Modal setShowModal={setShowModal} onSave={handleAddProject} />,
          document.getElementById("modal-root")
        )}
      <div>
        {selectedProject ? (
          <TodoBoard
            project={selectedProject}
            handleDeleteProject={handleDeleteProject}
            handleAddTask={handleAddTask}
            handleDeleteTask={handleDeleteTask}
          />
        ) : (
          <NoTodo CreateProject={handleClick} />
        )}
      </div>
    </>
  );
}

export default App;
