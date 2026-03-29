export interface SurveyQuestion {
  id: string;
  text: string;
  options?: string[]; // Optional: if empty, use Swipe Agree/Disagree
}

export type RewardType = 'wallet' | 'upi' | 'coupon' | 'none';

export interface Survey {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'active' | 'completed' | 'draft';
  responses: number;
  duration: string;
  reward: string;
  rewardType: RewardType;
  creatorAddress?: string; // Wallet of the company/researcher
  themeColor?: string;     // Primary aesthetic color (hex)
  loaderUrl?: string;      // Custom GIF loader URL
  couponCode?: string;


     // Added for static coupon rewards
  couponPlatform?: string; // e.g. "Amazon", "Flipkart"
  questions: SurveyQuestion[];

  gradient?: number;
  createdAt: string;
}

export interface DashboardStats {
  totalSurveys: number;
  activeResponses: number;
  tokensEarned: number;
  completionRate: string;
  recentActivity: Array<{
    id: string;
    type: 'survey_published' | 'reward_earned' | 'response_collected';
    message: string;
    timestamp: string;
  }>;
}

export interface SurveyResponse {
  id: string;
  surveyId: string;
  answers: Record<string, 'agree' | 'disagree' | string>;
  timestamp: string;
  participantId?: string;
  rewardDetails?: string; // UPI ID, Wallet Address, or Coupon Code
}


export interface UserProfile {
  name: string;
  wallet: string;
  bio: string;
  joinedAt: string;
  stats: {
    surveysCreated: number;
    totalResponses: number;
    tokensEarned: number;
  };
}

// Initial Mock Data - Removing all hardcoded dummy data for persistent storage
export const initialSurveys: Survey[] = [];


