import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyToken, getTokenFromHeader } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const token = getTokenFromHeader(request);
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const sessions = await db.session.findMany({
      where: { userId: payload.userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        jobDescription: true,
        difficulty: true,
        averageScore: true,
        status: true,
        createdAt: true,
        questions: true,
      },
    });

    const summaries = sessions.map((s) => ({
      id: s.id,
      jobDescription: s.jobDescription,
      difficulty: s.difficulty,
      averageScore: s.averageScore,
      status: s.status,
      createdAt: s.createdAt.toISOString(),
      questionCount: JSON.parse(s.questions).length,
    }));

    return NextResponse.json({ sessions: summaries });
  } catch (error) {
    console.error('Sessions error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sessions' },
      { status: 500 }
    );
  }
}