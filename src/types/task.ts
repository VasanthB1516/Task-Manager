export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
}

export type FilterOption = "all" | TaskStatus;

export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
}

export interface TaskFormErrors {
  title?: string;
}
