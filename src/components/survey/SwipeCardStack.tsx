'use client';

import { useState, useCallback, useMemo } from 'react';
import { motion, useMotionValue, useTransform, animate, PanInfo } from 'framer-motion';
import {
  ThumbsDown,
  Minus,
  ThumbsUp,
  MessageCircle,
  HelpCircle,
  CheckCircle2,
} from '@/components/ui/icons';
import ProgressBar from '@/components/ui/ProgressBar';
import Button from '@/components/ui/Button';
import styles from './SwipeCardStack.module.css';

interface Question {
  id: string;
  text: string;
  hint?: string;
  imageUrl?: string;
}

interface SwipeCardStackProps {
  surveyTitle: string;
  questions: Question[];
  onComplete?: (answers: Record<string, string>) => void;
}

const SWIPE_THRESHOLD = 120;
const VERTICAL_THRESHOLD = 100;

const EMOJIS = ['👻', '👀', '💡', '🔥', '🚀', '🧠', '✨', '⚡', '🎉', '💖', '🌈', '🍕'];
const BG_COLORS = ['#E0FF4F', '#88F4FF', '#FF88F4', '#FFB84B', '#4BFFA9', '#C488FF'];

function SwipeCard({
  question,
  index,
  total,
  onSwipe,
  isTop,
  stackIndex,
}: {
  question: Question;
  index: number;
  total: number;
  onSwipe: (direction: string) => void;
  isTop: boolean;
  stackIndex: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotate = useTransform(x, [-300, 0, 300], [-18, 0, 18]);
  const agreeOpacity = useTransform(x, [0, SWIPE_THRESHOLD], [0, 1]);
  const disagreeOpacity = useTransform(x, [-SWIPE_THRESHOLD, 0], [1, 0]);
  const strongAgreeOpacity = useTransform(y, [-VERTICAL_THRESHOLD, 0], [1, 0]);
  const strongDisagreeOpacity = useTransform(y, [0, VERTICAL_THRESHOLD], [0, 1]);

  const scale = 1 - stackIndex * 0.04;
  const translateY = stackIndex * 8;

  // Use a deterministic emoji based on question index
  const emoji = EMOJIS[index % EMOJIS.length];

  const handleDragEnd = useCallback((_: unknown, info: PanInfo) => {
    const absX = Math.abs(info.offset.x);
    const absY = Math.abs(info.offset.y);

    if (absX > absY) {
      if (info.offset.x > SWIPE_THRESHOLD) {
        animate(x, 600, { duration: 0.3 });
        animate(y, info.offset.y, { duration: 0.3 });
        setTimeout(() => onSwipe('agree'), 250);
        return;
      } else if (info.offset.x < -SWIPE_THRESHOLD) {
        animate(x, -600, { duration: 0.3 });
        animate(y, info.offset.y, { duration: 0.3 });
        setTimeout(() => onSwipe('disagree'), 250);
        return;
      }
    } else {
      if (info.offset.y < -VERTICAL_THRESHOLD) {
        animate(y, -600, { duration: 0.3 });
        animate(x, info.offset.x, { duration: 0.3 });
        setTimeout(() => onSwipe('strong_agree'), 250);
        return;
      } else if (info.offset.y > VERTICAL_THRESHOLD) {
        animate(y, 600, { duration: 0.3 });
        animate(x, info.offset.x, { duration: 0.3 });
        setTimeout(() => onSwipe('strong_disagree'), 250);
        return;
      }
    }

    animate(x, 0, { type: 'spring', stiffness: 500, damping: 35 });
    animate(y, 0, { type: 'spring', stiffness: 500, damping: 35 });
  }, [x, y, onSwipe]);

  return (
    <motion.div
      className={styles.swipeCard}
      style={({
        x: isTop ? x : 0,
        y: isTop ? y : 0,
        rotate: isTop ? rotate : 0,
        scale,
        translateY,
        zIndex: 10 - stackIndex,
      } as any)}
      drag={isTop}
      dragElastic={0.7}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={isTop ? handleDragEnd : undefined}
      initial={isTop ? { scale: 0.95, opacity: 0 } : false}
      animate={{ scale, opacity: 1, y: translateY }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Directional indicators */}
      <motion.div
        className={`${styles.swipeIndicator} ${styles.indicatorAgree}`}
        style={{ opacity: isTop ? agreeOpacity : 0 } as any}
      >
        Agree
      </motion.div>
      <motion.div
        className={`${styles.swipeIndicator} ${styles.indicatorDisagree}`}
        style={{ opacity: isTop ? disagreeOpacity : 0 } as any}
      >
        Nope
      </motion.div>
      <motion.div
        className={`${styles.swipeIndicator} ${styles.indicatorStrongAgree}`}
        style={{ opacity: isTop ? strongAgreeOpacity : 0 } as any}
      >
        Strong ✓
      </motion.div>
      <motion.div
        className={`${styles.swipeIndicator} ${styles.indicatorStrongDisagree}`}
        style={{ opacity: isTop ? strongDisagreeOpacity : 0 } as any}
      >
        Strong ✗
      </motion.div>

      {/* Playful Emoji Header */}
      <div className={styles.cardEmojiContainer}>
        {emoji}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.questionNum}>Question {index + 1} of {total}</div>
        <div className={styles.questionText}>{question.text}</div>
        {question.hint && <div className={styles.questionHint}>{question.hint}</div>}
      </div>
    </motion.div>
  );
}

export default function SwipeCardStack({
  surveyTitle,
  questions,
  onComplete,
}: SwipeCardStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const currentBgColor = BG_COLORS[currentIndex % BG_COLORS.length];

  const handleSwipe = useCallback((direction: string) => {
    const question = questions[currentIndex];
    if (!question) return;

    const newAnswers = { ...answers, [question.id]: direction };
    setAnswers(newAnswers);

    if (currentIndex + 1 >= questions.length) {
      setCompleted(true);
      onComplete?.(newAnswers);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, questions, answers, onComplete]);

  const handleButtonSwipe = useCallback((direction: string) => {
    handleSwipe(direction);
  }, [handleSwipe]);

  if (completed) {
    return (
      <div className={styles.wrapper} style={{ background: '#E8F5E9', justifyContent: 'center' }}>
        <div className={styles.completedState}>
          <div className={styles.completedIcon}>
            <CheckCircle2 size={48} />
          </div>
          <h2 className={styles.completedTitle}>Survey Complete!</h2>
          <p className={styles.completedDesc}>
            Thank you for your responses. Your rewards have been added to your profile.
          </p>
          <Button variant="primary" size="lg" className="w-full mt-4">
            Claim Rewards
          </Button>
        </div>
      </div>
    );
  }

  const visibleCards = questions.slice(currentIndex, currentIndex + 3);

  return (
    <div className={styles.wrapper} style={{ backgroundColor: currentBgColor }}>
      <div className={styles.header}>
        <h2 className={styles.surveyTitle}>{surveyTitle}</h2>
      </div>

      <div className={styles.stackArea}>
        {visibleCards.map((question, i) => (
          <SwipeCard
            key={question.id}
            question={question}
            index={currentIndex + i}
            total={questions.length}
            onSwipe={handleSwipe}
            isTop={i === 0}
            stackIndex={i}
          />
        )).reverse()}
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.actionBtn} ${styles.btnDisagree}`}
          onClick={() => handleButtonSwipe('disagree')}
          aria-label="Disagree"
        >
          <ThumbsDown size={28} />
        </button>
        <button
          className={`${styles.actionBtn} ${styles.btnNeutral}`}
          onClick={() => handleButtonSwipe('neutral')}
          aria-label="Neutral"
        >
          <Minus size={24} />
        </button>
        <button
          className={`${styles.actionBtn} ${styles.btnAgree}`}
          onClick={() => handleButtonSwipe('agree')}
          aria-label="Agree"
        >
          <ThumbsUp size={28} />
        </button>
      </div>

      <div className={styles.instructions}>
        <span className={styles.instruction}>
          <span className={`${styles.instrDot} ${styles.dotRed}`} /> Swipe Left = Disagree
        </span>
        <span className={styles.instruction}>
          <span className={`${styles.instrDot} ${styles.dotGreen}`} /> Swipe Right = Agree
        </span>
        <span className={styles.instruction}>
          <span className={`${styles.instrDot} ${styles.dotCyan}`} /> Swipe Up = Strong Agree
        </span>
      </div>
    </div>
  );
}
