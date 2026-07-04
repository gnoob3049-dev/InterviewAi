import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyToken, getTokenFromHeader } from '@/lib/auth';
import { generateQuestions } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const token = getTokenFromHeader(request);
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { jobDescription, difficulty } = await request.json();

    if (!jobDescription || jobDescription.trim().length < 20) {
      return NextResponse.json(
        { error: 'Please provide a more detailed job description (at least 20 characters)' },
        { status: 400 }
      );
    }

    const validDifficulties = ['Junior', 'Mid', 'Senior'];
    if (!validDifficulties.includes(difficulty)) {
      return NextResponse.json(
        { error: 'Difficulty must be Junior, Mid, or Senior' },
        { status: 400 }
      );
    }

    const questions = await generateQuestions(jobDescription, difficulty);

    const session = await db.session.create({
      data: {
        userId: payload.userId,
        jobDescription,
        difficulty,
        questions: JSON.stringify(questions),
        answers: JSON.stringify([]),
        status: 'in-progress',
      },
    });

    return NextResponse.json({
      sessionId: session.id,
      questions,
    });
  } catch (error) {
    console.error('Generate error:', error);
    return NextResponse.json(
      { error: 'Failed to generate questions. Please try again.' },
      { status: 500 }
    );
  }
}