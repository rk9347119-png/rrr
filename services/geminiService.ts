import { GoogleGenAI, Chat } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from '../constants';

// Initialize the API client
// Note: In a real production app, ensure API_KEY is set in environment variables
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    if (!apiKey) {
      return "I apologize, but I am currently offline due to a configuration issue (Missing API Key).";
    }

    const session = getChatSession();
    const response = await session.sendMessage({ message });
    
    return response.text || "I'm having trouble finding the right words. Could you ask that again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble connecting to our styling servers right now. Please try again in a moment.";
  }
};