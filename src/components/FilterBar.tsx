import React from "react";
import { FilterOption } from "../types/task";
import styles from "./FilterBar.module.css";

interface FilterBarProps {
  activeFilter: FilterOption;
  counts: Record<FilterOption, number>;
  onFilterChange: (filter: FilterOption) => void;
}

const FILTER_OPTIONS: { key: FilterOption; label: string }[] = [
  { key: "all", label: "All" },
  { key: "todo", label: "Todo" },
  { key: "in-progress", label: "In progress" },
  { key: "done", label: "Done" },
];

const FilterBar: React.FC<FilterBarProps> = ({
  activeFilter,
  counts,
  onFilterChange,
}) => {
  return (
    <div className={styles.bar} role="group" aria-label="Filter tasks">
      {FILTER_OPTIONS.map(({ key, label }) => (
        <button
          key={key}
          className={`${styles.btn} ${activeFilter === key ? styles.active : ""}`}
          onClick={() => onFilterChange(key)}
          aria-pressed={activeFilter === key}
        >
          {label}
          <span className={styles.count}>{counts[key]}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
