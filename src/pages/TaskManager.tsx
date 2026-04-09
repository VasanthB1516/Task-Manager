import React, { useState } from "react";
import { Task, TaskFormData, FilterOption } from "../types/task";
import { useTasks } from "../hooks/useTasks";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import FilterBar from "../components/FilterBar";
import MetricCard from "../components/MetricCard";
import styles from "./TaskManager.module.css";

const TaskManager: React.FC = () => {
  const {
    filteredTasks,
    filter,
    setFilter,
    totalCount,
    doneCount,
    inProgressCount,
    todoCount,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filterCounts: Record<FilterOption, number> = {
    all: totalCount,
    todo: todoCount,
    "in-progress": inProgressCount,
    done: doneCount,
  };

  async function handleSubmit(data: TaskFormData): Promise<void> {
    if (editingTask) {
      await updateTask(editingTask.id, data);
      setEditingTask(null);
    } else {
      await addTask(data);
    }
  }

  function handleEdit(task: Task): void {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: number): Promise<void> {
    await deleteTask(id);
    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  }

  function handleCancel(): void {
    setEditingTask(null);
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.heading}>Task manager</h1>
          <p className={styles.subheading}>
            Create, edit, filter, and track your tasks.
          </p>
        </div>
      </header>

      <div className={styles.metrics}>
        <MetricCard label="Total" value={totalCount} />
        <MetricCard label="Todo" value={todoCount} variant="warning" />
        <MetricCard label="In progress" value={inProgressCount} variant="info" />
        <MetricCard label="Completed" value={doneCount} variant="success" />
      </div>

      {error && (
        <div className={styles.errorBanner} role="alert">
          {error}
        </div>
      )}

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <TaskForm
            editingTask={editingTask}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </aside>

        <main className={styles.main}>
          <FilterBar
            activeFilter={filter}
            counts={filterCounts}
            onFilterChange={setFilter}
          />

          {loading ? (
            <div className={styles.loading}>
              <span className={styles.spinner} aria-hidden="true" />
              Loading tasks…
            </div>
          ) : (
            <div className={styles.taskList} role="list" aria-label="Task list">
              {filteredTasks.length === 0 ? (
                <div className={styles.empty}>
                  <span className={styles.emptyIcon}>📭</span>
                  <p>No tasks found.</p>
                  {filter !== "all" && (
                    <p className={styles.emptyHint}>
                      Try switching to "All" or add a new task.
                    </p>
                  )}
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <div key={task.id} role="listitem">
                    <TaskCard
                      task={task}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default TaskManager;
