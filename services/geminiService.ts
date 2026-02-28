
import { GoogleGenAI } from "@google/genai";

export const generateMarketingCopy = async (projectName: string, features: string[], location: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a premium, luxury marketing description for a real estate project named "${projectName}" located in "${location}". 
      Key features include: ${features.join(', ')}. 
      The tone should be sophisticated, exclusive, and evocative.`,
      config: {
        // When maxOutputTokens is provided, thinkingBudget must also be set.
        maxOutputTokens: 500,
        thinkingConfig: { thinkingBudget: 250 },
        temperature: 0.8,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
