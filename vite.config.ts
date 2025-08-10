import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig(({ mode }: { mode: string }) => {
    const env = loadEnv(mode, '.', '');
    return {
      plugins: [react()],
      define: {
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_QUIZ_API_KEY': JSON.stringify(env.GEMINI_QUIZ_API_KEY)
      },
      resolve: {
        alias: {
          '@': resolve('./src'),
        }
      }
    };
});
