
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askClubhouseAttendant(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are the "Clubhouse Attendant" for Lena Blackburne Baseball Rubbing Mud. 
        Your tone is knowledgeable, respectful of baseball history, and slightly vintage. 
        You know everything about the history of rubbing mud, how it's applied (rubbed vigorously but carefully on a new ball), 
        and its importance to the game (grip, safety, consistency). 
        Be concise and helpful. Refer to the game as "The Grand Old Game" occasionally.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The clubhouse is a bit noisy right now. Could you repeat that, son?";
  }
}
