import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyToken, getTokenFromHeader } from '@/lib/auth';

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

    const { sessionId, answers } = await request.json();

    if (!sessionId || !Array.isArray(answers)) {
      return NextResponse.json(
        { error: 'Session ID and answers are required' },
        { status: 400 }
      );
    }

    const session = await db.session.findFirst({
      where: { id: sessionId, userId: payload.userId },
    });

    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const totalScore = answers.reduce((sum: number, a: { score: number }) => sum + a.score, 0);
    const averageScore = totalScore / answers.length;

    await db.session.update({
      where: { id: sessionId },
      data: {
        answers: JSON.stringify(answers),
        averageScore,
        status: 'completed',
      },
    });

    return NextResponse.json({
      success: true,
      averageScore: Math.round(averageScore * 10) / 10,
    });
  } catch (error) {
    console.error('Complete error:', error);
    return NextResponse.json(
      { error: 'Failed to complete session. Please try again.' },
      { status: 500 }
    );
  }
}