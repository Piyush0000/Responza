import { NextResponse } from 'next/server';
import { getResponses, submitResponse } from '@/lib/database';

export async function GET() {
  try {
    const responses = await getResponses();
    return NextResponse.json(responses, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch responses' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { surveyId, answers } = await request.json();
    if (!surveyId || !answers) {
      return NextResponse.json({ error: 'Survey ID and answers are required' }, { status: 400 });
    }
    
    const response = await submitResponse(surveyId, answers);
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit response' }, { status: 500 });
  }
}
