import React from 'react';
import './ErrorDisplay.css';

interface ErrorDisplayProps {
  error: string | null;
  onClear: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error, onClear }) => {
  if (!error) return null;

  return (
    <div className="error-display">
      <div className="error-content">
        <span className="error-message">Something went wrong: {error}</span>
        <button className="error-close" onClick={onClear} aria-label="Close error">
          ×
        </button>
      </div>
    </div>
  );
};

export default ErrorDisplay; 