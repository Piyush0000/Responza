'use client';

import { Wallet, ArrowUpRight, Trophy, Flame, Star, Gift } from '@/components/ui/icons';
import AppLayout from '@/components/layout/AppLayout';
import StatCard from '@/components/ui/StatCard';
import RewardCard from '@/components/rewards/RewardCard';
import Button from '@/components/ui/Button';
import styles from './rewards.module.css';

const rewards = [
  {
    name: 'DeFi Sentiment Analysis',
    description: 'Completed survey with 10 questions',
    amount: '25 SQT',
    status: 'earned' as const,
  },
  {
    name: 'NFT Marketplace UX',
    description: 'Completed survey with 12 questions',
    amount: '40 SQT',
    status: 'earned' as const,
  },
  {
    name: 'DAO Governance Participation',
    description: 'Completed survey with 8 questions',
    amount: '30 SQT',
    status: 'claimed' as const,
  },
  {
    name: 'Streak Bonus — 7 Days',
    description: '7-day completion streak reward',
    amount: '50 SQT',
    status: 'earned' as const,
    icon: <Flame size={24} />,
  },
  {
    name: 'Early Adopter Bonus',
    description: 'Joined during platform beta phase',
    amount: '100 SQT',
    status: 'claimed' as const,
    icon: <Star size={24} />,
  },
  {
    name: 'Referral Reward',
    description: 'Referred 3 new participants',
    amount: '75 SQT',
    status: 'pending' as const,
    icon: <Gift size={24} />,
  },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function RewardsPage() {
  return (
    <AppLayout title="Rewards">
      {/* Balance Overview */}
      <div className={styles.overview}>
        <div className={styles.balanceCard}>
          <div className={styles.balanceInfo}>
            <h3>Total Balance</h3>
            <div className={styles.balanceAmount}>1,284 SQT</div>
            <div className={styles.balanceSub}>≈ $384.20 USD</div>
          </div>
          <div className={styles.balanceActions}>
            <Button variant="primary" size="md">
              <Wallet size={16} /> Withdraw
            </Button>
            <Button variant="secondary" size="md">
              <ArrowUpRight size={16} /> Transfer
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.overview}>
        <StatCard
          label="Total Earned"
          value="1,584 SQT"
          trend={{ value: '+120 this week', direction: 'up' }}
          icon={<Trophy size={22} />}
          color="orange"
        />
        <StatCard
          label="Pending"
          value="75 SQT"
          trend={{ value: '1 reward pending', direction: 'neutral' }}
          icon={<Gift size={22} />}
          color="purple"
        />
        <StatCard
          label="Streak"
          value="7 Days"
          trend={{ value: 'Best: 14 days', direction: 'up' }}
          icon={<Flame size={22} />}
          color="red"
        />
      </div>

      {/* Streak Tracker */}
      <div className={styles.section}>
        <div className={styles.streakCard}>
          <div className={styles.streakHeader}>
            <span className={styles.streakTitle}>Weekly Streak</span>
            <span className={styles.streakCount}>🔥 7 Days</span>
          </div>
          <div className={styles.streakDays}>
            {days.map((day, i) => (
              <div
                key={day}
                className={`${styles.streakDay} ${i < 6 ? styles.completed : ''} ${i === 6 ? styles.today : ''}`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reward History */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Reward History</h2>
        <div className={styles.rewardList}>
          {rewards.map((reward, i) => (
            <RewardCard key={i} {...reward} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
