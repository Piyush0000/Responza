'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, X, Type, Coins, Eye, CheckCircle2, Info, Settings, ClipboardList, Sparkles, Zap } from '@/components/ui/icons';

import { useWallet } from '@/context/WalletContext';
import AppLayout from '@/components/layout/AppLayout';

import Input, { Textarea } from '@/components/ui/Input';
import Dropdown from '@/components/ui/Dropdown';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import styles from './create.module.css';

export default function CreateSurveyPage() {
  const router = useRouter();
  const [isPublishing, setIsPublishing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Research',
    reward: '',
    visibility: 'public',
    rewardType: 'wallet',
    themeColor: '#6366f1', // Default Indigo
    loaderUrl: '',         // Custom GIF URL
    couponCode: '',
    couponPlatform: '',
    duration: '1w',
    questions: [{ id: 'q1', text: '', options: ['', ''] }]
  });



  const palette = [
    { name: 'Indigo', hex: '#6366f1' },
    { name: 'Purple', hex: '#a855f7' },
    { name: 'Rose', hex: '#f43f5e' },
    { name: 'Ocean', hex: '#0ea5e9' },
    { name: 'Emerald', hex: '#10b981' },
    { name: 'Amber', hex: '#f59e0b' },
    { name: 'Orange', hex: '#f97316' },
    { name: 'Slate', hex: '#475569' },
  ];




  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addQuestion = () => {
    setFormData(prev => ({ 
      ...prev, 
      questions: [...prev.questions, { id: `q${Date.now()}`, text: '', options: ['', ''] }] 
    }));
  };

  const removeQuestion = (index: number) => {
    setFormData(prev => ({ 
      ...prev, 
      questions: prev.questions.filter((_, i) => i !== index) 
    }));
  };

  const updateQuestion = (index: number, text: string) => {
    const updated = [...formData.questions];
    updated[index].text = text;
    setFormData(prev => ({ ...prev, questions: updated }));
  };

  const addOption = (qIdx: number) => {
    const updated = [...formData.questions];
    const q = updated[qIdx];
    q.options = [...(q.options || []), ''];
    setFormData(prev => ({ ...prev, questions: updated }));
  };

  const updateOption = (qIdx: number, oIdx: number, text: string) => {
    const updated = [...formData.questions];
    const q = updated[qIdx];
    if (q.options) {
      q.options[oIdx] = text;
      setFormData(prev => ({ ...prev, questions: updated }));
    }
  };

  const removeOption = (qIdx: number, oIdx: number) => {
    const updated = [...formData.questions];
    const q = updated[qIdx];
    if (q.options) {
      q.options = q.options.filter((_, i) => i !== oIdx);
      setFormData(prev => ({ ...prev, questions: updated }));
    }
  };

  const { address: currentAddress } = useWallet();

  const handlePublish = async () => {
    if (!formData.title || !formData.description || !formData.category || formData.questions.some(q => !q.text)) {
      alert('Please fill out all required fields and ensure all questions have content.');
      return;
    }

    setIsPublishing(true);
    
    try {
      const payload = { 
        ...formData, 
        creatorAddress: currentAddress || '0xAnonymous' 
      };

      const res = await fetch('/api/surveys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) setShowSuccess(true);
    } catch (error) {
      console.error('Failed to publish', error);
    } finally {
      setIsPublishing(false);
    }
  };


  if (showSuccess) {
    return (
      <AppLayout title="Success!">
        <div className={styles.successOverlay}>
          <div className={styles.successIcon}>
            <CheckCircle2 size={48} />
          </div>
          <h1 className={styles.pageTitle}>Survey Published Successfully!</h1>
          <p className={styles.pageDesc}>
            Your survey "{formData.title}" is now live and collecting responses.
          </p>
          <div style={{ marginTop: 'var(--space-8)', display: 'flex', gap: 'var(--space-4)', justifyContent: 'center' }}>
            <Button variant="ghost" onClick={() => setShowSuccess(false)}>
              Create Another
            </Button>
            <Button variant="primary" onClick={() => router.push('/surveys')}>
              Go to Surveys
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Create Survey">
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Create New Survey</h1>
          <p className={styles.pageDesc}>
            Design your custom survey. Add multi-choice options or leave empty for a swipe (Agree/Disagree) format.
          </p>
        </div>

        {/* Basic Info */}
        <div className={styles.formSection}>
          <h2 className={styles.formSectionTitle}>
            <Info size={20} /> Basic Information
          </h2>
          <div className={styles.formStack}>
            <Input
              label="Survey Title"
              placeholder="e.g., DeFi User Sentiment Analysis"
              required
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              id="survey-title-input"
              icon={<Type size={16} />}
            />
            <Textarea
              label="Description"
              placeholder="Describe what this survey is about..."
              required
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              id="survey-description-input"
            />
            <div className={styles.formStack}>
              <Input
                label="Reward Amount"
                placeholder="e.g., 25"
                value={formData.reward}
                onChange={(e) => handleInputChange('reward', e.target.value)}
                id="reward-input"
                icon={<Coins size={16} />}
                hint="SQT tokens per completion"
              />
            </div>

          </div>
        </div>

        {/* Dynamic Questions Builder */}
        <div className={styles.formSection}>
          <h2 className={styles.formSectionTitle}>
            <ClipboardList size={20} /> Question Builder ({formData.questions.length})
          </h2>
          
          <div className={styles.questionGrid}>
            {formData.questions.map((q, qIdx) => (
              <div key={q.id} className={styles.questionBlock}>
                <div className={styles.questionHead}>
                  <div className={styles.qNum}>Q{qIdx + 1}</div>
                  <input
                    className={styles.questionTitleInput}
                    placeholder="Type your question here..."
                    value={q.text}
                    onChange={(e) => updateQuestion(qIdx, e.target.value)}
                  />
                  <button onClick={() => removeQuestion(qIdx)} className={styles.removeQBtn}>
                    <X size={14} />
                  </button>
                </div>

                <div className={styles.optionsArea}>
                  <div className={styles.optionsLabel}>Options (Leave empty for Swipe)</div>
                  <div className={styles.optionsList}>
                    {q.options?.map((opt, oIdx) => (
                      <div key={oIdx} className={styles.optionItem}>
                        <div className={styles.optLetter}>{String.fromCharCode(65 + oIdx)}</div>
                        <input
                          className={styles.optionInput}
                          placeholder="Type option..."
                          value={opt}
                          onChange={(e) => updateOption(qIdx, oIdx, e.target.value)}
                        />
                        <button onClick={() => removeOption(qIdx, oIdx)} className={styles.removeOptBtn}>
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                    <button className={styles.addOptBtn} onClick={() => addOption(qIdx)}>
                      <Plus size={12} /> Add Option
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <button className={styles.addFullQBtn} onClick={addQuestion}>
              <Plus size={16} /> Add New Question Block
            </button>
          </div>
        </div>

        {/* Settings */}
        <div className={styles.formSection}>
          <h2 className={styles.formSectionTitle}>
            <Settings size={20} /> Platform Settings & Rewards
          </h2>
          <div className={styles.formGrid}>
            <Dropdown
              label="Visibility"
              options={[
                { value: 'public', label: 'Public' },
                { value: 'private', label: 'Private (Invite-Only)' },
                { value: 'token-gated', label: 'Reward Boosted' },
              ]}
              value={formData.visibility}
              onChange={(val) => handleInputChange('visibility', val)}
              placeholder="Select visibility"
            />
            <Dropdown
              label="Reward Fulfillment"
              options={[
                { value: 'wallet', label: 'Blockchain Wallet (MetaMask)' },
                { value: 'upi', label: 'UPI (India/Fintech)' },
                { value: 'coupon', label: 'Static Coupon Code' },
                { value: 'none', label: 'No Reward (Volunteer)' },
              ]}
              value={formData.rewardType}
              onChange={(val) => handleInputChange('rewardType', val)}
              placeholder="Select reward type"
            />
            <Dropdown
              label="Duration"
              options={[
                { value: '1d', label: '1 Day' },
                { value: '3d', label: '3 Days' },
                { value: '1w', label: '1 Week' },
                { value: 'unlimited', label: 'Forever' },
              ]}
              value={formData.duration}
              onChange={(val) => handleInputChange('duration', val)}
              placeholder="Select duration"
            />
          </div>

          {formData.rewardType === 'coupon' && (
            <div className={styles.formGrid} style={{ marginTop: '1.5rem', animation: 'fadeIn 0.4s ease' }}>
              <Input
                label="Coupon Reward Code"
                placeholder="e.g. AMAZON-1234-CODE"
                value={formData.couponCode}
                onChange={(e) => handleInputChange('couponCode', e.target.value)}
              />
              <Input
                label="Redemption Platform"
                placeholder="e.g. Amazon / Flipkart / Steam"
                value={formData.couponPlatform}
                onChange={(e) => handleInputChange('couponPlatform', e.target.value)}
              />
            </div>
          )}
        </div>

        {/* Aesthetic Customization */}
        <div className={styles.formSection}>
          <h2 className={styles.formSectionTitle}>
            <Sparkles size={20} /> Form Aesthetic Palette
          </h2>
          <div className={styles.paletteGrid}>
            {palette.map((color) => (
              <div 
                key={color.hex} 
                className={`${styles.colorOption} ${formData.themeColor === color.hex ? styles.activeColor : ''}`}
                style={{ '--theme': color.hex } as any}
                onClick={() => handleInputChange('themeColor', color.hex)}
                title={color.name}
              />
            ))}
            <div className={styles.customColorWrap}>
              <input 
                type="color" 
                className={styles.colorPicker}
                value={formData.themeColor}
                onChange={(e) => handleInputChange('themeColor', e.target.value)}
              />
              <span className={styles.customLabel}>Custom HEX</span>
            </div>
          </div>
          
          <div className={styles.loaderUploadArea} style={{ marginTop: '2.5rem' }}>
            <Input 
              label="Import Custom Survey Loader (GIF)"
              placeholder="Paste a link to your branded GIF animation..."
              value={formData.loaderUrl}
              onChange={(e) => handleInputChange('loaderUrl', e.target.value)}
              icon={<Zap size={16} />}
              hint="This GIF will be shown as the main loader for your participants."
            />
            {formData.loaderUrl && (
              <div className={styles.loaderPreview}>
                <img src={formData.loaderUrl} alt="Preview" />
                <span>Animation Preview</span>
              </div>
            )}
          </div>
        </div>






        {/* Actions */}
        <div className={styles.formActions}>
          <div className={styles.actionLeft}>
            <Button variant="ghost" size="md">Save Draft</Button>
          </div>
          <div className={styles.actionRight}>
            <Button 
              variant="outline" 
              size="md" 
              icon={<Eye size={18} />} 
              onClick={() => setShowPreview(true)}
            >
              Live Preview
            </Button>
            <Button 
              variant="primary" 
              size="lg" 
              onClick={handlePublish}
              loading={isPublishing}
            >
              Publish Research
            </Button>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <Modal open={showPreview} onClose={() => setShowPreview(false)} title="Survey Preview">
        <div className={styles.previewContent}>
          <div className={styles.mockPhone}>
            {/* Header */}
            <div className={styles.mockHeader}>
              <Sparkles size={16} /> <span>PREVIEW</span>
            </div>
            {/* Form */}
            <div className={styles.mockBody}>
              <div className={styles.mockStep}>Step 1 of {formData.questions.length}</div>
              <h3 className={styles.mockQuestion}>{formData.questions[0].text || 'Question text...'}</h3>
              
              <div className={styles.mockOptions}>
                {formData.questions[0].options?.filter(o => o.trim()).length ? (
                  formData.questions[0].options.map((opt, i) => (
                    opt && <div key={i} className={styles.mockOption}>{opt}</div>
                  ))
                ) : (
                  <div className={styles.mockSwipe}>
                    <div className={styles.swipeLeft}>← Disagree</div>
                    <div className={styles.swipeRight}>Agree →</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}


