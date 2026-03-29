'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import Button from '@/components/ui/Button';
import { User, Wallet, Gift, Calendar, Edit3, Settings, Shield, LogOut } from '@/components/ui/icons';
import styles from './profile.module.css';

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching user profile
    setTimeout(() => {
      setProfile({
        name: 'John Doe',
        avatar: 'JD',
        wallet: '0x7a3...F29d',
        email: 'john.doe@example.com',
        bio: 'Blockchain researcher & DeFi enthusiast. Building the future of decentralized insights.',
        joinedAt: 'March 2026',
        stats: {
          surveysCreated: 12,
          totalResponses: 1240,
          tokensEarned: 1250,
        }
      });
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) return <AppLayout title="Profile"><div>Loading...</div></AppLayout>;

  return (
    <AppLayout title="Profile">
      <div className={styles.container}>
        {/* Profile Header */}
        <div className={styles.header}>
          <div className={styles.avatarLarge}>{profile.avatar}</div>
          <div className={styles.headerInfo}>
            <div className={styles.nameRow}>
              <h1>{profile.name}</h1>
              <Button variant="secondary" size="sm" icon={<Edit3 size={14} />}>Edit Profile</Button>
            </div>
            <p className={styles.bio}>{profile.bio}</p>
            <div className={styles.metaRow}>
              <div className={styles.metaItem}><Calendar size={14} /> Joined {profile.joinedAt}</div>
              <div className={styles.metaItem}><Wallet size={14} /> {profile.wallet}</div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}><User size={20} /></div>
            <div className={styles.statValue}>{profile.stats.surveysCreated}</div>
            <div className={styles.statLabel}>Surveys Created</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}><Gift size={20} /></div>
            <div className={styles.statValue}>{profile.stats.tokensEarned} SQT</div>
            <div className={styles.statLabel}>Tokens Earned</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}><Edit3 size={20} /></div>
            <div className={styles.statValue}>{profile.stats.totalResponses}</div>
            <div className={styles.statLabel}>Total Responses</div>
          </div>
        </div>

        {/* Settings & Sections */}
        <div className={styles.sections}>
          <div className={styles.section}>
            <h3>Account Settings</h3>
            <div className={styles.settingItem}>
              <div className={styles.settingIcon}><User size={18} /></div>
              <div className={styles.settingContent}>
                <div className={styles.settingTitle}>Personal Information</div>
                <div className={styles.settingDesc}>Change your name, email, and bio.</div>
              </div>
              <ChevronRight size={16} />
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingIcon}><Shield size={18} /></div>
              <div className={styles.settingContent}>
                <div className={styles.settingTitle}>Security & Privacy</div>
                <div className={styles.settingDesc}>Manage your password and active sessions.</div>
              </div>
              <ChevronRight size={16} />
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingIcon}><Settings size={18} /></div>
              <div className={styles.settingContent}>
                <div className={styles.settingTitle}>Platform Preferences</div>
                <div className={styles.settingDesc}>Customize your experience and notifications.</div>
              </div>
              <ChevronRight size={16} />
            </div>
          </div>

          <div className={styles.section}>
            <h3>Danger Zone</h3>
            <div className={styles.logoutBtn}>
              <LogOut size={18} /> <span>Sign Out of Account</span>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function ChevronRight({ size, className }: { size: number; className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
