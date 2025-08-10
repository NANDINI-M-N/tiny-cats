// Quiz Module Configuration
export const QUIZ_CONFIG = {
  // API Configuration
  API: {
    MODEL: 'gemini-2.0-flash-lite',
    MAX_TOKENS: 2048,
    TEMPERATURE: 0.7,
    TOP_P: 0.9,
    TOP_K: 40,
    CANDIDATE_COUNT: 1,
  },
  
  // Quiz Generation
  GENERATION: {
    DEFAULT_QUESTION_COUNT: 10,
    MIN_QUESTIONS: 5,
    MAX_QUESTIONS: 20,
    CHOICES_PER_QUESTION: 4,
  },
  
  // Performance Feedback Thresholds
  FEEDBACK: {
    EXCELLENT: 90,    // 😺 Purr‑fect!
    GREAT: 80,        // 😸 Meow‑gnificent!
    GOOD: 70,         // 🙂 Good whiskers!
    FAIR: 60,         // 😼 Not bad, keep practicing!
    NEEDS_WORK: 50,   // 😿 More cat naps (study) needed!
    POOR: 0,          // 😭 Time for intensive cat training!
  },
  
  // Error Messages
  ERRORS: {
    API_KEY_MISSING: 'Gemini Quiz API key not configured properly!',
    GENERATION_FAILED: 'Failed to generate quiz',
    INVALID_RESPONSE: 'Invalid response from AI',
    PARSE_ERROR: 'Failed to parse quiz response',
    VALIDATION_ERROR: 'Quiz validation failed',
  },
  
  // Fallback Quiz Templates
  FALLBACK_TEMPLATES: [
    {
      prompt: 'What is the main purpose of {topic}?',
      choices: [
        'To solve complex problems',
        'To make things look pretty', 
        'To waste time',
        'To confuse people'
      ],
      correct: 0,
      explanation: 'The main purpose is to solve complex problems efficiently.'
    },
    {
      prompt: 'Which of the following best describes {topic}?',
      choices: [
        'A simple concept',
        'A complex system',
        'A random idea', 
        'A useless tool'
      ],
      correct: 1,
      explanation: 'It is typically a complex system designed for specific purposes.'
    },
    {
      prompt: 'When would you typically use {topic}?',
      choices: [
        'Only on weekends',
        'When you need to solve a specific problem',
        'Never, it\'s useless',
        'Only for decoration'
      ],
      correct: 1,
      explanation: 'You use it when you need to solve a specific problem it\'s designed for.'
    }
  ]
};

// Quiz validation rules
export const QUIZ_VALIDATION_RULES = {
  TOPIC: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 100,
    REQUIRED: true,
  },
  QUESTIONS: {
    MIN_COUNT: 1,
    MAX_COUNT: 50,
    REQUIRED: true,
  },
  CHOICES: {
    MIN_COUNT: 2,
    MAX_COUNT: 6,
    REQUIRED: true,
  },
  EXPLANATION: {
    MAX_LENGTH: 500,
    REQUIRED: false,
  }
};

// Quiz generation prompts
export const QUIZ_PROMPTS = {
  SYSTEM: `You are a helpful quiz generator that creates educational multiple-choice questions. 
Always return valid JSON without any markdown formatting or additional text.`,
  
  USER: (topic: string, count: number) => `Create a ${count}-question beginner-friendly multiple-choice quiz about: "${topic}".

Requirements:
- Each question should be short, clear, and based on the actual content explained
- Each question must have exactly 4 choices (A, B, C, D)
- Provide exactly 1 correct answer per question
- Include a short, friendly explanation for each answer
- Questions should progress from basic to more advanced concepts
- Use clear, simple language suitable for beginners
- Focus on the core concepts, not metaphors

Return ONLY valid JSON matching this structure:
{
  "topic": "${topic}",
  "questions": [
    {
      "id": "q1",
      "prompt": "Question text here?",
      "choices": [
        {"id": "a", "text": "Choice A text"},
        {"id": "b", "text": "Choice B text"},
        {"id": "c", "text": "Choice C text"},
        {"id": "d", "text": "Choice D text"}
      ],
      "correctChoiceId": "a",
      "explanation": "Brief explanation of why this is correct"
    }
  ]
}`,

  USER_WITH_CONTENT: (topic: string, count: number, slideContent: string) => `Create a ${count}-question beginner-friendly multiple-choice quiz about: "${topic}" based on this specific content:

CONTENT TO TEST:
${slideContent}

Requirements:
- Each question should be short, clear, and DIRECTLY based on the content above
- Each question must have exactly 4 choices (A, B, C, D)
- Provide exactly 1 correct answer per question
- Include a short, friendly explanation for each answer
- Questions should progress from basic to more advanced concepts
- Use clear, simple language suitable for beginners
- Focus on the core concepts from the content, not general knowledge
- Test understanding of what was actually explained, not assumptions

Return ONLY valid JSON matching this structure:
{
  "topic": "${topic}",
  "questions": [
    {
      "id": "q1",
      "prompt": "Question text here?",
      "choices": [
        {"id": "a", "text": "Choice A text"},
        {"id": "b", "text": "Choice B text"},
        {"id": "c", "text": "Choice C text"},
        {"id": "d", "text": "Choice D text"}
      ],
      "correctChoiceId": "a",
      "explanation": "Brief explanation of why this is correct"
    }
  ]
}`
};
