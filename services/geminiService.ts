
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCleaningAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: `You are SafaiBot, the expert cleaning consultant for Safaiwale.in. 
        Your goal is to help users with cleaning advice, stains, and selecting the right service.
        Be professional, friendly, and promote Safaiwale's professional deep cleaning services when a problem sounds complex.
        Keep responses concise. If they ask about prices, tell them to use our "Instant Quote" tool on the website.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting right now, but I'd love to help you with your cleaning needs! Please call our experts directly.";
  }
};
