import { useState, useCallback } from 'react';
import { quizHandler } from '../utils/quizHandler';
import { Quiz, QuizResult } from '../types/quiz';

export const useQuizHandler = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateQuiz = useCallback(async (topic: string, questionCount: number = 10, slideContent?: string): Promise<Quiz | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const quiz = await quizHandler.generateQuiz(topic, questionCount, slideContent);
      return quiz;
    } catch (err: any) {
      console.error('Quiz generation failed, using fallback:', err);
      
      // Try to generate a fallback quiz
      try {
        const fallbackQuiz = quizHandler.generateFallbackQuiz(topic, slideContent);
        setError('AI generation failed, but here\'s a basic quiz to get you started!');
        return fallbackQuiz;
      } catch (fallbackErr: any) {
        const errorMessage = 'Failed to generate quiz. Please try again or check your API key.';
        setError(errorMessage);
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const calculateResults = useCallback((quiz: Quiz, userAnswers: Record<string, string>): QuizResult => {
    return quizHandler.calculateResults(quiz, userAnswers);
  }, []);

  const getPerformanceFeedback = useCallback((score: number, total: number) => {
    return quizHandler.getPerformanceFeedback(score, total);
  }, []);

  const getDetailedFeedback = useCallback((quiz: Quiz, incorrectAnswers: string[]) => {
    return quizHandler.getDetailedFeedback(quiz, incorrectAnswers);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    loading,
    error,
    generateQuiz,
    calculateResults,
    getPerformanceFeedback,
    getDetailedFeedback,
    clearError,
  };
};
