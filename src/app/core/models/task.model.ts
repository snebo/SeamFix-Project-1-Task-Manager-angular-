export interface Task {
  id: number;
  title: string;
  description: string;
  priority: string;
  dueDate: string;
  createdAt: string;
  completed: boolean;
}

export interface TaskViewModel extends Task {}
// a neat trick i found on the typescripts docs.
// allows us to create a new task without the id and createdAt and make completed optional
export type NewTask = Omit<Task, 'id' | 'createdAt'> & { completed?: boolean };
