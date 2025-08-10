import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { quizHandler } from '../../utils/quizHandler';
import { Quiz } from '../../types/quiz';

const QuizResult: React.FC = () => {
  const location = useLocation() as any;
  const navigate = useNavigate();
  const { quiz, score = 0, total = 0, slideContent } = location.state || {};

  if (!quiz) {
    return (
      <div className="home">
        <div className="home-content">
          <p>No quiz results found. Please go back and take a quiz.</p>
          <button className="fullscreen-toggle-btn" onClick={() => navigate('/quiz')}>
            Go to Quiz
          </button>
        </div>
      </div>
    );
  }

  const feedback = quizHandler.getPerformanceFeedback(score, total);
  const detailedFeedback = quizHandler.getDetailedFeedback(quiz, 
    Array.from({ length: total }, (_, i) => `q${i + 1}`).filter(qId => 
      !quiz.questions.find(q => q.id === qId)?.correctChoiceId || 
      quiz.questions.find(q => q.id === qId)?.correctChoiceId !== 
      (location.state?.answers?.[qId] || '')
    )
  );

  return (
    <div className="home">
      <div className="home-content" style={{ alignItems: 'center' }}>
        <div className="slide" style={{ maxWidth: 500 }}>
          <div className="slide-image-container" style={{ height: 200 }}>
            <div className="cat-emoji" style={{ fontSize: 96 }}>{feedback.emoji}</div>
          </div>
          <div className="slide-caption">
            <h3 style={{ marginBottom: 10, color: feedback.color }}>{feedback.message}</h3>
            <p style={{ fontSize: '1.2em', fontWeight: 'bold' }}>Score: {score} / {total}</p>
            <p style={{ color: '#666' }}>Percentage: {Math.round((score / total) * 100)}%</p>
            {slideContent && (
              <div style={{ 
                marginTop: '10px', 
                padding: '8px', 
                backgroundColor: '#e8f5e8', 
                borderRadius: '4px',
                fontSize: '0.9em',
                color: '#2d5a2d'
              }}>
                📚 Quiz based on your cat explanation content
              </div>
            )}
          </div>
          
          {detailedFeedback.length > 0 && (
            <div style={{ marginTop: 20, textAlign: 'left' }}>
              <h4 style={{ marginBottom: 10 }}>Areas to improve:</h4>
              {detailedFeedback.map((item, index) => {
                const question = quiz.questions.find(q => q.id === item.questionId);
                return (
                  <div key={index} style={{ 
                    marginBottom: 15, 
                    padding: '10px', 
                    backgroundColor: '#f8f9fa', 
                    borderRadius: '6px',
                    border: '1px solid #e9ecef'
                  }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                      {question?.prompt}
                    </p>
                    <p style={{ fontSize: '0.9em', color: '#666' }}>
                      {item.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
          
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button className="fullscreen-toggle-btn" onClick={() => navigate('/quiz')}>
              Try Another Quiz
            </button>
            <button className="fullscreen-toggle-btn" onClick={() => navigate('/')}>
              Back to Learning
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResult;



