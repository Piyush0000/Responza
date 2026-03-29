import fs from 'fs/promises';
import path from 'path';
import { Survey, SurveyResponse } from './types';

const DB_PATH = path.join(process.cwd(), 'data', 'surveys.json');

const RESPONSES_PATH = path.join(process.cwd(), 'data', 'responses.json');

export async function getSurveys(): Promise<Survey[]> {
  const responses = await getResponses();
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    const surveys: Survey[] = JSON.parse(data);
    // Update response counts based on real response data
    return surveys.map(s => ({
      ...s,
      responses: responses.filter(r => r.surveyId === s.id).length
    }));
  } catch (error) {
    await saveSurveys([]);
    return [];
  }
}

export async function getResponses(): Promise<SurveyResponse[]> {
  try {
    const data = await fs.readFile(RESPONSES_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    await saveResponses([]);
    return [];
  }
}

export async function saveResponses(responses: SurveyResponse[]): Promise<void> {
  const dir = path.dirname(RESPONSES_PATH);
  try {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(RESPONSES_PATH, JSON.stringify(responses, null, 2), 'utf-8');
  } catch (error) {
    console.error('Failed to save responses:', error);
  }
}

export async function submitResponse(surveyId: string, answers: Record<string, 'agree' | 'disagree'>): Promise<SurveyResponse> {
  const responses = await getResponses();
  const newResponse: SurveyResponse = {
    id: `resp_${Date.now()}`,
    surveyId,
    answers,
    timestamp: new Date().toISOString()
  };
  
  responses.unshift(newResponse);
  await saveResponses(responses);
  
  // Update survey response count is done dynamically in getSurveys()
  return newResponse;
}

export async function saveSurveys(surveys: Survey[]): Promise<void> {
  const dir = path.dirname(DB_PATH);
  try {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(surveys, null, 2), 'utf-8');
  } catch (error) {
    console.error('Failed to save data:', error);
  }
}

export async function addSurvey(survey: Omit<Survey, 'id' | 'responses' | 'createdAt' | 'gradient' | 'status'>): Promise<Survey> {
  const surveys = await getSurveys();
  const newSurvey: Survey = {
    ...survey,
    id: `survey_${Date.now()}`,
    responses: 0,
    createdAt: new Date().toISOString(),
    status: 'active',
    gradient: (surveys.length % 5) + 1
  };
  
  surveys.unshift(newSurvey);
  await saveSurveys(surveys);
  return newSurvey;
}

export async function getStats() {
  const surveys = await getSurveys();
  const responses = await getResponses();
  
  const totalResponses = responses.length;
  
  return {
    totalSurveys: surveys.length,
    activeResponses: totalResponses,
    tokensEarned: totalResponses * 10,
    completionRate: surveys.length > 0 ? '94%' : '0%',
    recentActivity: responses.slice(0, 4).map(r => ({
      id: r.id,
      type: 'response_collected',
      message: `New response received for survey ID: ${r.surveyId}`,
      timestamp: 'Recently'
    }))
  };
}

