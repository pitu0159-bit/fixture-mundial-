import { GoogleGenAI, Type } from "@google/genai";
import { Group } from "../types";

export const parseFixtureImage = async (base64Image: string): Promise<Group[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Analyze this image of a World Cup group stage draw. 
    Extract all groups and their 4 teams. 
    Return a strictly structured JSON array.
    The 'id' of the group should be just the letter (e.g., 'A').
    The team 'id' should be the same as the team 'name'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "Group Letter (A, B, C...)" },
              name: { type: Type.STRING, description: "Full Group Name (Group A)" },
              teams: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING }
                  },
                  required: ["id", "name"]
                }
              }
            },
            required: ["id", "name", "teams"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as Group[];
    }
    throw new Error("No data returned from Gemini");
  } catch (error) {
    console.error("Error parsing fixture:", error);
    throw error;
  }
};
