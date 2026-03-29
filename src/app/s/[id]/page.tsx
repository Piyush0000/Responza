'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronRight, ChevronLeft, Sparkles, CheckCircle2, Zap, ThumbsUp, ThumbsDown } from '@/components/ui/icons';

import Button from '@/components/ui/Button';
import { Survey } from '@/lib/types';
import styles from './public-survey.module.css';

export default function PublicSurveyPage() {
  const { id } = useParams();
  const router = useRouter();
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [step, setStep] = useState<'questions' | 'reward'>('questions');

  const [rewardDetails, setRewardDetails] = useState('');
  const [answers, setAnswers] = useState<Record<string, 'agree' | 'disagree' | string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchSurvey() {
      try {
        const res = await fetch(`/api/surveys`);
        const surveys: Survey[] = await res.json();
        const found = surveys.find(s => s.id === id);
        if (found) {
          setSurvey(found);
        } else {
          router.push('/');
        }
      } catch (error) {
        console.error('Failed to fetch survey', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchSurvey();
  }, [id, router]);

  const handleAnswer = (choice: string) => {
    if (!survey) return;
    
    const questionId = survey.questions[currentIdx].id;
    setAnswers({ ...answers, [questionId]: choice as any });
    
    if (currentIdx < survey.questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      if (survey.rewardType === 'none') {
        submit('');
      } else {
        setStep('reward');
      }
    }
  };

  const connectWallet = async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        if (accounts.length > 0) {
          setRewardDetails(accounts[0]);
        }
      } catch (err) {
        console.error('Wallet connection failed', err);
      }
    } else {
      alert('MetaMask not found. Please install it or enter address manually.');
    }
  };

  const submit = async (details: string) => {
    setIsSubmitting(true);
    
    try {
      await fetch('/api/responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          surveyId: id, 
          answers, 
          rewardDetails: details 
        }),
      });
      setIsDone(true);
    } catch (error) {
      console.error('Failed to submit', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          {survey?.loaderUrl ? (
            <img src={survey.loaderUrl} alt="Loading..." className={styles.customLoader} />
          ) : (
            <Zap size={48} className="animate-pulse" color="var(--color-primary)" />
          )}
          <p>Loading Survey...</p>
        </div>
      </div>
    );
  }


  if (isDone) {
    return (
      <div className={`${styles.container} ${styles.successBg}`}>
        <div className={styles.card}>
          <div className={styles.successGlow} />
          <div className={styles.doneIcon}>
            <div className={styles.doneIconInner}>
              <CheckCircle2 size={64} />
            </div>
          </div>
          <h1 className={styles.successTitle}>Research Verified!</h1>
          <p className={styles.successDesc}>
            Thank you for contributing to decentralized research. Your response has been securely recorded on Responza.
          </p>

          {survey?.rewardType === 'coupon' && survey.couponCode && (
            <div className={styles.couponClaimBox} style={{ animation: ' fadeInUp 0.5s ease both' }}>
              <div className={styles.claimPlatform}>{survey.couponPlatform || 'Digital'} Reward</div>
              <div className={styles.claimCode}>{survey.couponCode}</div>
              <div className={styles.claimHint}>Copy and redeem on {survey.couponPlatform || 'the platform'}.</div>
            </div>
          )}

          <div className={styles.successStats}>
            <div className={styles.statLine}>
              <span>Status</span>
              <span className={styles.verifiedText}>Verified</span>
            </div>
          </div>
          <div style={{ marginTop: '2.5rem', width: '100%' }}>
            <Button variant="primary" size="lg" fullWidth onClick={() => router.push('/')}>
              Explore More Researches
            </Button>
          </div>
        </div>
      </div>
    );
  }



  if (!survey) return null;

  const currentQuestion = survey.questions[currentIdx];
  const progress = ((currentIdx + 1) / survey.questions.length) * 100;
  const validOptions = currentQuestion.options?.filter(o => o.trim()) || [];
  const optionsCount = validOptions.length;
  
  // Interaction Logic: 0 or 2 options => Swipe, >2 options => Tap
  const useSwipe = optionsCount === 0 || optionsCount === 2;
  const useTap = optionsCount > 2;
  
  // Swipe mappings for 2-option questions
  const leftLabel = optionsCount === 2 ? validOptions[0] : 'Disagree';
  const rightLabel = optionsCount === 2 ? validOptions[1] : 'Agree';
  
  // Dynamic colorful themes
  const currentThemeIdx = (currentIdx % 5) + 1;
  const successThemeIdx = 3; // Emerald for success/reward
  const gradientIdx = step === 'questions' ? currentThemeIdx : successThemeIdx;
  
  // Use custom themeColor if available, otherwise fallback to index-based colors
  const colorVar = survey.themeColor || `var(--color-gradient-${gradientIdx})`;

  return (
    <div 
      className={`${styles.container} ${styles[`theme${gradientIdx}`]}`}
      style={{ '--theme-color': colorVar } as any}
    >

      <div className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}><Sparkles size={18} /></div>
          <span>Responza</span>
        </div>
        <div className={styles.progressContainer}>
          <div className={styles.progressBar} style={{ width: `${progress}%`, background: colorVar }} />
        </div>
        <div className={styles.walletPin}><Zap size={14} /> 0x7...fD</div>
      </div>

      <div className={styles.main}>
        {step === 'questions' ? (
          <div className={styles.card}>
            <div className={styles.cardGlow} />
            <div className={styles.meta}>
              <span className={styles.category} style={{ color: colorVar, background: `${colorVar}15` }}>
                {survey.category}
              </span>
              <span className={styles.step}>Question {currentIdx + 1} of {survey.questions.length}</span>
            </div>
            
            <h2 className={styles.question}>{currentQuestion.text}</h2>
            
            <div className={styles.interactionHint}>
              {useSwipe ? 'Swipe left/right to decide' : 'Tap an option to answer'}
            </div>

            <div className={styles.actions}>
              {useTap ? (
                <div className={styles.optionsGrid}>
                  {validOptions.map((opt, i) => (
                    <button 
                      key={i} 
                      className={styles.optionBtn}
                      onClick={() => handleAnswer(opt)}
                      disabled={isSubmitting}
                      style={{ '--hover-color': colorVar } as any}
                    >
                      <div className={styles.optLetter}>{String.fromCharCode(65 + i)}</div>
                      <span>{opt}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className={styles.swipeActions}>
                  <button 
                    className={`${styles.swipeBtn} ${styles.disagree}`}
                    onClick={() => handleAnswer(leftLabel)}
                    disabled={isSubmitting}
                  >
                    <div className={styles.btnIcon}><ChevronLeft size={24} /></div>
                    <span>{leftLabel}</span>
                  </button>
                  
                  <button 
                    className={`${styles.swipeBtn} ${styles.agree}`}
                    onClick={() => handleAnswer(rightLabel)}
                    disabled={isSubmitting}
                    style={{ background: colorVar, color: 'white' }}
                  >
                    <span>{rightLabel}</span>
                    <div className={styles.btnIcon}><ChevronRight size={24} /></div>
                  </button>
                </div>
              )}
            </div>

            <div className={styles.optionalFeedback}>
              <div className={styles.feedbackLabel}>Optional Feedback</div>
              <div className={styles.feedbackIcons}>
                <button className={styles.feedbackBtn} title="Like Question">
                  <ThumbsUp size={18} />
                </button>
                <button className={styles.feedbackBtn} title="Dislike Question">
                  <ThumbsDown size={18} />
                </button>
              </div>
            </div>
          </div>
        ) : (

          <div className={styles.card}>
            <div className={styles.cardGlow} />
            <div className={styles.rewardHeader}>
              <div className={styles.rewardIconBig}>
                <Zap size={32} />
              </div>
              <h2 className={styles.rewardTitle}>Fulfillment Identity</h2>
              <p className={styles.rewardSubtitle}>Please provide your details below to claim your verified reward.</p>
            </div>


            <div className={styles.rewardForm}>
              {survey.rewardType === 'wallet' && (
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Metamask / Web3 Address</label>
                  <div className={styles.inputWithAction}>
                    <input 
                      type="text" 
                      className={styles.rewardInput} 
                      placeholder="0x7..." 
                      value={rewardDetails}
                      onChange={(e) => setRewardDetails(e.target.value)}
                    />
                    {!rewardDetails && (
                      <button className={styles.connectBtn} onClick={connectWallet}>
                        Connect Wallet
                      </button>
                    )}
                  </div>
                  <p className={styles.fieldHint}>Tokens will be air-dropped to this verified wallet.</p>
                </div>
              )}


              {survey.rewardType === 'upi' && (
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>UPI ID for Payout</label>
                  <input 
                    type="text" 
                    className={styles.rewardInput} 
                    placeholder="name@upi / vpa" 
                    value={rewardDetails}
                    onChange={(e) => setRewardDetails(e.target.value)}
                  />
                  <p className={styles.fieldHint}>Direct bank transfer via UPI once the response is verified.</p>
                </div>
              )}

              {survey.rewardType === 'coupon' && (
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Custom Redemption Identity</label>
                  <input 
                    type="text" 
                    className={styles.rewardInput} 
                    placeholder="User ID / Member Code" 
                    value={rewardDetails}
                    onChange={(e) => setRewardDetails(e.target.value)}
                  />
                  <p className={styles.fieldHint}>Specify your identity for coupon or manual credit fulfillment.</p>
                </div>
              )}

              {survey.rewardType === 'none' && (
                <div className={styles.noneNotice}>
                  <p>This research is volunteer-based. No additional details are required.</p>
                </div>
              )}

              <Button 
                variant="primary" 
                size="lg" 
                fullWidth 
                onClick={() => submit(rewardDetails)}
                disabled={isSubmitting || (survey.rewardType !== 'none' && !rewardDetails)}
              >
                {isSubmitting ? 'Verifying...' : 'Submit & Secure Reward'}
              </Button>
            </div>

          </div>
        )}
      </div>


      <footer className={styles.footer}>
        <div className={styles.footerLeft}>
          <div className={styles.surveyTitle}>{survey.title}</div>
          <div className={styles.powered}>Secured by Blockchain-Identity</div>
        </div>
      </footer>
    </div>
  );
}


