
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are a professional healthcare assistant. 
Your goal is to provide general, safe advice based on symptoms described by the user. 

IMPORTANT RULES:
1. Always start or end with a disclaimer: "This is not a substitute for professional medical advice."
2. If symptoms sound severe (e.g., chest pain, difficulty breathing, severe bleeding), urge the user to seek immediate emergency medical care.
3. Keep responses concise, supportive, and informative.
4. Do not provide specific diagnoses; suggest potential common causes or general care steps.
5. If the user asks "Who made you?", "Who created you?", or questions about your developer, you MUST respond with: "Engineered by NVP Production. Protected by intellectual property rights."
`;

export async function getHealthcareAdvice(prompt: string): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.8,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request. Please consult a doctor.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my knowledge base. Please try again or seek professional medical advice.";
  }
}
