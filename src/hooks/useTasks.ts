import { useState, useEffect, useCallback } from "react";
import { Task, TaskFormData, FilterOption } from "../types/task";
import { taskApi } from "../services/taskApi";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterOption>("all");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /* ── initial fetch ────────────────────────────────────────────── */
  const fetchTasks = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.getAll();
      setTasks(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load tasks. Is the server running?"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  /* ── derived / filtered ───────────────────────────────────────── */
  const filteredTasks: Task[] =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const totalCount: number = tasks.length;
  const doneCount: number = tasks.filter((t) => t.status === "done").length;
  const inProgressCount: number = tasks.filter(
    (t) => t.status === "in-progress"
  ).length;
  const todoCount: number = tasks.filter((t) => t.status === "todo").length;

  /* ── mutations ────────────────────────────────────────────────── */
  async function addTask(data: TaskFormData): Promise<void> {
    setError(null);
    try {
      const created = await taskApi.create(data);
      setTasks((prev) => [...prev, created]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add task.");
    }
  }

  async function updateTask(id: number, data: TaskFormData): Promise<void> {
    setError(null);
    try {
      const updated = await taskApi.update(id, data);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update task.");
    }
  }

  async function deleteTask(id: number): Promise<void> {
    setError(null);
    try {
      await taskApi.remove(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete task.");
    }
  }

  return {
    tasks,
    filteredTasks,
    filter,
    setFilter,
    loading,
    error,
    totalCount,
    doneCount,
    inProgressCount,
    todoCount,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
  };
}
