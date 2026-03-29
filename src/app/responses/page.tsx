'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { SurveyResponse, Survey } from '@/lib/types';
import { ClipboardList, Clock, Filter, CheckCircle2, ChevronRight } from '@/components/ui/icons';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import styles from './responses.module.css';

export default function ResponsesPage() {
  const [responses, setResponses] = useState<SurveyResponse[]>([]);
  const [surveys, setSurveys] = useState<Record<string, Survey>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [selectedResponse, setSelectedResponse] = useState<SurveyResponse | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [respRes, surveyRes] = await Promise.all([
          fetch('/api/responses', { cache: 'no-store' }),
          fetch('/api/surveys', { cache: 'no-store' })
        ]);
        
        const respData = await respRes.json();
        const surveyData = await surveyRes.json();
        
        // Map surveys by ID for easy lookup
        const surveyMap: Record<string, Survey> = {};
        surveyData.forEach((s: Survey) => {
          surveyMap[s.id] = s;
        });
        
        setResponses(respData);
        setSurveys(surveyMap);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  const openDetail = (resp: SurveyResponse) => {
    setSelectedResponse(resp);
  };

  if (isLoading) return <AppLayout title="Responses"><div>Loading...</div></AppLayout>;

  return (
    <AppLayout title="All Survey Responses">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statVal}>{responses.length}</span>
              <span className={styles.statLabel}>Total Responses</span>
            </div>
          </div>
          <div className={styles.filters}>
            <button className={styles.filterBtn}><Filter size={14} /> Filter</button>
          </div>
        </div>

        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <div className={styles.col}>ID</div>
            <div className={styles.col}>Survey Name</div>
            <div className={styles.col}>Submission Date</div>
            <div className={styles.col}>Answers</div>
            <div className={styles.col}>Action</div>
          </div>
          
          {responses.map((resp) => {
            const survey = surveys[resp.surveyId];
            return (
              <div key={resp.id} className={styles.row}>
                <div className={styles.col}><span className={styles.idChip}>{resp.id.slice(-5)}</span></div>
                <div className={styles.col}>
                  <div className={styles.surveyName}>{survey?.title || 'Unknown Survey'}</div>
                  <div className={styles.surveyCat}>{survey?.category || 'General'}</div>
                </div>
                <div className={styles.col}>
                  <div className={styles.date}>{new Date(resp.timestamp).toLocaleDateString()}</div>
                  <div className={styles.time}>{new Date(resp.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                </div>
                <div className={styles.col}>
                  <div className={styles.answerCount}>{Object.keys(resp.answers).length} Verified Points</div>
                </div>
                <div className={styles.col}>
                  <button className={styles.viewBtn} onClick={() => openDetail(resp)}>
                    View Detail <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
          
          {responses.length === 0 && (
            <div className={styles.empty}>
              <ClipboardList size={48} />
              <p>No responses collected yet.</p>
            </div>
          )}
        </div>
      </div>

      <Modal 
        open={!!selectedResponse} 
        onClose={() => setSelectedResponse(null)} 
        title="Research Response Detail"
      >
        {selectedResponse && (
          <div className={styles.detailView}>
            <div className={styles.detailMeta}>
              <div className={styles.metaItem}>
                <label>Survey</label>
                <div>{surveys[selectedResponse.surveyId]?.title}</div>
              </div>
              <div className={styles.metaItem}>
                <label>Participant ID</label>
                <div>{selectedResponse.id.slice(0, 12)}...</div>
              </div>
              <div className={styles.metaItem}>
                <label>Reward Payout To</label>
                <div className={styles.addressChip}>{selectedResponse.rewardDetails || 'Not Provided'}</div>
              </div>
            </div>

            <div className={styles.answerList}>
              <h3 className={styles.listTitle}>Verified Answers</h3>
              {surveys[selectedResponse.surveyId]?.questions.map((q, i) => (
                <div key={q.id} className={styles.ansBlock}>
                  <div className={styles.ansQ}>Q{i + 1}: {q.text}</div>
                  <div className={styles.ansA}>
                    <CheckCircle2 size={14} /> 
                    <span>{selectedResponse.answers[q.id]}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.detailActions}>
              <Button variant="primary" fullWidth onClick={() => setSelectedResponse(null)}>
                Close Detail
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AppLayout>
  );
}

