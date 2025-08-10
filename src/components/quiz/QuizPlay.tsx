import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Quiz } from '../../types/quiz';
import { useQuizEngine } from '../../hooks/useQuizEngine';

const QuizPlay: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const quiz = (location.state?.quiz || null) as Quiz | null;

  if (!quiz) {
    return (
      <div className="home"><div className="home-content"><p>No quiz found. Go back and generate one.</p></div></div>
    );
  }

  const engine = useQuizEngine(quiz);
  const q = engine.question;

  const submitAndNext = () => {
    engine.reveal();
    setTimeout(() => {
      if (engine.index + 1 >= engine.total) {
        navigate('/quiz/result', { 
          state: { 
            quiz, 
            score: engine.score, 
            total: engine.total,
            answers: engine.answers,
            slideContent: location.state?.slideContent
          } 
        });
      } else {
        engine.next();
      }
    }, 600);
  };

  const picked = engine.answers[q.id] ?? null;
  const revealed = engine.revealed[q.id] ?? false;
  const correct = engine.isCorrect(q.id);

  return (
    <div className="home">
      <div className="home-content">
        <h2>{quiz.topic} — Question {engine.index + 1} / {engine.total}</h2>
        <div className="slide" style={{ alignItems: 'stretch' }}>
          <div className="slide-caption" style={{ textAlign: 'left' }}>{q.prompt}</div>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
            {q.choices.map(c => (
              <li key={c.id} style={{ marginBottom: 10 }}>
                <label style={{ 
                  display: 'block', 
                  padding: '10px 14px', 
                  border: '1px solid #dee2e6', 
                  borderRadius: 6, 
                  cursor: 'pointer', 
                  background: picked === c.id ? '#e9ecef' : 'white',
                  transition: 'all 0.2s ease'
                }}>
                  <input
                    type="radio"
                    name="choice"
                    checked={picked === c.id}
                    onChange={() => engine.select(c.id)}
                    style={{ marginRight: 10 }}
                  />
                  {c.text}
                </label>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            <button className="fullscreen-toggle-btn" onClick={engine.prev} disabled={engine.index === 0}>
              Previous
            </button>
            <button className="fullscreen-toggle-btn" onClick={submitAndNext} disabled={!picked}>
              {engine.index + 1 === engine.total ? 'Submit' : 'Next'}
            </button>
          </div>

          {revealed && (
            <div className="error-display" style={{ marginTop: 16 }}>
              <div className="error-content" style={{ 
                backgroundColor: correct ? '#d4edda' : '#f8d7da',
                borderColor: correct ? '#c3e6cb' : '#f5c6cb'
              }}>
                <span className="error-message" style={{ 
                  color: correct ? '#155724' : '#721c24' 
                }}>
                  {correct ? '✅ Correct! ' : '❌ Not quite. '} {q.explanation || ''}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizPlay;



