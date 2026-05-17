export interface Task {
    id: string;
    text: string;
    description: string;
    completed: boolean;
  }
  
  export interface Project {
    id: string;
    title: string;
    description: string;
    date: string;
    tasks: Task[];
  }
  