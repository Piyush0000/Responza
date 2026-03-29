'use client';

import { useState, useEffect } from 'react';
import {
  ClipboardList,
  Users,
  TrendingUp,
  Coins,
  ArrowRight,
  Zap,
} from '@/components/ui/icons';
import AppLayout from '@/components/layout/AppLayout';
import StatCard from '@/components/ui/StatCard';
import Button from '@/components/ui/Button';
import SurveyCard from '@/components/survey/SurveyCard';
import ChartCard from '@/components/analytics/ChartCard';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from '@/components/analytics/Charts';
import styles from './dashboard.module.css';
import Link from 'next/link';
import { Survey, DashboardStats } from '@/lib/types';

const chartData = [
  { name: 'Mon', responses: 120 },
  { name: 'Tue', responses: 198 },
  { name: 'Wed', responses: 340 },
  { name: 'Thu', responses: 280 },
  { name: 'Fri', responses: 420 },
  { name: 'Sat', responses: 380 },
  { name: 'Sun', responses: 510 },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsRes, surveysRes] = await Promise.all([
          fetch('/api/stats', { cache: 'no-store' }),
          fetch('/api/surveys', { cache: 'no-store' })
        ]);
        const statsData = await statsRes.json();
        const surveysData = await surveysRes.json();
        setStats(statsData);
        setSurveys(surveysData.slice(0, 3));
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <AppLayout title="Dashboard">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', flexDirection: 'column' }}>
          <div className="animate-float">
            <Zap size={64} style={{ color: 'var(--color-primary)' }} />
          </div>
          <h2 style={{ marginTop: 'var(--space-6)', fontWeight: '800' }}>Synchronizing Data...</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Preparing your research workspace</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Dashboard">
      {/* Welcome Card */}
      <div className={styles.welcomeCard}>
        <div className={styles.welcomeText}>
          <h2>Welcome back, Piyush 👋</h2>
          <p>You have {surveys.length} active surveys collecting responses and 2 rewards ready to claim.</p>
        </div>
        <div className={styles.welcomeActions}>
          <Link href="/create">
            <Button variant="primary" size="md">Create Survey</Button>
          </Link>
          <Link href="/surveys">
            <Button variant="secondary" size="md">Browse Surveys</Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={styles.grid}>
        <StatCard
          label="Total Surveys"
          value={stats?.totalSurveys || 0}
          trend={{ value: '+3 this week', direction: 'up' }}
          icon={<ClipboardList size={22} />}
          color="purple"
        />
        <StatCard
          label="Total Responses"
          value={stats?.activeResponses.toLocaleString() || 0}
          trend={{ value: '+18% vs last week', direction: 'up' }}
          icon={<Users size={22} />}
          color="blue"
        />
        <StatCard
          label="Completion Rate"
          value={stats?.completionRate || '0%'}
          trend={{ value: '+2.4%', direction: 'up' }}
          icon={<TrendingUp size={22} />}
          color="green"
        />
        <StatCard
          label="Tokens Earned"
          value={`${stats?.tokensEarned || 0} SQT`}
          trend={{ value: '+120 this week', direction: 'up' }}
          icon={<Coins size={22} />}
          color="orange"
        />
      </div>

      {/* Charts */}
      <div className={styles.chartGrid}>
        <ChartCard title="Response Trends" subtitle="Last 7 days">
          <ResponsiveContainer width="100%" height="280px">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid var(--border-default)',
                  borderRadius: '12px',
                  fontSize: '13px',
                  boxShadow: 'var(--shadow-lg)'
                }}
              />
              <Area
                type="monotone"
                dataKey="responses"
                stroke="#6366f1"
                strokeWidth={3}
                fill="url(#areaGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Activity */}
        <div className={styles.activitySection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Recent Activity</h3>
          </div>
          <div className={styles.activityList}>
            {stats?.recentActivity.map((activity) => (
              <div key={activity.id} className={styles.activityItem}>
                <div className={`${styles.activityIcon} ${styles[activity.type]}`}>
                  <Zap size={14} />
                </div>
                <div className={styles.activityInfo}>
                  <div className={styles.activityTitle}>{activity.message}</div>
                  <div className={styles.activityTime}>{activity.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Surveys */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Recent Surveys</h3>
          <Link href="/surveys" className={styles.sectionAction}>
            View All <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />
          </Link>
        </div>
        <div className={styles.surveyGrid}>
          {surveys.map((survey) => (
            <SurveyCard 
              key={survey.id} 
              id={survey.id}
              title={survey.title}
              description={survey.description}
              category={survey.category}
              status={survey.status}
              responses={survey.responses}
              duration={survey.duration}
              reward={survey.reward}
              gradient={survey.gradient}
            />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

