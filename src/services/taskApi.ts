import { Task, TaskFormData } from "../types/task";

const BASE_URL = "http://localhost:3001/tasks";

async function request<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text().catch(() => "Unknown error");
    throw new Error(`API error ${response.status}: ${message}`);
  }

  return response.json() as Promise<T>;
}

export const taskApi = {
  /** GET /tasks — fetch all tasks */
  getAll(): Promise<Task[]> {
    return request<Task[]>(BASE_URL);
  },

  /** POST /tasks — create a new task (json-server auto-assigns id) */
  create(data: TaskFormData): Promise<Task> {
    return request<Task>(BASE_URL, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  /** PUT /tasks/:id — replace an existing task */
  update(id: number, data: TaskFormData): Promise<Task> {
    return request<Task>(`${BASE_URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ id, ...data }),
    });
  },

  /** DELETE /tasks/:id — remove a task */
  remove(id: number): Promise<void> {
    return request<void>(`${BASE_URL}/${id}`, { method: "DELETE" });
  },
};
