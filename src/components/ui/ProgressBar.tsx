import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showCount?: boolean;
  size?: 'default' | 'lg';
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  showCount = false,
  size = 'default',
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={styles.wrapper}>
      {(label || showCount) && (
        <div className={styles.labelRow}>
          {label && <span className={styles.label}>{label}</span>}
          {showCount && (
            <span className={styles.count}>
              {value} / {max}
            </span>
          )}
        </div>
      )}
      <div className={`${styles.track} ${size === 'lg' ? styles.lg : ''}`}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
