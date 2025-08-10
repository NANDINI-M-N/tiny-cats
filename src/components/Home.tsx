import React from 'react';
import ExamplesList from './ExamplesList';
import PromptInput from './PromptInput';
import Slideshow from './Slideshow';
import ErrorDisplay from './ErrorDisplay';
import ApiKeySetup from './ApiKeySetup';
import { useSlideGenerator } from '../hooks/useSlideGenerator';
import './Home.css';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const {
    slides,
    isLoading,
    error,
    userInput,
    setUserInput,
    generateSlides,
    clearError
  } = useSlideGenerator();
  const navigate = useNavigate();

  // Check if API key is properly configured
  const apiKey = process.env.GEMINI_API_KEY;
  const isApiKeyConfigured = apiKey && apiKey !== 'your_gemini_api_key_here';

  if (!isApiKeyConfigured) {
    return <ApiKeySetup />;
  }

  return (
    <div className="home">
      <div className="home-content">
        <ExamplesList onExampleClick={generateSlides} />
        <PromptInput
          value={userInput}
          onChange={setUserInput}
          onSubmit={generateSlides}
          disabled={isLoading}
        />
        <ErrorDisplay error={error} onClear={clearError} />
        <Slideshow slides={slides} isLoading={isLoading} />
        {!isLoading && slides.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button 
              className="fullscreen-toggle-btn" 
              onClick={() => navigate('/quiz', { 
                state: { 
                  topic: slides[0]?.text?.split(' ').slice(0, 5).join(' ') || 'this topic',
                  slideContent: slides.map(slide => slide.text).join(' '),
                  slideCount: slides.length
                }
              })}
            >
              If you feel like you've learned this, test it with a simple quiz →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home; 