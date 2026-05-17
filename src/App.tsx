import { createPortal } from "react-dom";
import AddProjects from "./components/AddProjects";
import Modal from "./components/Modal";
import NoTodo from "./components/NoTodo";
import TodoBoard from "./components/TodoBoard";

// import { State, Action } from "./types/stor";
// import React from "react";
import useProject from "./hooks/useProjekt";
import useModal from "./hooks/useModal";

// interface AppContextType {
//   state: State;
//   dispatch: React.Dispatch<Action>;

//   modalType: ModalType;
//   setModalType: React.Dispatch<React.SetStateAction<ModalType>>;
// }

// export const AppContext = createContext<AppContextType | null>(null);
// export function useAppContext() {
//   const context = useContext(AppContext);
//   if (!context) {
//     throw new Error("AppContext must be used within provider");
//   }
//   return context;
// }

// type ModalType = "none" | "addProject" | "editProject" | "editTask";

function App() {
  const modalType = useModal((state) => state.modalType);
  // const setModalType = useModal((state) => state.setModalType);
  // const modalRoot = useModal((state) => state.modalRoot);
  const modalRoot = document.getElementById("modal-root");
  // const state = useProject((s) => s);

  const dispatch = useProject((s) => s.dispatch);
  const projects = useProject((s) => s.projects);
  const selectedProjectId = useProject((s) => s.selectedProjectId);
  const selectedTaskId = useProject((s) => s.selectedTaskId);

  //  const selectedProject = useProject((state) => state.selectedProject);
  //  const selectedTask = useProject((state) => state.selectedTask);
  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) || null;

  const selectedTask =
    selectedProject?.tasks.find((task) => task.id === selectedTaskId) || null;

  const selectProject = (id: string) => {
    dispatch({ type: "SELECT_PROJECT", payload: id });
  };

  return (
    <>
      {modalRoot &&
        modalType !== "none" &&
        createPortal(
          <Modal project={selectedProject} task={selectedTask} />,
          modalRoot,
        )}
      <div className="w-full flex flex-col md:flex-row h-screen bg-stone-100 text-stone-800">
        <aside className="w-full md:w-80 bg-stone-900 text-stone-100 p-4 md:p-6 flex flex-col">
          <h2 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-center md:text-left">
            YOUR PROJECTS
          </h2>
          <AddProjects />
          <ul className="mt-4 md:mt-6 space-y-2 overflow-y-auto max-h-48 md:max-h-full">
            {projects.map((project) => (
              <li
                key={project.id}
                onClick={() => selectProject(project.id)}
                className={`cursor-pointer px-3 py-2 rounded-lg transition text-sm md:text-base ${
                  selectedProjectId === project.id
                    ? "bg-stone-700"
                    : "hover:bg-stone-800"
                }`}
              >
                {project.title}
              </li>
            ))}
          </ul>
        </aside>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto flex flex-col">
          {selectedProject ? (
            <TodoBoard project={selectedProject} />
          ) : (
            <NoTodo />
          )}
        </main>
      </div>
    </>
  );
}

export default App;