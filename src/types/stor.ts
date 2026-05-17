
import { Project } from "./project";

export interface State {
  projects: Project[];
  selectedProjectId:  string | null;
  selectedTaskId: string | null;
}

export type Action =
  | {
      type: "ADD_PROJECT";
      payload: Omit<Project, "id">;
    }
  | {
      type: "DELETE_PROJECT";
      payload: string;
    }
  | {
      type: "SELECT_PROJECT";
      payload: string;
    }
  | {
      type: "EDIT_PROJECT";
      payload: {
        projectId: string;
        title: string;
        description: string;
        date: string;
      };
    }
  | {
      type: "ADD_TASK";
      payload: {
        projectId: string;
        text: string;
        description: string;
      };
    }
  | {
      type: "DELETE_TASK";
      payload: {
        projectId: string;
        taskId: string;
      };
    }
  | {
      type: "EDIT_TASK";
      payload: {
        projectId: string;
        taskId: string;
        text: string;
        description: string;
      };
    }
  | {
      type: "COMPLETED_TASK";
      payload: {
        projectId: string;
        taskId: string;
        completed: boolean;
      };
    }
  | {
      type: "SELECT_TASK";
      payload: string | null;
    };
 