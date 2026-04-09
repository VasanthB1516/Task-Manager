import React from "react";
import styles from "./MetricCard.module.css";

interface MetricCardProps {
  label: string;
  value: number;
  variant?: "default" | "success" | "info" | "warning";
}

const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  variant = "default",
}) => {
  return (
    <div className={styles.card}>
      <span className={styles.label}>{label}</span>
      <span className={`${styles.value} ${styles[variant]}`}>{value}</span>
    </div>
  );
};

export default MetricCard;
