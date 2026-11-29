export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

export type FilterType = "all" | "complete" | "incomplete";
