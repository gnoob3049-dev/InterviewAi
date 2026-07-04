import ZAI from 'z-ai-web-dev-sdk';

let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null;

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create();
  }
  return zaiInstance;
}

export async function generateQuestions(jobDescription: string, difficulty: string): Promise<string[]> {
  const zai = await getZAI();

  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'assistant',
        content: 'You are an expert technical interviewer. Always respond with valid JSON only. No markdown, no code blocks, no extra text.'
      },
      {
        role: 'user',
        content: `Based on the following job description, generate exactly 10 interview questions — 6 technical and 4 behavioral. Job Description: ${jobDescription}. Difficulty level: ${difficulty}. Return a JSON array of 10 strings. Ensure each question is clear and specific.`
      }
    ],
    thinking: { type: 'disabled' }
  });

  const response = completion.choices[0]?.message?.content || '[]';
  const cleaned = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

  try {
    const questions = JSON.parse(cleaned);
    if (Array.isArray(questions) && questions.length === 10) {
      return questions.map((q: unknown) => String(q));
    }
  } catch {
    // fallback: try to extract array from response
    const match = cleaned.match(/\[[\s\S]*\]/);
    if (match) {
      const parsed = JSON.parse(match[0]);
      if (Array.isArray(parsed)) {
        return parsed.slice(0, 10).map((q: unknown) => String(q));
      }
    }
  }

  // Ultimate fallback
  return Array.from({ length: 10 }, (_, i) =>
    i < 6
      ? `Technical question ${i + 1} related to the ${difficulty} level position described.`
      : `Behavioral question ${i - 5} about your experience.`
  );
}

export async function evaluateAnswer(question: string, answer: string): Promise<{
  score: number;
  feedback: string;
  sampleAnswer: string;
}> {
  const zai = await getZAI();

  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'assistant',
        content: 'You are an expert interviewer. Always respond with valid JSON only. No markdown, no code blocks, no extra text. Return JSON with exactly these fields: score (number 1-10), feedback (string, 2-3 sentences), sampleAnswer (string, 3-5 sentences).'
      },
      {
        role: 'user',
        content: `The interview question was: ${question}. The candidate's answer was: ${answer}. Score the answer from 1-10, give 2-3 sentences of feedback on what was good and what was missing, then provide an ideal sample answer in 3-5 sentences. Return JSON with fields: score, feedback, sampleAnswer.`
      }
    ],
    thinking: { type: 'disabled' }
  });

  const response = completion.choices[0]?.message?.content || '{}';
  const cleaned = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

  try {
    const result = JSON.parse(cleaned);
    return {
      score: Math.min(10, Math.max(1, Number(result.score) || 5)),
      feedback: String(result.feedback || 'No feedback available.'),
      sampleAnswer: String(result.sampleAnswer || 'No sample answer available.')
    };
  } catch {
    return {
      score: 5,
      feedback: 'Unable to parse AI feedback. Please try again.',
      sampleAnswer: 'Unable to generate sample answer at this time.'
    };
  }
}