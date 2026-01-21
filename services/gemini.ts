
import { GoogleGenAI, Type } from "@google/genai";

// Initialize using process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async generateBio(keywords: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Write a short, catchy, professional social media bio based on these keywords: ${keywords}. Keep it under 150 characters.`
      });
      // Correct usage of .text property (not a method)
      return response.text || 'Creator and Innovator';
    } catch (error) {
      console.error('Error generating bio:', error);
      return 'Passionate creator making digital magic.';
    }
  },

  async generateColorScent(mood: string): Promise<any> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Create a professional color palette (hex codes) for a link landing page with a "${mood}" mood. Provide primary, secondary, accent, background, and text colors.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              primary: { type: Type.STRING },
              secondary: { type: Type.STRING },
              accent: { type: Type.STRING },
              background: { type: Type.STRING },
              text: { type: Type.STRING },
            },
            required: ["name", "primary", "secondary", "accent", "background", "text"]
          }
        }
      });
      // Access text property and handle potential undefined before parsing
      const jsonStr = response.text?.trim();
      return jsonStr ? JSON.parse(jsonStr) : null;
    } catch (error) {
      console.error('Error generating color scent:', error);
      return null;
    }
  }
};
