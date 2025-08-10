import React from 'react';
import './ApiKeySetup.css';

const ApiKeySetup: React.FC = () => {
  return (
    <div className="api-key-setup">
      <div className="api-key-content">
        <h2>🔑 API Key Setup Required</h2>
        <p>To use Tiny Cats, you need a free Google Gemini API key:</p>
        
        <div className="steps">
          <div className="step">
            <span className="step-number">1</span>
            <div className="step-content">
              <strong>Get your free API key:</strong>
              <a 
                href="https://aistudio.google.com/app/apikey" 
                target="_blank" 
                rel="noopener noreferrer"
                className="api-link"
              >
                Visit Google AI Studio →
              </a>
            </div>
          </div>
          
          <div className="step">
            <span className="step-number">2</span>
            <div className="step-content">
              <strong>Edit the .env.local file</strong> in your project root
            </div>
          </div>
          
          <div className="step">
            <span className="step-number">3</span>
            <div className="step-content">
              <strong>Replace</strong> <code>your_gemini_api_key_here</code> <strong>with your actual API key</strong>
              <div className="code-example">
                GEMINI_API_KEY=AIzaSyC1234567890abcdef...
              </div>
            </div>
          </div>
          
          <div className="step">
            <span className="step-number">4</span>
            <div className="step-content">
              <strong>Restart</strong> the development server
              <div className="code-example">
                npm run dev
              </div>
            </div>
          </div>
        </div>
        
        <div className="note">
          <strong>Note:</strong> The API key is free and stays on your computer - it's not sent to us!
        </div>
      </div>
    </div>
  );
};

export default ApiKeySetup; 