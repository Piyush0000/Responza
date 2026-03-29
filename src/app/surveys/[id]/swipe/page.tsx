'use client';

import AppLayout from '@/components/layout/AppLayout';
import SwipeCardStack from '@/components/survey/SwipeCardStack';

const sampleQuestions = [
  { id: 'q1', text: 'DeFi protocols should prioritize security over speed of innovation.', hint: 'Consider the recent exploits in the DeFi space.', imageUrl: '/images/charts.svg' },
  { id: 'q2', text: 'Decentralized governance leads to better decision-making than centralized teams.', hint: 'Think about DAOs vs traditional company structures.', imageUrl: '/images/governance-banner.svg' },
  { id: 'q3', text: 'Gas fees on Ethereum are the biggest barrier to DeFi adoption.', hint: 'Consider alternatives like L2 solutions.', imageUrl: '/images/defi-banner.svg' },
  { id: 'q4', text: 'NFTs have legitimate utility beyond digital art and collectibles.', imageUrl: '/images/nft-banner.svg' },
  { id: 'q5', text: 'KYC requirements should be mandatory for all DeFi platforms.', hint: 'Balance between regulation and decentralization.', imageUrl: '/images/wallet.svg' },
  { id: 'q6', text: 'Cross-chain interoperability will be solved within the next 2 years.', imageUrl: '/images/charts.svg' },
  { id: 'q7', text: 'Stablecoins backed by real-world assets are safer than algorithmic ones.', hint: 'Consider recent stablecoin de-pegging events.', imageUrl: '/images/defi-banner.svg' },
  { id: 'q8', text: 'The average user should be able to self-custody crypto without technical knowledge.', imageUrl: '/images/wallet.svg' },
  { id: 'q9', text: 'DeFi insurance protocols provide adequate coverage for smart contract risks.', imageUrl: '/images/charts.svg' },
  { id: 'q10', text: 'Web3 social media platforms will eventually replace Web2 incumbents.', hint: 'Think about network effects and user habits.', imageUrl: '/images/nft-banner.svg' },
];

export default function SwipeSurveyPage() {
  const handleComplete = (answers: Record<string, string>) => {
    console.log('Survey answers:', answers);
  };

  return (
    <AppLayout title="Survey">
      <SwipeCardStack
        surveyTitle="DeFi User Sentiment Analysis"
        questions={sampleQuestions}
        onComplete={handleComplete}
      />
    </AppLayout>
  );
}
