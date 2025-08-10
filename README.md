# Tiny Cats - React Frontend Application

This is a React-powered AI application that explains complex topics using adorable cat metaphors with automatically generated illustrations.

## Features

- 🐱 **AI-Powered Explanations**: Uses Google's Gemini AI to create fun, engaging explanations
- 🎨 **Auto-Generated Illustrations**: Each explanation comes with cute AI-generated images
- ⚡ **React Architecture**: Modern component-based frontend with TypeScript
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile
- 🌙 **Light/Dark Mode**: Automatic theme switching based on system preferences

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **AI Integration**: Google Gemini 2.0 Flash (with image generation)
- **Styling**: CSS with light-dark mode support
- **Routing**: React Router DOM

## Prerequisites

- Node.js (version 16 or higher)
- A Gemini API key from Google AI Studio

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your API key:**
   - Edit the `.env.local` file
   - Replace `your_gemini_api_key_here` with your actual Gemini API key
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:5173`
   - The application should be running!

## How to Use

1. **Try Examples**: Click on any of the example prompts like "Explain how neural networks work"
2. **Custom Prompts**: Type your own question in the text area and press Enter
3. **View Slides**: Watch as the AI generates a slideshow with cat metaphors and illustrations
4. **Navigate**: Scroll horizontally through the generated slides

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # App header
│   ├── Home.tsx        # Main page
│   ├── ExamplesList.tsx # Example prompts
│   ├── PromptInput.tsx  # User input
│   ├── Slideshow.tsx   # Slide container
│   ├── Slide.tsx       # Individual slide
│   └── ErrorDisplay.tsx # Error handling
├── hooks/
│   └── useSlideGenerator.ts # AI integration hook
├── utils/
│   └── aiClient.ts     # Gemini API client
├── types/
│   └── slide.ts        # TypeScript definitions
├── App.tsx             # Main app component
└── main.tsx           # React entry point
```

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

Enjoy exploring complex topics with tiny cats! 🐾
