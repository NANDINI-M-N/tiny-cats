import React, { useState, useEffect } from 'react';
import Slide from './Slide';
import { SlideData } from '../types/slide';
import './Slideshow.css';

interface SlideshowProps {
  slides: SlideData[];
  isLoading: boolean;
}

const Slideshow: React.FC<SlideshowProps> = ({ slides, isLoading }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);


  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
    
    // Reset scroll position when entering full screen
    if (!isFullScreen) {
      setTimeout(() => {
        const container = document.querySelector('.slides-container.fullscreen-presentation');
        if (container) {
          container.scrollLeft = 0;
        }
      }, 100);
    }
  };

  // Handle escape key to exit full screen
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullScreen) {
        setIsFullScreen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    if (isFullScreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isFullScreen]);

  return (
    <div className="slideshow">
      {isLoading && (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Generating cat explanation...</p>
        </div>
      )}
      
      {slides.length > 0 && (
        <div className="slideshow-header">
          <button 
            className="fullscreen-toggle-btn"
            onClick={toggleFullScreen}
            title={isFullScreen ? "Exit presentation mode" : "Enter presentation mode"}
          >
            {isFullScreen ? (
              // Exit full screen icon
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="4,14 10,14 10,20"></polyline>
                <polyline points="20,10 14,10 14,4"></polyline>
                <line x1="14" y1="10" x2="21" y2="3"></line>
                <line x1="3" y1="21" x2="10" y2="14"></line>
              </svg>
            ) : (
              // Enter full screen icon
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15,3 21,3 21,9"></polyline>
                <polyline points="9,21 3,21 3,15"></polyline>
                <line x1="21" y1="3" x2="14" y2="10"></line>
                <line x1="3" y1="21" x2="10" y2="14"></line>
              </svg>
            )}
            <span>{isFullScreen ? "Exit Presentation" : "Present Full Screen"}</span>
          </button>
        </div>
      )}

      <div className={`slides-container ${isFullScreen ? 'fullscreen-presentation' : ''}`}>
        {isFullScreen && (
          <button 
            className="fullscreen-exit-btn"
            onClick={toggleFullScreen}
            title="Exit presentation mode (Esc)"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        )}
        {slides.map((slide, index) => (
          <Slide key={index} slide={slide} />
        ))}
      </div>
    </div>
  );
};

export default Slideshow; 