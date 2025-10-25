import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
// FIX: Import `process` to provide correct type definitions for `process.cwd()`.
// This resolves the error "Property 'cwd' does not exist on type 'Process'"
// which can occur if Node.js types are not properly configured in tsconfig.
import process from 'process';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Vite replaces this with the actual value at build time.
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
    },
  };
});