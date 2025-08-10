# 🚀 Setup Instructions for Tiny Cats Project

## **Critical: Environment Variables Setup**

You need to create a `.env` file in your project root (same folder as `package.json`) with the following content:

```bash
# Gemini API Keys for Tiny Cats Project

# Main API key for slide generation (Gemini 2.0 Flash with image generation)
GEMINI_API_KEY=AIzaSyCqH4DEDza9BKFGspWYipCNZyROkYVepGI

# Quiz API key for quiz operations (Gemini 2.0 Flash Lite)
GEMINI_QUIZ_API_KEY=AIzaSyCqH4DEDza9BKFGspWYipCNZyROkYVepGI
```

## **Step-by-Step Setup:**

### 1. **Create the .env file**
- Open your project folder (`C:\Users\91939\Downloads\tiny-cats`)
- Create a new file named `.env` (exactly this name, no extension)
- Copy and paste the content above
- Save the file

### 2. **Restart the development server**
- Stop the current server (Ctrl+C in your terminal)
- Run: `npm run dev`

### 3. **Test the complete flow**
1. **Generate cat explanation**: Enter a topic (e.g., "neural networks")
2. **View slides**: See the cat-themed explanation with illustrations
3. **Take quiz**: Click "test it with a simple quiz" button
4. **Answer questions**: The quiz will be based on the actual content explained

## **What's Fixed:**

✅ **Quiz prompts** - No more cat references, focuses on actual content
✅ **Content integration** - Quiz uses the cat explanation content
✅ **API key separation** - Different keys for different AI models
✅ **Enhanced flow** - Seamless transition from explanation to quiz
✅ **Context awareness** - Quiz knows what was actually explained

## **Expected Behavior:**

- **Phase 1**: Cat-themed explanations with illustrations (multimodal)
- **Phase 2**: Normal quiz based on the actual content explained
- **Integration**: Seamless flow between explanation and testing
- **Context**: Quiz questions directly relate to what was learned

## **Troubleshooting:**

If you get errors:
1. **Check .env file** exists and has correct content
2. **Restart server** after creating .env
3. **Verify API keys** are valid and not placeholder text
4. **Check console** for specific error messages

## **File Structure:**
```
tiny-cats/
├── .env                    ← CREATE THIS FILE
├── package.json
├── src/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── config/
└── README.md
```

**Note**: The `.env` file is hidden by default in Windows. Make sure you're creating it in the correct location!
