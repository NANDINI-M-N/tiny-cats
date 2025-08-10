import { GoogleGenAI } from '@google/genai';
import { Quiz, QuizQuestion, QuizResult } from '../types/quiz';
import { QUIZ_CONFIG, QUIZ_PROMPTS, QUIZ_VALIDATION_RULES } from '../config/quizConfig';

// Use a separate API key for quiz operations
const QUIZ_API_KEY = process.env.GEMINI_QUIZ_API_KEY;

if (!QUIZ_API_KEY || QUIZ_API_KEY === 'your_gemini_quiz_api_key_here') {
  console.error('❌ GEMINI_QUIZ_API_KEY not set properly! Please:');
  console.error('1. Get an API key from https://aistudio.google.com/app/apikey');
  console.error('2. Edit .env file');
  console.error('3. Replace "your_gemini_quiz_api_key_here" with your actual API key');
}

export class QuizHandler {
  private ai: GoogleGenAI;

  constructor() {
    if (!QUIZ_API_KEY || QUIZ_API_KEY === 'your_gemini_quiz_api_key_here') {
      throw new Error(`
❌ Gemini Quiz API key not configured properly!

Please follow these steps:
1. Get a free API key from: https://aistudio.google.com/app/apikey
2. Edit the .env file in your project root
3. Add: GEMINI_QUIZ_API_KEY=your_actual_api_key_here
4. Restart the development server

The API key should look like: AIzaSyC...
      `);
    }

    this.ai = new GoogleGenAI({ apiKey: QUIZ_API_KEY });
  }

  /**
   * Generate a quiz based on a topic and optional slide content
   */
  async generateQuiz(topic: string, questionCount: number = QUIZ_CONFIG.GENERATION.DEFAULT_QUESTION_COUNT, slideContent?: string): Promise<Quiz> {
    try {
      // Validate input
      this.validateInput(topic, questionCount);
      
      const prompt = slideContent 
        ? QUIZ_PROMPTS.USER_WITH_CONTENT(topic, questionCount, slideContent)
        : QUIZ_PROMPTS.USER(topic, questionCount);
      
      // Use generateContent for more reliable responses
      const response = await this.ai.models.generateContent({
        model: QUIZ_CONFIG.API.MODEL,
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          candidateCount: QUIZ_CONFIG.API.CANDIDATE_COUNT,
          temperature: QUIZ_CONFIG.API.TEMPERATURE,
          topP: QUIZ_CONFIG.API.TOP_P,
          topK: QUIZ_CONFIG.API.TOP_K,
          maxOutputTokens: QUIZ_CONFIG.API.MAX_TOKENS,
        }
      });
      
      const text = response.text?.trim() ?? '';
      if (!text) {
        throw new Error(QUIZ_CONFIG.ERRORS.INVALID_RESPONSE);
      }
      
      const quizData = this.extractQuizFromResponse(text);
      return quizData;
    } catch (error) {
      console.error('Quiz generation error:', error);
      throw new Error(`${QUIZ_CONFIG.ERRORS.GENERATION_FAILED}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Validate input parameters
   */
  private validateInput(topic: string, questionCount: number): void {
    if (!topic || topic.length < QUIZ_VALIDATION_RULES.TOPIC.MIN_LENGTH || topic.length > QUIZ_VALIDATION_RULES.TOPIC.MAX_LENGTH) {
      throw new Error(`Topic must be between ${QUIZ_VALIDATION_RULES.TOPIC.MIN_LENGTH} and ${QUIZ_VALIDATION_RULES.TOPIC.MAX_LENGTH} characters`);
    }
    
    if (questionCount < QUIZ_VALIDATION_RULES.QUESTIONS.MIN_COUNT || questionCount > QUIZ_VALIDATION_RULES.QUESTIONS.MAX_COUNT) {
      throw new Error(`Question count must be between ${QUIZ_VALIDATION_RULES.QUESTIONS.MIN_COUNT} and ${QUIZ_VALIDATION_RULES.QUESTIONS.MAX_COUNT}`);
    }
  }

  /**
   * Extract quiz data from AI response
   */
  private extractQuizFromResponse(text: string): Quiz {
    try {
      // Clean the response text
      let cleaned = text.trim();
      
      // Remove markdown code blocks if present
      const codeBlockRegex = /```(?:json)?\s*([\s\S]*?)\s*```/i;
      const match = cleaned.match(codeBlockRegex);
      if (match) {
        cleaned = match[1];
      }
      
      // Remove leading "json" labels
      cleaned = cleaned.replace(/^json\s*/i, '').trim();
      
      // Find the first complete JSON object
      const startIndex = cleaned.indexOf('{');
      const endIndex = cleaned.lastIndexOf('}');
      
      if (startIndex === -1 || endIndex === -1) {
        throw new Error('No valid JSON object found in response');
      }
      
      const jsonText = cleaned.slice(startIndex, endIndex + 1);
      
      // Normalize quotes and parse
      const normalized = jsonText.replace(/[""]/g, '"');
      const quizData = JSON.parse(normalized);
      
      // Validate quiz structure
      this.validateQuizStructure(quizData);
      
      return quizData;
    } catch (error) {
      throw new Error(`${QUIZ_CONFIG.ERRORS.PARSE_ERROR}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Validate the quiz structure
   */
  private validateQuizStructure(data: any): void {
    if (!data.topic || typeof data.topic !== 'string') {
      throw new Error('Invalid quiz: missing or invalid topic');
    }
    
    if (!Array.isArray(data.questions) || data.questions.length === 0) {
      throw new Error('Invalid quiz: missing or empty questions array');
    }
    
    data.questions.forEach((question: any, index: number) => {
      if (!question.id || !question.prompt || !Array.isArray(question.choices)) {
        throw new Error(`Invalid question ${index + 1}: missing required fields`);
      }
      
      if (question.choices.length !== QUIZ_CONFIG.GENERATION.CHOICES_PER_QUESTION) {
        throw new Error(`Question ${index + 1}: must have exactly ${QUIZ_CONFIG.GENERATION.CHOICES_PER_QUESTION} choices`);
      }
      
      if (!question.correctChoiceId) {
        throw new Error(`Question ${index + 1}: missing correct answer`);
      }
      
      // Validate choices
      question.choices.forEach((choice: any, choiceIndex: number) => {
        if (!choice.id || !choice.text) {
          throw new Error(`Question ${index + 1}, choice ${choiceIndex + 1}: missing id or text`);
        }
      });
    });
  }

  /**
   * Calculate quiz results
   */
  calculateResults(quiz: Quiz, userAnswers: Record<string, string>): QuizResult {
    let score = 0;
    const correctAnswers: string[] = [];
    const incorrectAnswers: string[] = [];

    quiz.questions.forEach((question) => {
      const userAnswer = userAnswers[question.id];
      if (userAnswer === question.correctChoiceId) {
        score++;
        correctAnswers.push(question.id);
      } else {
        incorrectAnswers.push(question.id);
      }
    });

    const total = quiz.questions.length;
    const percentage = Math.round((score / total) * 100);

    return {
      score,
      total,
      percentage,
      correctAnswers,
      incorrectAnswers,
    };
  }

  /**
   * Get performance feedback based on score
   */
  getPerformanceFeedback(score: number, total: number): { emoji: string; message: string; color: string } {
    const percentage = (score / total) * 100;
    
    if (percentage >= QUIZ_CONFIG.FEEDBACK.EXCELLENT) {
      return { emoji: '😺', message: 'Purr‑fect!', color: '#28a745' };
    } else if (percentage >= QUIZ_CONFIG.FEEDBACK.GREAT) {
      return { emoji: '😸', message: 'Meow‑gnificent!', color: '#20c997' };
    } else if (percentage >= QUIZ_CONFIG.FEEDBACK.GOOD) {
      return { emoji: '🙂', message: 'Good whiskers!', color: '#17a2b8' };
    } else if (percentage >= QUIZ_CONFIG.FEEDBACK.FAIR) {
      return { emoji: '😼', message: 'Not bad, keep practicing!', color: '#ffc107' };
    } else if (percentage >= QUIZ_CONFIG.FEEDBACK.NEEDS_WORK) {
      return { emoji: '😿', message: 'More cat naps (study) needed!', color: '#fd7e14' };
    } else {
      return { emoji: '😭', message: 'Time for intensive cat training!', color: '#dc3545' };
    }
  }

  /**
   * Get detailed feedback for incorrect answers
   */
  getDetailedFeedback(quiz: Quiz, incorrectAnswers: string[]): Array<{ questionId: string; explanation: string }> {
    return incorrectAnswers.map(questionId => {
      const question = quiz.questions.find(q => q.id === questionId);
      return {
        questionId,
        explanation: question?.explanation || 'No explanation available for this question.'
      };
    });
  }

  /**
   * Generate a fallback quiz if AI generation fails
   */
  generateFallbackQuiz(topic: string, slideContent?: string): Quiz {
    const templates = QUIZ_CONFIG.FALLBACK_TEMPLATES;
    const questions = templates.map((template, index) => ({
      id: `q${index + 1}`,
      prompt: template.prompt.replace('{topic}', topic),
      choices: template.choices.map((choice, choiceIndex) => ({
        id: String.fromCharCode(97 + choiceIndex), // a, b, c, d
        text: choice
      })),
      correctChoiceId: String.fromCharCode(97 + template.correct),
      explanation: slideContent 
        ? `Based on the content you learned: ${template.explanation}`
        : template.explanation
    }));

    return {
      topic,
      questions
    };
  }

  /**
   * Check if the quiz module is properly configured
   */
  isConfigured(): boolean {
    return !!(QUIZ_API_KEY && QUIZ_API_KEY !== 'your_gemini_quiz_api_key_here');
  }

  /**
   * Get configuration status
   */
  getConfigStatus(): { configured: boolean; apiKeyPresent: boolean; model: string } {
    return {
      configured: this.isConfigured(),
      apiKeyPresent: !!(QUIZ_API_KEY && QUIZ_API_KEY !== 'your_gemini_quiz_api_key_here'),
      model: QUIZ_CONFIG.API.MODEL
    };
  }
}

// Export a singleton instance
export const quizHandler = new QuizHandler();
