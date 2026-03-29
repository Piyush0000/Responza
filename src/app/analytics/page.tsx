'use client';

import { useState, useEffect } from 'react';
import {
  BarChart3,
  Users,
  Target,
  Timer,
  Zap,
} from '@/components/ui/icons';
import AppLayout from '@/components/layout/AppLayout';
import StatCard from '@/components/ui/StatCard';
import ChartCard from '@/components/analytics/ChartCard';
import Button from '@/components/ui/Button';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from '@/components/analytics/Charts';
import styles from './analytics.module.css';
import { Survey, SurveyResponse } from '@/lib/types';

export default function AnalyticsPage() {
  const [data, setData] = useState<{ surveys: Survey[], responses: SurveyResponse[] }>({ surveys: [], responses: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [surveysRes, responsesRes] = await Promise.all([
          fetch('/api/surveys', { cache: 'no-store' }),
          fetch('/api/responses', { cache: 'no-store' })
        ]);
        const surveys = await surveysRes.json();
        const responses = await responsesRes.json();
        setData({ surveys, responses });
      } catch (error) {
        console.error('Failed to fetch analytics', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  // Calculate chart data
  const agreeCount = data.responses.reduce((acc, r) => acc + Object.values(r.answers).filter(a => a === 'agree').length, 0);
  const disagreeCount = data.responses.reduce((acc, r) => acc + Object.values(r.answers).filter(a => a === 'disagree').length, 0);
  
  const sentimentData = [
    { name: 'Agree', value: agreeCount || 1, color: '#00C48C' },
    { name: 'Disagree', value: disagreeCount || 1, color: '#FF4757' },
  ];

  const distributionData = data.surveys.slice(0, 6).map(s => {
    const sResp = data.responses.filter(r => r.surveyId === s.id);
    const sAgree = sResp.reduce((acc, r) => acc + Object.values(r.answers).filter(a => a === 'agree').length, 0);
    const sDisagree = sResp.reduce((acc, r) => acc + Object.values(r.answers).filter(a => a === 'disagree').length, 0);
    return {
      name: s.title.slice(0, 5) + '...',
      agree: sAgree,
      disagree: sDisagree
    };
  });

  if (isLoading) return (
    <AppLayout title="Analytics">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <Zap size={48} className="animate-pulse" color="var(--color-primary)" />
      </div>
    </AppLayout>
  );

  return (
    <AppLayout title="Analytics">
      {/* Stats */}
      <div className={styles.grid}>
        <StatCard
          label="Total Responses"
          value={data.responses.length.toLocaleString()}
          trend={{ value: '+18% vs last week', direction: 'up' }}
          icon={<BarChart3 size={22} />}
          color="purple"
        />
        <StatCard
          label="Active Surveys"
          value={data.surveys.length}
          trend={{ value: '+8%', direction: 'up' }}
          icon={<Target size={22} />}
          color="blue"
        />
        <StatCard
          label="Avg Completion Rate"
          value="94.2%"
          trend={{ value: '+2.4%', direction: 'up' }}
          icon={<Users size={22} />}
          color="green"
        />
        <StatCard
          label="Reward Pool"
          value={`${(data.responses.length * 25).toLocaleString()} SQT`}
          trend={{ value: '+1,200 today', direction: 'up' }}
          icon={<Timer size={22} />}
          color="cyan"
        />
      </div>

      {/* Charts */}
      <div className={styles.chartGrid}>
        <ChartCard
          title="Consensus Breakdown"
          subtitle="Agree vs Disagree per Survey"
          action={<Button variant="ghost" size="sm">Export</Button>}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={distributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid var(--border-default)',
                  borderRadius: '12px',
                  boxShadow: 'var(--shadow-lg)'
                }}
              />
              <Bar dataKey="agree" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="disagree" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Overall Sentiment" subtitle="Cumulative platform sentiment">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={sentimentData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {sentimentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Performance Table */}
      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>Survey Performance</h3>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Survey Name</th>
              <th>Category</th>
              <th>Responses</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.surveys.map((survey) => (
              <tr key={survey.id}>
                <td className={styles.surveyName}>{survey.title}</td>
                <td>{survey.category}</td>
                <td>{data.responses.filter(r => r.surveyId === survey.id).length.toLocaleString()}</td>
                <td>
                  <span className={`${styles.statusDot} ${styles[`dot${survey.status.charAt(0).toUpperCase()}${survey.status.slice(1)}` as keyof typeof styles]}`} />
                  {survey.status}
                </td>
              </tr>
            ))}
            {data.surveys.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  No performance data available yet. Build your first survey to begin tracking.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}

