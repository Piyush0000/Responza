import { TrendingUp, TrendingDown, Minus } from '@/components/ui/icons';
import styles from './StatCard.module.css';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: { value: string; direction: 'up' | 'down' | 'neutral' };
  icon: React.ReactNode;
  color?: 'purple' | 'blue' | 'green' | 'orange' | 'cyan' | 'red' | 'indigo' | 'rose' | 'emerald';
}

export default function StatCard({
  label,
  value,
  trend,
  icon,
  color = 'purple',
}: StatCardProps) {
  const trendClasses: Record<string, string> = {
    up: styles.trendUp,
    down: styles.trendDown,
    neutral: styles.trendNeutral,
  };
  const TrendIcon = trend?.direction === 'up' ? TrendingUp : trend?.direction === 'down' ? TrendingDown : Minus;

  return (
    <div className={styles.card}>
      <div className={`${styles.iconWrap} ${styles[color]}`}>
        {icon}
      </div>
      <div className={styles.info}>
        <div className={styles.label}>{label}</div>
        <div className={styles.value}>{value}</div>
        {trend && (
          <div className={`${styles.trend} ${trendClasses[trend.direction]}`}>
            <TrendIcon size={12} />
            {trend.value}
          </div>
        )}
      </div>
    </div>
  );
}
