import OpenAI from 'openai';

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

// Cache for recent responses to avoid repeated API calls
const responseCache = new Map();

export async function getHealthcareAdvice(prompt: string): Promise<string> {
  // Create a cache key based on the prompt
  const cacheKey = `${prompt.substring(0, 50)}_${prompt.length}`;
  
  // Check if we have a cached response for this prompt
  if (responseCache.has(cacheKey)) {
    return responseCache.get(cacheKey);
  }

  try {
    const openai = new OpenAI({ 
      apiKey: process.env.OPENAI_API_KEY || '',
      dangerouslyAllowBrowser: true // Only for development - not recommended for production
    });

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo', // You can change this to 'gpt-4' if you have access
      messages: [
        { role: 'system', content: SYSTEM_INSTRUCTION },
        { role: 'user', content: prompt }
      ],
      temperature: 0.5,
      max_tokens: 500,
      top_p: 0.7,
    });

    const result = response.choices[0].message?.content || "I'm sorry, I couldn't process that request. Please consult a doctor.";
    
    // Cache the response for future identical requests (keep only recent entries)
    responseCache.set(cacheKey, result);
    if (responseCache.size > 10) { // Limit cache size to prevent memory issues
      const firstKey = responseCache.keys().next().value;
      responseCache.delete(firstKey);
    }
    
    return result;
  } catch (error) {
    console.error("OpenAI API Error:", error);
    return "I'm having trouble connecting to my knowledge base. Please try again or seek professional medical advice.";
  }
}