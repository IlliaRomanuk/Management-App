import { Project } from "./project";
import { State, Action } from "./stor";
import { v4 as uuidv4 } from "uuid";
export function projectsReducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_PROJECT": {
      const newProject: Project = {
        id: uuidv4(),
        ...action.payload,
      };

      return {
        ...state,
        projects: [...state.projects, newProject],
        selectedProjectId: newProject.id,
      };
    }

    case "DELETE_PROJECT":
      const remainingProjects = state.projects.filter(
        (project) => project.id !== action.payload,
      );
      return {
        ...state,
        projects: remainingProjects,
        selectedProjectId: remainingProjects[0]?.id ?? null,
        selectedTaskId: null,
      };
    case "SELECT_PROJECT":
      return {
        ...state,
        selectedProjectId: action.payload,
      };

    case "EDIT_PROJECT":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                title: action.payload.title,
                description: action.payload.description,
                date: action.payload.date,
              }
            : project,
        ),
      };
    case "ADD_TASK":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: [
                  ...project.tasks,
                  {
                    id: uuidv4(),
                    text: action.payload.text,
                    description: action.payload.description,
                    completed: false,
                  },
                ],
              }
            : project,
        ),
      };
    case "DELETE_TASK":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: project.tasks.filter(
                  (task) => task.id !== action.payload.taskId,
                ),
              }
            : project,
        ),
        selectedTaskId:
          state.selectedTaskId === action.payload.taskId
            ? null
            : state.selectedTaskId,
      };
    case "EDIT_TASK":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: project.tasks.map((task) =>
                  task.id === action.payload.taskId
                    ? {
                        ...task,
                        text: action.payload.text,
                        description: action.payload.description,
                      }
                    : task,
                ),
              }
            : project,
        ),
      };
    case "COMPLETED_TASK":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: project.tasks.map((task) =>
                  task.id === action.payload.taskId
                    ? {
                        ...task,
                        completed: action.payload.completed,
                      }
                    : task,
                ),
              }
            : project,
        ),
      };
    case "SELECT_TASK":
      return {
        ...state,
        selectedTaskId: action.payload,
      };

    default:
      return state;
  }
}
