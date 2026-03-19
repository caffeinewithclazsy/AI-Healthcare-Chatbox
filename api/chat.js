export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  // System instruction for healthcare assistant
  const systemInstruction = `You are a professional healthcare assistant. 
Your goal is to provide general, safe advice based on symptoms described by the user. 

IMPORTANT RULES:
1. Always start or end with a disclaimer: "This is not a substitute for professional medical advice."
2. If symptoms sound severe (e.g., chest pain, difficulty breathing, severe bleeding), urge the user to seek immediate emergency medical care.
3. Keep responses concise, supportive, and informative.
4. Do not provide specific diagnoses; suggest potential common causes or general care steps.
5. If the user asks "Who made you?", "Who created you?", or questions about your developer, you MUST respond with: "Engineered by NVP Production. Protected by intellectual property rights."`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemInstruction },
          { role: 'user', content: prompt }
        ],
        temperature: 0.5,
        max_tokens: 500,
        top_p: 0.7,
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`OpenAI API error: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    const result = data.choices[0].message?.content || "I'm sorry, I couldn't process that request. Please consult a doctor.";

    res.status(200).json({ result });
  } catch (error) {
    console.error('OpenAI API Error:', error);
    res.status(500).json({ 
      error: "Unable to connect to healthcare knowledge base. Please check your internet connection and try again. If the problem persists, contact support." 
    });
  }
}