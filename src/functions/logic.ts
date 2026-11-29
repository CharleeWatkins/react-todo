import type { Task } from "../types/task";

export const createTask = (
  title: string,
  description: string,
  date: string,
): Task => {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    date,
    completed: false,
  };
};

export const updateTask = (
  tasks: Task[],
  id: string,
  updatedData: Partial<Task>,
): Task[] => {
  return tasks.map((task) =>
    task.id === id ? { ...task, ...updatedData } : task,
  );
};

export const toggleTaskStatus = (tasks: Task[], id: string): Task[] => {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
};

export const deleteTask = (tasks: Task[], id: string): Task[] => {
  return tasks.filter((task) => task.id !== id);
};

export const deleteManyTasks = (tasks: Task[], ids: string[]): Task[] => {
  return tasks.filter((task) => !ids.includes(task.id));
};
