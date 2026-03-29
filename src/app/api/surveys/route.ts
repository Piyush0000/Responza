import { NextResponse } from 'next/server';
import { getSurveys, addSurvey } from '@/lib/database';

export async function GET() {
  try {
    const surveys = await getSurveys();
    return NextResponse.json(surveys, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch surveys' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const newSurvey = await addSurvey(data);
    return NextResponse.json(newSurvey, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create survey' }, { status: 400 });
  }
}
