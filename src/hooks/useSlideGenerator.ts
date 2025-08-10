import { useState, useCallback } from 'react';
import { SlideData } from '../types/slide';
import { createAIClient, additionalInstructions, parseError } from '../utils/aiClient';

export const useSlideGenerator = () => {
  const [slides, setSlides] = useState<SlideData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userInput, setUserInput] = useState('');

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const generateSlides = useCallback(async (message: string) => {
    if (!message.trim()) return;

    setIsLoading(true);
    setSlides([]);
    setError(null);
    setUserInput('');

    try {
      const chat = createAIClient();
      
      // Use streaming like the original working code
      const result = await chat.sendMessageStream({
        message: message + additionalInstructions,
      });

      let currentText = '';
      let currentImage: HTMLImageElement | null = null;
      const newSlides: SlideData[] = [];

      // Helpers to extract image URLs embedded in text
      const extractImageUrls = (input: string): { cleaned: string; urls: string[] } => {
        let cleaned = input;
        const urls: string[] = [];

        // HTML <img src="..."> tags
        const htmlImgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/gi;
        cleaned = cleaned.replace(htmlImgRegex, (_m, url) => {
          urls.push(url);
          return '';
        });

        // Markdown image syntax ![alt](url)
        const mdImgRegex = /!\[[^\]]*\]\(([^)]+)\)/gi;
        cleaned = cleaned.replace(mdImgRegex, (_m, url) => {
          urls.push(url);
          return '';
        });

        // Bare image URLs (png|jpg|jpeg|gif|webp) possibly surrounded by quotes
        const bareUrlRegex = /https?:\/\/[\w\-._~:/?#\[\]@!$&'()*+,;=%]+\.(?:png|jpe?g|gif|webp)(?:\?[\w\-._~:/?#\[\]@!$&'()*+,;=%]+)?/gi;
        cleaned = cleaned.replace(bareUrlRegex, (url) => {
          urls.push(url);
          return '';
        });

        // Remove common remnants like src="", stray width/height attributes, and lone <img> or quotes
        cleaned = cleaned
          .replace(/\s*src=\s*["']["']\s*/gi, ' ')
          .replace(/\s*width=\s*"\d+"/gi, ' ')
          .replace(/\s*height=\s*"\d+"/gi, ' ')
          .replace(/<\/?img[^>]*>/gi, ' ')
          .replace(/\s{2,}/g, ' ');

        return { cleaned, urls };
      };

      // Process streaming response
      for await (const chunk of result) {
        if (chunk.candidates) {
          for (const candidate of chunk.candidates) {
            if (candidate.content?.parts) {
              for (const part of candidate.content.parts) {
                if (part.text) {
                  // Append and scan for embedded image URLs in the accumulated text
                  currentText += part.text;
                  const { cleaned, urls } = extractImageUrls(currentText);
                  currentText = cleaned;

                  if (urls.length > 0) {
                    const firstUrl = urls[0];
                    try {
                      currentImage = document.createElement('img');
                      currentImage.src = firstUrl;
                    } catch {
                      // ignore
                    }
                  }
                } else {
                  try {
                    const data = part.inlineData;
                    if (data) {
                      currentImage = document.createElement('img');
                      currentImage.src = `data:image/png;base64,${data.data}`;
                    }
                  } catch (e) {
                    // ignore image parsing errors and continue
                  }
                }
                
                // When we have both text and image, create a slide
                if (currentText && currentImage) {
                  newSlides.push({
                    text: currentText.trim(),
                    imageUrl: currentImage.src
                  });
                  
                  // Update slides in real-time
                  setSlides([...newSlides]);
                  
                  // Reset for next slide
                  currentText = '';
                  currentImage = null;
                }
              }
            }
          }
        }
      }
      
      // Fallbacks
      if (!newSlides.length && !currentImage && currentText) {
        // Try to synthesize an image when the stream didn't include one
        try {
          const chatLike = createAIClient() as any;
          if (typeof chatLike.generateIllustration === 'function') {
            const maybeImage = await chatLike.generateIllustration(currentText);
            if (maybeImage) {
              currentImage = document.createElement('img');
              currentImage.src = maybeImage;
            }
          }
        } catch {}
      }

      if (currentImage && currentText) {
        newSlides.push({
          text: currentText.trim(),
          imageUrl: currentImage.src
        });
        setSlides([...newSlides]);
      } else if (currentText.trim()) {
        // If we only have text, still push a slide but keep it clean
        newSlides.push({
          text: currentText.trim(),
          imageUrl: ''
        });
        setSlides([...newSlides]);
      }

      if (newSlides.length === 0) {
        setError('No slides were generated. Please try again with a different prompt.');
      }
      
    } catch (e) {
      const errorMessage = parseError(e);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    slides,
    isLoading,
    error,
    userInput,
    setUserInput,
    generateSlides,
    clearError
  };
}; 