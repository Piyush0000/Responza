import { Coins } from '@/components/ui/icons';
import styles from './RewardCard.module.css';

interface RewardCardProps {
  name: string;
  description: string;
  amount: string;
  status: 'earned' | 'pending' | 'claimed';
  icon?: React.ReactNode;
}

export default function RewardCard({
  name,
  description,
  amount,
  status,
  icon,
}: RewardCardProps) {
  const statusLabels: Record<string, string> = {
    earned: 'Earned',
    pending: 'Pending',
    claimed: 'Claimed',
  };

  return (
    <div className={styles.card}>
      <div className={styles.iconWrap}>
        {icon || <Coins size={24} />}
      </div>
      <div className={styles.info}>
        <div className={styles.name}>{name}</div>
        <div className={styles.desc}>{description}</div>
        <div className={styles.amount}>{amount}</div>
      </div>
      <span className={`${styles.status} ${styles[status]}`}>
        {statusLabels[status]}
      </span>
    </div>
  );
}
