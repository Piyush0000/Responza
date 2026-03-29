import Link from 'next/link';
import { Users, Clock, Coins, Share2 } from '@/components/ui/icons';
import styles from './SurveyCard.module.css';

interface SurveyCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'active' | 'completed' | 'draft';
  responses: number;
  duration: string;
  reward: string;
  gradient?: number;
  imageUrl?: string;
  onViewDetails?: () => void;
}

export default function SurveyCard({
  id,
  title,
  description,
  category,
  status,
  responses,
  duration,
  reward,
  gradient = 1,
  imageUrl,
  onViewDetails,
}: SurveyCardProps) {

  const gradientClass = styles[`gradient${((gradient - 1) % 5) + 1}` as keyof typeof styles] || styles.gradient1;

  return (
    <Link href={`/surveys/${id}`} className={styles.card} id={`survey-card-${id}`}>
      <div className={`${styles.banner} ${!imageUrl ? gradientClass : ''}`}>
        {imageUrl && <img src={imageUrl} alt="" className={styles.bannerImg} />}
        <span className={`${styles.statusBadge} ${styles[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      <div className={styles.body}>
        <div className={styles.header}>
          <div className={styles.category}>{category}</div>
          <button 
            className={styles.shareBtn} 
            onClick={(e) => {
              e.preventDefault();
              navigator.clipboard.writeText(`${window.location.origin}/s/${id}`);
              alert('Public link copied to clipboard!');
            }}
            title="Copy Public Link"
          >
            <Share2 size={14} />
          </button>
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <Users size={13} />
            {responses}
          </span>
          <span className={styles.reward}>
            <Coins size={13} />
            {reward}
          </span>
        </div>
        
        {onViewDetails && (
          <button 
            className={styles.detailsBtn}
            onClick={(e) => {
              e.preventDefault();
              onViewDetails();
            }}
          >
            <Clock size={14} /> View Insights
          </button>
        )}
      </div>
    </Link>


  );
}
