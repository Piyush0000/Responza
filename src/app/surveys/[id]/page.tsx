'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ChevronRight,
  Users,
  Clock,
  Coins,
  FileQuestion,
  CheckCircle2,
  Shield,
  Zap,
  Share2,
} from '@/components/ui/icons';
import AppLayout from '@/components/layout/AppLayout';
import Button from '@/components/ui/Button';
import styles from './surveyDetail.module.css';
import { Survey } from '@/lib/types';

export default function SurveyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchSurvey() {
      try {
        const res = await fetch('/api/surveys', { cache: 'no-store' });
        const surveys: Survey[] = await res.json();
        const found = surveys.find(s => s.id === id);
        if (found) {
          setSurvey(found);
        } else {
          // If not found in API, check if it's one of the legacy categories to avoid total break
          // but mainly we want the real one
          console.warn('Survey not found in real database');
        }
      } catch (error) {
        console.error('Failed to fetch survey', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchSurvey();
  }, [id]);

  if (isLoading) {
    return (
      <AppLayout title="Loading Survey...">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
          <Zap size={48} className="animate-pulse" color="var(--color-primary)" />
        </div>
      </AppLayout>
    );
  }

  if (!survey) {
    return (
      <AppLayout title="Survey Not Found">
        <div style={{ padding: '4rem', textAlign: 'center' }}>
          <h2>Survey Not Found</h2>
          <p>The survey you are looking for might have been deleted or moved.</p>
          <div style={{ marginTop: '2rem' }}>
            <Button variant="primary" onClick={() => router.push('/surveys')}>Back to Surveys</Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Survey Details">
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.breadcrumb}>
          <Link href="/surveys">Surveys</Link>
          <ChevronRight size={14} />
          <span>{survey.title}</span>
        </div>

        <span className={styles.category}>{survey.category}</span>
        <h1 className={styles.title}>{survey.title}</h1>
        <p className={styles.desc}>{survey.description}</p>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <Users size={16} /> {survey.responses} responses
          </span>
          <span className={styles.metaItem}>
            <Clock size={16} /> {survey.duration}
          </span>
          <span className={styles.metaItem}>
            <FileQuestion size={16} /> {survey.questions.length} questions
          </span>
          <span className={styles.metaItem}>
            <Coins size={16} /> Reward: {survey.reward} SQT
          </span>
        </div>

        <div className={styles.actions}>
          <Link href={`/s/${id}`}>
            <Button variant="primary" size="lg">
              <Zap size={18} /> Take Survey
            </Button>
          </Link>
          <Button 
            variant="secondary" 
            size="lg" 
            icon={<Share2 size={18} />}
            onClick={() => {
              navigator.clipboard.writeText(`${window.location.origin}/s/${id}`);
              alert('Public survey link copied to clipboard!');
            }}
          >
            Share Public Link
          </Button>
        </div>
      </div>

      {/* Info Cards */}
      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <h3 className={styles.infoCardTitle}>Research Participation</h3>
          <div className={styles.infoList}>
            <div className={styles.infoListItem}>
              <CheckCircle2 size={14} className={styles.checkIcon} />
              Review each point or question presented
            </div>
            <div className={styles.infoListItem}>
              <CheckCircle2 size={14} className={styles.checkIcon} />
              Swipe or select based on your sentiment
            </div>
            <div className={styles.infoListItem}>
              <CheckCircle2 size={14} className={styles.checkIcon} />
              Verify your consensus on-chain
            </div>
            <div className={styles.infoListItem}>
              <CheckCircle2 size={14} className={styles.checkIcon} />
              Earn {survey.reward} tokens upon completion
            </div>
          </div>
        </div>

        <div className={styles.infoCard}>
          <h3 className={styles.infoCardTitle}>Privacy & Integrity</h3>
          <div className={styles.infoList}>
            <div className={styles.infoListItem}>
              <Shield size={14} className={styles.checkIcon} />
              Responses are fully anonymized
            </div>
            <div className={styles.infoListItem}>
              <Shield size={14} className={styles.checkIcon} />
              Zero-knowledge proof verification
            </div>
            <div className={styles.infoListItem}>
              <Shield size={14} className={styles.checkIcon} />
              No personal data linkage
            </div>
            <div className={styles.infoListItem}>
              <Shield size={14} className={styles.checkIcon} />
              Encrypted decentralised storage
            </div>
          </div>
        </div>

        <div className={styles.infoCard}>
          <h3 className={styles.infoCardTitle}>Token Distribution</h3>
          <div className={styles.infoList}>
            <div className={styles.infoListItem}>
              <Coins size={14} className={styles.checkIcon} />
              Automatic payout to linked wallet
            </div>
            <div className={styles.infoListItem}>
              <Coins size={14} className={styles.checkIcon} />
              Verified contributor status badge
            </div>
            <div className={styles.infoListItem}>
              <Coins size={14} className={styles.checkIcon} />
              Staking rewards for repeated participation
            </div>
            <div className={styles.infoListItem}>
              <Coins size={14} className={styles.checkIcon} />
              Community governance voting weight
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

