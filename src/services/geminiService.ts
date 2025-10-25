import { GoogleGenAI } from "@google/genai";

// FIX: The API key must be obtained exclusively from `process.env.API_KEY` and any related warnings removed.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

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
