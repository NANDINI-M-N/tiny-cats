import React, { useState } from 'react';
import { SlideData } from '../types/slide';
import { marked } from 'marked';
import './Slide.css';

interface SlideProps {
  slide: SlideData;
}

const Slide: React.FC<SlideProps> = ({ slide }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const openFullScreen = () => {
    setIsFullScreen(true);
  };

  const closeFullScreen = () => {
    setIsFullScreen(false);
  };

  // Handle escape key to close full screen
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullScreen) {
        closeFullScreen();
      }
    };

    if (isFullScreen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isFullScreen]);

  return (
    <>
      <div className="slide">
        <div className="slide-image-container">
          {slide.imageUrl ? (
            <img 
              src={slide.imageUrl} 
              alt="AI generated cat illustration" 
              className="slide-image"
              onClick={openFullScreen}
              title="Click to view full screen"
            />
          ) : (
            <div className="image-placeholder">
              <div className="cat-emoji">🐱</div>
              <div className="placeholder-text">Image is not available for this part</div>
            </div>
          )}
          <div className="image-expand-hint">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,3 21,3 21,9"></polyline>
              <polyline points="9,21 3,21 3,15"></polyline>
              <line x1="21" y1="3" x2="14" y2="10"></line>
              <line x1="3" y1="21" x2="10" y2="14"></line>
            </svg>
          </div>
        </div>
        
        <div 
          className="slide-caption"
          dangerouslySetInnerHTML={{ __html: marked.parse(slide.text) }}
        />
      </div>

      {/* Full Screen Modal */}
      {isFullScreen && slide.imageUrl && (
        <div className="fullscreen-modal" onClick={closeFullScreen}>
          <div className="fullscreen-content" onClick={(e) => e.stopPropagation()}>
            <button className="fullscreen-close" onClick={closeFullScreen}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <img 
              src={slide.imageUrl} 
              alt="AI generated cat illustration - Full Screen" 
              className="fullscreen-image"
            />
            <div className="fullscreen-caption">
              <div dangerouslySetInnerHTML={{ __html: marked.parse(slide.text) }} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Slide; 