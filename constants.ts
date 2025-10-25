
import type { ModelOption } from './types';

export const AI_MODELS: ModelOption[] = [
  {
    id: 'Image Generation (e.g., Midjourney, DALL-E 3)',
    name: 'Image Generation',
    description: 'For creating visuals, art, and photorealistic images.',
    placeholder: 'e.g., A majestic lion wearing a crown, cinematic lighting, hyperrealistic',
  },
  {
    id: 'Complex Text & Reasoning (e.g., Gemini Pro, GPT-4)',
    name: 'Complex Text & Reasoning',
    description: 'For coding, math problems, and in-depth analysis.',
    placeholder: 'e.g., Write a python script to scrape a website and save the data to a CSV file',
  },
  {
    id: 'Creative Writing (e.g., Gemini Flash for stories)',
    name: 'Creative Writing',
    description: 'For stories, poems, scripts, and marketing copy.',
    placeholder: 'e.g., Write a short story about a robot who discovers music',
  },
  {
    id: 'Simple Q&A & Summary (e.g., Gemini Flash for speed)',
    name: 'Simple Q&A & Summary',
    description: 'For summarizing articles, explaining concepts, and quick answers.',
    placeholder: 'e.g., Summarize the main points of the theory of relativity in simple terms',
  },
];
