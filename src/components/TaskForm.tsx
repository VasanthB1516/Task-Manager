import React, { useEffect, useState } from "react";
import { Task, TaskFormData, TaskFormErrors, TaskStatus } from "../types/task";
import styles from "./TaskForm.module.css";

interface TaskFormProps {
  editingTask: Task | null;
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
}

const STATUSES: TaskStatus[] = ["todo", "in-progress", "done"];

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "Todo",
  "in-progress": "In progress",
  done: "Done",
};

const EMPTY_FORM: TaskFormData = {
  title: "",
  description: "",
  status: "todo",
};

function validate(data: TaskFormData): TaskFormErrors {
  const errors: TaskFormErrors = {};
  if (!data.title.trim()) {
    errors.title = "Title is required.";
  }
  return errors;
}

const TaskForm: React.FC<TaskFormProps> = ({
  editingTask,
  onSubmit,
  onCancel,
}) => {
  const [form, setForm] = useState<TaskFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<TaskFormErrors>({});

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingTask]);

  function handleChange<K extends keyof TaskFormData>(
    field: K,
    value: TaskFormData[K]
  ): void {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof TaskFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
    setForm(EMPTY_FORM);
    setErrors({});
  }

  const isEditing = editingTask !== null;

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>
        {isEditing ? "Edit task" : "Add new task"}
      </h2>

      {isEditing && (
        <div className={styles.editingHint}>
          Editing — submit to save changes.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="task-title" className={styles.label}>
            Title <span className={styles.required}>*</span>
          </label>
          <input
            id="task-title"
            type="text"
            className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
            value={form.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange("title", e.target.value)
            }
            placeholder="Enter task title"
            autoComplete="off"
          />
          {errors.title && (
            <span className={styles.errorMsg} role="alert">
              {errors.title}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="task-desc" className={styles.label}>
            Description
          </label>
          <textarea
            id="task-desc"
            className={styles.textarea}
            value={form.description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              handleChange("description", e.target.value)
            }
            placeholder="Optional description"
            rows={3}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="task-status" className={styles.label}>
            Status
          </label>
          <select
            id="task-status"
            className={styles.select}
            value={form.status}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              handleChange("status", e.target.value as TaskStatus)
            }
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.btnRow}>
          <button type="submit" className={styles.submitBtn}>
            {isEditing ? "Update task" : "Add task"}
          </button>
          {isEditing && (
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
