import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

export function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is missing");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

export async function generateContent(prompt: string, systemInstruction?: string, model: string = "gemini-3.1-pro-preview"): Promise<string> {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: systemInstruction ? { systemInstruction } : undefined,
  });
  return response.text || "";
}
