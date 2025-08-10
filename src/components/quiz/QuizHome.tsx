import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useQuizHandler } from '../../hooks/useQuizHandler';

const QuizHome: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { loading, error, generateQuiz, clearError } = useQuizHandler();
  
  // Get content from cat explanation slides if available
  const slideContent = location.state?.slideContent;
  const slideCount = location.state?.slideCount;
  const suggestedTopic = location.state?.topic;
  
  const [topic, setTopic] = useState(suggestedTopic || 'neural networks');
  const [useSlideContent, setUseSlideContent] = useState(!!slideContent);

  const start = async () => {
    // If we have slide content, use it to generate a more contextual quiz
    const quiz = await generateQuiz(topic, 10, slideContent);
    if (quiz) {
      navigate('/quiz/play', { state: { quiz, slideContent } });
    }
  };

  return (
    <div className="home">
      <div className="home-content">
        <h2>Test your learning with a quiz</h2>
        {slideContent ? (
          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
            <p><strong>🎯 Based on your cat explanation:</strong></p>
            <p>You learned about <strong>{suggestedTopic}</strong> through {slideCount} slides</p>
            <p style={{ fontSize: '0.9em', color: '#666' }}>
              The quiz will test you on the actual content explained, not just general knowledge.
            </p>
          </div>
        ) : (
          <p>Pick a topic you just learned, then generate a 10‑question quiz.</p>
        )}
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Topic (e.g., neural networks)"
          style={{ padding: '10px', borderRadius: 6, border: '1px solid #ccc', maxWidth: 400 }}
        />
        <div>
          <button onClick={start} disabled={loading} className="fullscreen-toggle-btn">
            {loading ? 'Generating…' : 'Generate Quiz'}
          </button>
        </div>
        {error && (
          <div className="error-display">
            <div className="error-content">
              <span className="error-message">{error}</span>
              <button onClick={clearError} style={{ marginLeft: '10px', padding: '2px 8px' }}>
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizHome;


