import { GoogleGenAI } from "@google/genai";

export const AI_MODEL = "gemini-2.5-pro";
export const AI_FLASH_MODEL = "gemini-2.5-flash";

export function getAiApiKey() {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.AI_API_KEY || "";
}

export function getAiClient() {
  const apiKey = getAiApiKey();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}
