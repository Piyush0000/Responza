'use client';

import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Zap } from '@/components/ui/icons';
import AppLayout from '@/components/layout/AppLayout';
import SurveyCard from '@/components/survey/SurveyCard';
import Button from '@/components/ui/Button';
import Tabs from '@/components/ui/Tabs';
import styles from './surveys.module.css';
import Link from 'next/link';
import Modal from '@/components/ui/Modal';
import { Survey, SurveyResponse } from '@/lib/types';

export default function SurveysPage() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [allResponses, setAllResponses] = useState<SurveyResponse[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSurvey, setSelectedSurvey] = useState<Survey | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [sRes, rRes] = await Promise.all([
          fetch('/api/surveys', { cache: 'no-store' }),
          fetch('/api/responses', { cache: 'no-store' })
        ]);
        const sData = await sRes.json();
        const rData = await rRes.json();
        setSurveys(sData);
        setAllResponses(rData);
      } catch (error) {
        console.error('Failed to fetch surveys', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  const filteredSurveys = surveys.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  const renderGrid = (items: Survey[]) => (
    <div className={styles.grid}>
      {items.map((survey) => (
        <SurveyCard 
          key={survey.id} 
          id={survey.id}
          title={survey.title}
          description={survey.description}
          category={survey.category}
          status={survey.status}
          responses={allResponses.filter(r => r.surveyId === survey.id).length}
          duration={survey.duration}
          reward={survey.reward}
          gradient={survey.gradient}
          onViewDetails={() => setSelectedSurvey(survey)}
        />
      ))}
      {items.length === 0 && !isLoading && (
        <div className={styles.emptyState}>
          <p>No surveys found matching your criteria.</p>
        </div>
      )}
    </div>
  );

  if (isLoading) {
    return (
      <AppLayout title="Surveys">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
          <div className="animate-float">
            <Zap size={48} style={{ color: 'var(--color-primary)' }} />
          </div>
        </div>
      </AppLayout>
    );
  }

  const selectedResponses = allResponses.filter(r => r.surveyId === selectedSurvey?.id);

  return (
    <AppLayout title="Surveys">
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <div className={styles.searchWrap}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search surveys..."
              className={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              id="survey-search"
            />
          </div>
        </div>
        <Link href="/create">
          <Button variant="primary" size="md" icon={<Zap size={16} />}>
            New Survey
          </Button>
        </Link>
      </div>

      <Tabs
        tabs={[
          {
            id: 'all',
            label: `All (${filteredSurveys.length})`,
            content: renderGrid(filteredSurveys),
          },
          {
            id: 'active',
            label: `Active (${filteredSurveys.filter((s) => s.status === 'active').length})`,
            content: renderGrid(filteredSurveys.filter((s) => s.status === 'active')),
          },
          {
            id: 'completed',
            label: `Completed (${filteredSurveys.filter((s) => s.status === 'completed').length})`,
            content: renderGrid(filteredSurveys.filter((s) => s.status === 'completed')),
          },
        ]}
      />

      <Modal 
        open={!!selectedSurvey} 
        onClose={() => setSelectedSurvey(null)} 
        title={`Project Analysis: ${selectedSurvey?.title}`}
      >
        {selectedSurvey && (
          <div className={styles.detailBody}>
            <div className={styles.detailStats}>
              <div className={styles.dStat}>
                <label>Total Responses</label>
                <div className={styles.dVal}>{selectedResponses.length}</div>
              </div>
              <div className={styles.dStat}>
                <label>Status</label>
                <div className={styles.dVal} style={{ color: 'var(--color-primary)' }}>{selectedSurvey.status}</div>
              </div>
            </div>

            <div className={styles.responsesList}>
              <h3 className={styles.listTitle}>Participant Responses</h3>
              {selectedResponses.length > 0 ? (
                <div className={styles.respTable}>
                  <div className={styles.respHeader}>
                    <span>ID</span>
                    <span>Submission</span>
                    <span>Consensus</span>
                  </div>
                  {selectedResponses.map((r) => (
                    <div key={r.id} className={styles.respRow}>
                      <span className={styles.respId}>{r.id.slice(-6)}</span>
                      <span className={styles.respDate}>{new Date(r.timestamp).toLocaleDateString()}</span>
                      <span className={styles.respPoints}>{Object.keys(r.answers).length} Points</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.respEmpty}>No responses yet for this project.</div>
              )}
            </div>
            
            <div style={{ marginTop: '2rem' }}>
              <Button variant="primary" fullWidth onClick={() => setSelectedSurvey(null)}>Close Analysis</Button>
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}


