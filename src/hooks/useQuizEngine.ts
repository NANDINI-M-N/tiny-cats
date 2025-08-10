import { useMemo, useState } from 'react';
import type { Quiz, QuizQuestion } from '../types/quiz';

export function useQuizEngine(quiz: Quiz) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | null>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const question: QuizQuestion = useMemo(() => quiz.questions[index], [quiz, index]);

  const select = (choiceId: string) => {
    setAnswers(prev => ({ ...prev, [question.id]: choiceId }));
  };

  const reveal = () => {
    setRevealed(prev => ({ ...prev, [question.id]: true }));
  };

  const isCorrect = (qid: string) => {
    const q = quiz.questions.find(q => q.id === qid);
    if (!q) return false;
    return (answers[qid] ?? null) === q.correctChoiceId;
  };

  const next = () => setIndex(i => Math.min(i + 1, quiz.questions.length - 1));
  const prev = () => setIndex(i => Math.max(i - 1, 0));

  const score = useMemo(() => {
    return quiz.questions.reduce((s, q) => s + (answers[q.id] === q.correctChoiceId ? 1 : 0), 0);
  }, [answers, quiz]);

  return { question, index, total: quiz.questions.length, answers, revealed, select, reveal, next, prev, isCorrect, score };
}



