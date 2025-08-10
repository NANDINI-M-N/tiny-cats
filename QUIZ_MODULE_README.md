# 🧠 Tiny Cats Quiz Module

A **standalone, independent quiz generation and management system** built with React, TypeScript, and Google Gemini AI. This module operates completely independently from the main slide generation system.

## ✨ Features

### 🎯 **Core Functionality**
- **AI-Powered Quiz Generation** using Gemini 2.0 Flash Lite
- **Smart Fallback System** - generates basic quizzes if AI fails
- **Comprehensive Validation** of quiz structure and content
- **Performance Analytics** with cat-themed feedback
- **Detailed Explanations** for incorrect answers

### 🚀 **Advanced Features**
- **Independent API Key Management** - separate from main app
- **Configurable Parameters** - question count, difficulty, etc.
- **Robust Error Handling** with graceful degradation
- **Type-Safe Implementation** with full TypeScript support
- **Modular Architecture** - easy to integrate or extract

## 🏗️ Architecture

### **File Structure**
```
src/
├── config/
│   └── quizConfig.ts          # Centralized configuration
├── hooks/
│   └── useQuizHandler.ts      # React hook for quiz operations
├── types/
│   └── quiz.ts               # TypeScript interfaces
├── utils/
│   └── quizHandler.ts        # Core quiz logic
└── components/quiz/
    ├── QuizHome.tsx          # Quiz creation interface
    ├── QuizPlay.tsx          # Quiz taking interface
    └── QuizResult.tsx        # Results and feedback
```

### **Module Independence**
- **Separate API Client** - dedicated Gemini instance
- **Isolated Configuration** - independent settings
- **Self-Contained Logic** - no external dependencies
- **Clean Interfaces** - easy to integrate elsewhere

## ⚙️ Setup

### **Environment Variables**
You need to add a **separate API key** for quiz operations in your `.env` file:

```bash
# Main API key for slide generation (Gemini 2.0 Flash with image generation)
GEMINI_API_KEY=your_main_gemini_api_key_here

# Quiz API key for quiz operations (Gemini 2.0 Flash Lite)
GEMINI_QUIZ_API_KEY=your_quiz_gemini_api_key_here
```

### **Why Separate API Keys?**
1. **Cost Optimization** - Flash Lite is cheaper for text-only tasks
2. **Rate Limiting** - independent quotas for different features
3. **Monitoring** - separate tracking of quiz vs. slide usage
4. **Flexibility** - can use different models for different purposes

### **API Key Setup Steps**
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env` file as `GEMINI_QUIZ_API_KEY`
4. Restart your development server

## 🎮 Usage

### **Basic Quiz Generation**
```typescript
import { useQuizHandler } from './hooks/useQuizHandler';

const { generateQuiz, loading, error } = useQuizHandler();

const handleGenerateQuiz = async () => {
  const quiz = await generateQuiz('neural networks', 10);
  if (quiz) {
    // Navigate to quiz or store in state
  }
};
```

### **Quiz Handler Direct Usage**
```typescript
import { quizHandler } from './utils/quizHandler';

// Generate quiz
const quiz = await quizHandler.generateQuiz('machine learning', 15);

// Calculate results
const results = quizHandler.calculateResults(quiz, userAnswers);

// Get feedback
const feedback = quizHandler.getPerformanceFeedback(results.score, results.total);
```

### **Configuration Access**
```typescript
import { QUIZ_CONFIG } from './config/quizConfig';

// Check configuration
const status = quizHandler.getConfigStatus();
console.log(`Quiz module configured: ${status.configured}`);
console.log(`Using model: ${status.model}`);
```

## 🔧 Configuration

### **API Settings**
```typescript
// src/config/quizConfig.ts
export const QUIZ_CONFIG = {
  API: {
    MODEL: 'gemini-2.0-flash-lite',
    MAX_TOKENS: 2048,
    TEMPERATURE: 0.7,
    TOP_P: 0.9,
    TOP_K: 40,
  },
  // ... more config
};
```

### **Customizable Parameters**
- **Question Count**: 5-20 questions (default: 10)
- **Choices per Question**: Fixed at 4 (A, B, C, D)
- **AI Model**: Gemini 2.0 Flash Lite
- **Response Format**: Strict JSON schema
- **Error Handling**: Graceful fallback system

## 📊 Quiz Structure

### **Data Model**
```typescript
interface Quiz {
  topic: string;
  questions: QuizQuestion[];
}

interface QuizQuestion {
  id: string;           // e.g., "q1", "q2"
  prompt: string;       // The question text
  choices: QuizChoice[]; // 4 multiple choice options
  correctChoiceId: string; // ID of correct answer
  explanation?: string;  // Why the answer is correct
}
```

### **Example Quiz**
```json
{
  "topic": "neural networks",
  "questions": [
    {
      "id": "q1",
      "prompt": "What is a neural network?",
      "choices": [
        {"id": "a", "text": "A computer network"},
        {"id": "b", "text": "A brain-inspired AI model"},
        {"id": "c", "text": "A type of database"},
        {"id": "d", "text": "A programming language"}
      ],
      "correctChoiceId": "b",
      "explanation": "Neural networks are AI models inspired by how brains work."
    }
  ]
}
```

## 🛡️ Error Handling

### **Graceful Degradation**
1. **AI Generation Fails** → Fallback quiz generated
2. **API Key Missing** → Clear error message with setup instructions
3. **Invalid Response** → Detailed error logging
4. **Network Issues** → Retry with fallback

### **Error Types**
- **Configuration Errors** - missing API keys
- **Generation Errors** - AI model failures
- **Validation Errors** - malformed quiz data
- **Network Errors** - API communication issues

## 🎯 Performance Features

### **Smart Caching**
- **Quiz Storage** - generated quizzes cached in memory
- **Result Calculation** - optimized scoring algorithms
- **Feedback Generation** - instant performance analysis

### **Optimization**
- **Lazy Loading** - quizzes generated on-demand
- **Efficient Validation** - fast structure checking
- **Minimal API Calls** - single request per quiz generation

## 😺 Cat-Themed Feedback

### **Performance Levels**
- **😺 90%+** - "Purr‑fect!"
- **😸 80-89%** - "Meow‑gnificent!"
- **🙂 70-79%** - "Good whiskers!"
- **😼 60-69%** - "Not bad, keep practicing!"
- **😿 50-59%** - "More cat naps (study) needed!"
- **😭 <50%** - "Time for intensive cat training!"

### **Personalized Messages**
- **Score-based feedback** with encouraging language
- **Detailed explanations** for incorrect answers
- **Progress tracking** across multiple quizzes
- **Learning recommendations** based on performance

## 🔄 Migration Notes

### **From Previous Version**
- **API Key**: Now uses `GEMINI_QUIZ_API_KEY` instead of main key
- **Configuration**: Centralized in `quizConfig.ts`
- **Error Handling**: More robust with fallback system
- **Architecture**: Completely modular and independent

### **Breaking Changes**
- Environment variable name changed
- Configuration structure updated
- Some method signatures modified for better type safety

## 🚀 Advanced Usage

### **Custom Quiz Templates**
```typescript
// Add custom fallback templates
QUIZ_CONFIG.FALLBACK_TEMPLATES.push({
  prompt: 'Custom question about {topic}?',
  choices: ['Choice 1', 'Choice 2', 'Choice 3', 'Choice 4'],
  correct: 0,
  explanation: 'Custom explanation'
});
```

### **Integration with Other Systems**
```typescript
// Easy to extract and use elsewhere
export { QuizHandler, useQuizHandler } from './quiz-module';

// Or use as a service
const quizService = new QuizHandler();
```

## 🐛 Troubleshooting

### **Common Issues**

#### **"ContentUnion is required" Error**
- **Cause**: Gemini API response format issue
- **Solution**: Updated API handling in latest version
- **Fallback**: Automatic fallback quiz generation

#### **"API key not configured" Error**
- **Cause**: Missing or invalid `GEMINI_QUIZ_API_KEY`
- **Solution**: Check `.env` file and restart server
- **Verification**: Use `quizHandler.isConfigured()`

#### **Quiz Generation Fails**
- **Cause**: AI model issues or network problems
- **Solution**: Automatic fallback to basic quiz
- **Debugging**: Check console for detailed error logs

### **Debug Commands**
```typescript
// Check configuration status
console.log(quizHandler.getConfigStatus());

// Test fallback generation
const fallback = quizHandler.generateFallbackQuiz('test');

// Validate quiz structure
try {
  quizHandler.validateQuizStructure(quizData);
} catch (error) {
  console.error('Validation failed:', error);
}
```

## 📈 Performance Monitoring

### **Metrics to Track**
- **Generation Success Rate** - AI vs. fallback usage
- **Response Time** - quiz generation speed
- **Error Frequency** - API failure rates
- **User Engagement** - quiz completion rates

### **Logging**
```typescript
// Enable detailed logging
console.log('Quiz generation started:', { topic, questionCount });
console.log('AI response received:', response.text);
console.log('Quiz validation passed:', quizData);
```

## 🔮 Future Enhancements

### **Planned Features**
- **Quiz Difficulty Levels** - easy, medium, hard
- **Topic Categories** - science, history, literature
- **Progress Tracking** - user performance over time
- **Custom Quiz Creation** - manual question input
- **Export/Import** - save and share quizzes

### **Integration Possibilities**
- **Learning Management Systems** (LMS)
- **Educational Platforms**
- **Corporate Training Tools**
- **Mobile Applications**

## 📚 API Reference

### **QuizHandler Class**
```typescript
class QuizHandler {
  // Core methods
  generateQuiz(topic: string, count?: number): Promise<Quiz>
  calculateResults(quiz: Quiz, answers: Record<string, string>): QuizResult
  getPerformanceFeedback(score: number, total: number): Feedback
  
  // Utility methods
  isConfigured(): boolean
  getConfigStatus(): ConfigStatus
  generateFallbackQuiz(topic: string): Quiz
}
```

### **useQuizHandler Hook**
```typescript
const {
  loading,           // boolean
  error,             // string | null
  generateQuiz,      // function
  calculateResults,  // function
  clearError         // function
} = useQuizHandler();
```

## 🤝 Contributing

### **Development Setup**
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Start development server: `npm run dev`

### **Code Standards**
- **TypeScript** - strict type checking
- **ESLint** - code quality enforcement
- **Prettier** - consistent formatting
- **Jest** - unit testing (planned)

---

## 🎉 **Ready to Quiz!**

Your quiz module is now fully configured and ready to use! The system will automatically handle errors gracefully and provide fallback quizzes when needed. Enjoy creating engaging, AI-powered learning experiences! 🐱✨
