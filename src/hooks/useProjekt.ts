import { create } from "zustand";
// import { persist } from "zustand/middleware";
import { projectsReducer } from "../types/projectReducer";
import { Action, State } from "../types/stor";

// import { Project, Task } from "../types/project"
export const initialState: State = {
  projects: [
    {
      id: 'hjul',
      title: "Test",
      description: "Demo",
      tasks: [
        {
          id: 'hjulk',
          text: "test",
          description: "",
          completed: false,
        },
      ],
      date: "2026-05-01",
    },
  ],
  selectedProjectId: 'hjul',
  selectedTaskId: null,
};
type ProjectStore = State & {
  dispatch: (action: Action) => void;
};

const useProject = create<ProjectStore>()(
  // persist(
    (set) => ({
      ...initialState,

      dispatch: (action) =>
        set((state) => projectsReducer(state, action)),
    })
    // {
    //   name: "project-storage",
    // },
  );
// );

export default useProject;