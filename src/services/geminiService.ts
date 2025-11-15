import { GoogleGenAI } from "@google/genai";

// By initializing lazily, we prevent the app from crashing on startup
// if the API key is not set. A clear error will be shown to the user instead.
const getAiClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("Google Gemini API Key not found. Please set the API_KEY environment variable. On services like Vercel or Netlify, you should set this in the project settings. For local development, you can create a .env file. (کلید API گوگل Gemini یافت نشد. لطفاً متغیر محیطی API_KEY را تنظیم کنید. در سرویس‌هایی مانند Vercel، آن را در تنظیمات پروژه قرار دهید و برای اجرای محلی، یک فایل .env بسازید)");
    }
    return new GoogleGenAI({ apiKey });
};

export const optimizePrompt = async (targetModel: string, userPrompt: string): Promise<string> => {
  if (!userPrompt.trim()) {
    throw new Error("User prompt cannot be empty.");
  }

  const model = "gemini-2.5-flash";

  const systemPrompt = `You are a world-class prompt engineering expert. Your sole purpose is to refine and enhance a user's prompt to make it more effective for a specific target AI model.

RULES:
- Analyze the user's intent and the target AI's capabilities.
- Add detail, context, constraints, and specify the desired format if applicable.
- Do NOT add any explanations, introductions, greetings, or any text outside of the prompt itself.
- Your entire output must be ONLY the optimized prompt as a raw string.
- The language of the optimized prompt should be the same as the user's prompt.`;

  const fullPrompt = `Target AI Model:
${targetModel}

User's Original Prompt:
"${userPrompt}"

Optimized Prompt:`;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to optimize prompt: ${error.message}`);
    }
    throw new Error("An unknown error occurred while optimizing the prompt.");
  }
};