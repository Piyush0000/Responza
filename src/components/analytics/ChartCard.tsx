import styles from './ChartCard.module.css';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export default function ChartCard({ title, subtitle, action, children }: ChartCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <div className={styles.title}>{title}</div>
          {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
        </div>
        {action}
      </div>
      <div className={styles.chartWrap}>
        {children}
      </div>
    </div>
  );
}
