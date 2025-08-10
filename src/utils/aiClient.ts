import { GoogleGenAI, Modality } from '@google/genai';

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY || API_KEY === 'your_gemini_api_key_here') {
  console.error('❌ GEMINI_API_KEY not set properly! Please:');
  console.error('1. Get an API key from https://aistudio.google.com/app/apikey');
  console.error('2. Edit .env.local file');
  console.error('3. Replace "your_gemini_api_key_here" with your actual API key');
}

export const createAIClient = () => {
  if (!API_KEY || API_KEY === 'your_gemini_api_key_here') {
    throw new Error(`
❌ Gemini API key not configured properly!

Please follow these steps:
1. Get a free API key from: https://aistudio.google.com/app/apikey
2. Edit the .env.local file in your project root
3. Replace "your_gemini_api_key_here" with your actual API key
4. Restart the development server

The API key should look like: AIzaSyC...
    `);
  }
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Use the image generation model like the original working code
  return ai.chats.create({
    model: 'gemini-2.0-flash-preview-image-generation',
    config: {
      responseModalities: [Modality.TEXT, Modality.IMAGE], // Enable both text and images
      candidateCount: 1,
      temperature: 0.8,
      topP: 0.9,
      topK: 40,
      maxOutputTokens: 2048,
    },
    history: [],
  });
};

export const additionalInstructions = `
Use a fun story about lots of tiny cats as a metaphor.
Keep sentences short but conversational, casual, and engaging.
Generate a cute, minimal illustration for each sentence with black ink on white background.
No commentary, just begin your explanation.
Keep going until you're done.`;

export const parseError = (error: any): string => {
  const errorString = String(error);
  
  // Check for API key related errors
  if (errorString.includes('API_KEY') || errorString.includes('authentication') || errorString.includes('401')) {
    return 'Invalid API key. Please check your Gemini API key in .env.local';
  }
  
  // Check for model access errors
  if (errorString.includes('400') || errorString.includes('Bad Request')) {
    return 'Model access error. Please verify your API key has access to Gemini models.';
  }
  
  const regex = /{"error":(.*)}/gm;
  const m = regex.exec(errorString);
  try {
    const e = m?.[1];
    if (e) {
      const err = JSON.parse(e);
      return err.message;
    }
    return errorString;
  } catch (e) {
    return errorString;
  }
}; 