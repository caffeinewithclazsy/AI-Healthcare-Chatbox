// Medical Knowledge Base - 100 Questions & Answers
const medicalKnowledgeBase: Record<string, { answer: string; riskLevel: string; intent: string }> = {
  // General Symptoms (1-10)
  "fever": {
    answer: "A fever is usually a sign your body is fighting an infection. Common causes include viral or bacterial infections.\n\nGeneral Advice:\n- Rest and stay hydrated\n- Take over-the-counter fever reducers if needed\n- Monitor your temperature\n\nWhen to Seek Help: If fever exceeds 103°F (39.4°C), lasts more than 3 days, or is accompanied by severe symptoms.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "symptom_check"
  },
  "tired": {
    answer: "Constant fatigue can have many causes including lack of sleep, stress, poor diet, anemia, or underlying health conditions.\n\nGeneral Advice:\n- Ensure 7-9 hours of quality sleep\n- Eat a balanced diet\n- Stay hydrated\n- Manage stress\n- Exercise regularly\n\nWhen to Seek Help: If fatigue persists despite lifestyle changes or affects daily functioning.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "symptom_check"
  },
  "headache": {
    answer: "Persistent headaches can be caused by tension, dehydration, eye strain, migraines, or other conditions.\n\nGeneral Advice:\n- Stay hydrated\n- Rest in a quiet, dark room\n- Apply cold or warm compress\n- Practice relaxation techniques\n- Maintain regular sleep schedule\n\nWhen to Seek Help: If headache is severe, sudden, follows a head injury, or is accompanied by fever, stiff neck, or confusion.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "medium",
    intent: "symptom_check"
  },
  "dizziness": {
    answer: "Sudden dizziness can be caused by inner ear problems, low blood pressure, dehydration, or blood sugar issues.\n\nGeneral Advice:\n- Sit or lie down immediately\n- Stand up slowly\n- Stay hydrated\n- Eat regular meals\n- Avoid sudden movements\n\nWhen to Seek Help: If dizziness is severe, recurrent, or accompanied by chest pain, difficulty speaking, or weakness.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "medium",
    intent: "symptom_check"
  },
  "weak": {
    answer: "Feeling weak despite eating properly could indicate nutritional deficiencies, thyroid issues, chronic fatigue, or other conditions.\n\nGeneral Advice:\n- Ensure balanced nutrition with adequate protein\n- Stay hydrated\n- Get sufficient rest\n- Consider vitamin D and B12 levels\n- Gradual, regular exercise\n\nWhen to Seek Help: If weakness persists, worsens, or is accompanied by other symptoms.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "symptom_check"
  },
  
  // Heart & Chest (11-20)
  "chest pain": {
    answer: "CHEST PAIN REQUIRES IMMEDIATE ATTENTION\n\nChest pain can be serious, especially on the left side. While it might be muscular or digestive, it could also indicate heart problems.\n\nSeek EMERGENCY care immediately if you have:\n- Crushing or squeezing chest pain\n- Pain spreading to arm, jaw, or back\n- Shortness of breath\n- Sweating, nausea, or dizziness\n- Rapid or irregular heartbeat\n\nCall Emergency Services NOW if:\n- Pain is severe or sudden\n- You have difficulty breathing\n- You feel faint or lose consciousness\n\nDo NOT drive yourself to the hospital.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "emergency",
    intent: "emergency"
  },
  "heart attack": {
    answer: "HEART ATTACK SYMPTOMS - SEEK EMERGENCY HELP\n\nCommon Signs:\n- Chest pain or discomfort (pressure, squeezing)\n- Pain in arms, neck, jaw, or back\n- Shortness of breath\n- Cold sweat, nausea, lightheadedness\n- Unusual fatigue\n\nIMMEDIATE ACTION:\n1. Call Emergency Services NOW\n2. Chew aspirin (if not allergic)\n3. Rest and wait for help\n4. Do NOT drive yourself\n\nNote: Symptoms can differ in women and may be more subtle.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "emergency",
    intent: "emergency"
  },
  "heart beats fast": {
    answer: "Rapid heartbeat (palpitations) can be caused by stress, anxiety, caffeine, exercise, or heart conditions.\n\nGeneral Advice:\n- Practice deep breathing\n- Reduce caffeine and stimulants\n- Stay hydrated\n- Rest and relax\n- Monitor your pulse\n\nWhen to Seek Help: If rapid heartbeat is persistent, irregular, or accompanied by chest pain, dizziness, or fainting.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "medium",
    intent: "symptom_check"
  },
  "high blood pressure": {
    answer: "High blood pressure (hypertension) often has no symptoms but increases risk of heart disease and stroke.\n\nNatural Management:\n- Reduce sodium intake\n- Exercise regularly (30 min/day)\n- Maintain healthy weight\n- Limit alcohol\n- Manage stress\n- Eat potassium-rich foods\n- Quit smoking\n\nWhen to Seek Help: If BP consistently exceeds 140/90, or immediately if above 180/120.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "medium",
    intent: "lifestyle_advice"
  },
  
  // Respiratory (21-30)
  "cough": {
    answer: "A cough lasting 2 weeks could be due to post-viral effects, allergies, asthma, or infection.\n\nGeneral Advice:\n- Stay hydrated\n- Use honey for dry cough\n- Use humidifier\n- Avoid irritants\n- Rest your voice\n\nWhen to Seek Help: If cough persists beyond 3 weeks, produces blood, causes breathing difficulty, or is accompanied by fever or weight loss.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "symptom_check"
  },
  "shortness of breath": {
    answer: "Shortness of breath can range from mild (anxiety, exertion) to serious (heart/lung conditions).\n\nGeneral Advice:\n- Sit upright and rest\n- Practice controlled breathing\n- Avoid triggers (allergens, smoke)\n- Maintain healthy weight\n\nSeek IMMEDIATE help if:\n- Breathing difficulty is sudden or severe\n- Lips or face turn blue\n- Chest pain accompanies it\n- You feel faint\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "high",
    intent: "symptom_check"
  },
  
  // Mental Health (31-40)
  "anxious": {
    answer: "Feeling anxious all the time may indicate an anxiety disorder that needs attention.\n\nSelf-Help Strategies:\n- Practice deep breathing exercises\n- Regular physical activity\n- Limit caffeine and alcohol\n- Maintain sleep routine\n- Try meditation or mindfulness\n- Talk to someone you trust\n\nWhen to Seek Help: If anxiety interferes with daily life, causes panic attacks, or leads to depression.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "medium",
    intent: "mental_health"
  },
  "depression": {
    answer: "Depression is a common but serious mood disorder affecting how you feel and think.\n\nSigns:\n- Persistent sadness or emptiness\n- Loss of interest in activities\n- Changes in appetite or sleep\n- Fatigue or decreased energy\n- Feelings of worthlessness\n- Difficulty concentrating\n\nWhat Helps:\n- Professional counseling/therapy\n- Regular exercise\n- Social support\n- Healthy lifestyle\n- Possible medication (consult doctor)\n\nSeek Help: If symptoms last 2+ weeks or affect daily functioning.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "high",
    intent: "mental_health"
  },
  "stress": {
    answer: "Chronic stress affects both mental and physical health.\n\nNatural Stress Reduction:\n- Regular exercise (even walking helps)\n- Deep breathing or meditation\n- Adequate sleep (7-9 hours)\n- Balanced nutrition\n- Time management\n- Set boundaries\n- Connect with loved ones\n- Practice hobbies\n\nWhen to Seek Help: If stress feels overwhelming or causes physical symptoms.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "lifestyle_advice"
  },
  
  // Digestive (41-50)
  "stomach pain": {
    answer: "Stomach pain after eating could indicate indigestion, food intolerance, gastritis, or ulcers.\n\nGeneral Advice:\n- Eat smaller, frequent meals\n- Avoid spicy/fatty foods\n- Don't lie down immediately after eating\n- Identify trigger foods\n- Stay hydrated\n- Try antacids for relief\n\nWhen to Seek Help: If pain is severe, persistent, or accompanied by vomiting, blood in stool, or weight loss.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "symptom_check"
  },
  "acidity": {
    answer: "Acidity/acid reflux occurs when stomach acid flows back into the esophagus.\n\nQuick Relief:\n- Antacids\n- Avoid trigger foods (spicy, oily, citrus)\n- Don't lie down after meals\n- Elevate head while sleeping\n- Eat smaller meals\n\nPrevention:\n- Maintain healthy weight\n- Avoid late-night eating\n- Limit caffeine and alcohol\n- Quit smoking\n\nWhen to Seek Help: If symptoms occur frequently or don't improve with lifestyle changes.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "symptom_check"
  },
  
  // Lifestyle & Preventive (81-90)
  "water": {
    answer: "Proper hydration is essential for overall health.\n\nRecommended Intake:\n- Average adult: 8-10 glasses (2-2.5 liters) daily\n- More if physically active or in hot climate\n- Adjust based on individual needs\n\nBenefits:\n- Regulates body temperature\n- Supports digestion\n- Improves skin health\n- Boosts energy\n- Aids kidney function\n\nSigns of Dehydration: Dark urine, dry mouth, fatigue, headache.\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "lifestyle_advice"
  },
  "healthy diet": {
    answer: "A balanced diet supports overall health and disease prevention.\n\nKey Components:\n- Fruits and vegetables (5+ servings/day)\n- Whole grains\n- Lean proteins\n- Healthy fats (nuts, olive oil, fish)\n- Limited processed foods and sugar\n- Adequate fiber\n\nTips:\n- Eat varied colors of produce\n- Control portion sizes\n- Stay hydrated\n- Limit salt and sugar\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "lifestyle_advice"
  },
  "sleep": {
    answer: "Quality sleep is crucial for physical and mental health.\n\nRecommended Duration:\n- Adults: 7-9 hours/night\n- Teenagers: 8-10 hours\n- Children: 9-12 hours\n\nBetter Sleep Tips:\n- Consistent sleep schedule\n- Dark, quiet, cool room\n- No screens before bed\n- Avoid caffeine late in day\n- Relaxation routine\n- Regular exercise (not before bed)\n\nThis is not a substitute for professional medical advice.",
    riskLevel: "low",
    intent: "lifestyle_advice"
  },
};

// Keywords mapping to knowledge base entries
const keywordMapping: Record<string, string[]> = {
  "fever": ["fever", "temperature", "hot", "burning"],
  "tired": ["tired", "fatigue", "exhausted", "weakness", "weak"],
  "headache": ["headache", "head pain", "migraine"],
  "dizziness": ["dizziness", "dizzy", "vertigo", "lightheaded"],
  "chest pain": ["chest pain", "chest tightness", "heart pain", "left side chest"],
  "heart attack": ["heart attack", "cardiac arrest", "myocardial infarction"],
  "heart beats fast": ["heart beats fast", "rapid heartbeat", "palpitations", "racing heart"],
  "high blood pressure": ["high blood pressure", "hypertension", "bp high"],
  "cough": ["cough", "coughing", "dry cough", "wet cough"],
  "shortness of breath": ["shortness of breath", "breathless", "difficulty breathing", "can't breathe"],
  "anxious": ["anxious", "anxiety", "worry", "nervous"],
  "depression": ["depression", "depressed", "sad", "hopeless"],
  "stress": ["stress", "stressed", "overwhelmed"],
  "stomach pain": ["stomach pain", "abdominal pain", "belly ache", "gastric"],
  "acidity": ["acidity", "acid reflux", "heartburn", "gerd"],
  "water": ["water", "hydration", "drink water"],
  "healthy diet": ["healthy diet", "diet plan", "nutrition", "eat healthy"],
  "sleep": ["sleep", "insomnia", "can't sleep", "sleeping"]
};

export async function getHealthcareAdvice(prompt: string): Promise<string> {
  const lowerPrompt = prompt.toLowerCase();
  
  console.log('User query:', lowerPrompt);
  
  // Check for greetings
  const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'];
  const isGreeting = greetings.some(g => lowerPrompt === g || lowerPrompt.startsWith(g + ' ') || lowerPrompt.endsWith(' ' + g));
  
  if (isGreeting) {
    const greetingResponse = {
      intent: "greeting",
      response: "Hello! How can I help you today?"
    };
    return JSON.stringify(greetingResponse, null, 2);
  }
  
  // Check for small talk (no symptoms mentioned)
  const smallTalkPhrases = ['how are you', 'whats up', 'whats new', 'tell me about yourself', 'who are you', 'what can you do'];
  const isSmallTalk = smallTalkPhrases.some(phrase => lowerPrompt.includes(phrase)) && 
                      !Object.keys(keywordMapping).some(key => lowerPrompt.includes(key));
  
  if (isSmallTalk) {
    const smallTalkResponse = {
      intent: "small_talk",
      risk_level: "none",
      symptoms: [],
      response: "I'm an AI healthcare assistant here to help you with health-related questions. I can provide information about symptoms, health conditions, and general wellness advice. What would you like to know?",
      advice: "",
      when_to_seek_help: "",
      disclaimer: "This is not a substitute for professional medical advice."
    };
    return JSON.stringify(smallTalkResponse, null, 2);
  }
  
  // Find matching knowledge base entry
  let bestMatch: string | null = null;
  let highestScore = 0;
  
  for (const [key, keywords] of Object.entries(keywordMapping)) {
    for (const keyword of keywords) {
      if (lowerPrompt.includes(keyword)) {
        const score = keyword.length / lowerPrompt.length;
        if (score > highestScore) {
          highestScore = score;
          bestMatch = key;
        }
      }
    }
  }
  
  // If we found a match, return the structured response
  if (bestMatch && medicalKnowledgeBase[bestMatch]) {
    const entry = medicalKnowledgeBase[bestMatch];
    
    // Extract symptoms from user input
    const extractedSymptoms = [prompt];
    
    const structuredResponse = {
      intent: entry.intent,
      risk_level: entry.riskLevel,
      symptoms: extractedSymptoms,
      response: entry.answer.split('\n\n')[0], // First paragraph as main response
      advice: entry.answer.split('\n\n')[1] || "", // Second paragraph as advice
      when_to_seek_help: entry.answer.includes('When to Seek Help') || entry.answer.includes('Seek EMERGENCY') || entry.answer.includes('Call Emergency') 
        ? entry.answer.split('\n\n').slice(2).join('\n\n') 
        : "",
      disclaimer: "This is not a substitute for professional medical advice. Please consult a healthcare professional for personalized advice."
    };
    
    return JSON.stringify(structuredResponse, null, 2);
  }
  
  // Default response for unmatched queries
  const defaultResponse = {
    intent: "general_question",
    risk_level: "low",
    symptoms: [],
    response: "Thank you for your question. I'm a healthcare assistant trained to provide general health information. For this specific question, I recommend consulting with a healthcare professional who can provide personalized advice based on your complete medical history.",
    advice: "In the meantime, monitor your symptoms, stay hydrated, get adequate rest, and maintain a healthy diet.",
    when_to_seek_help: "Seek professional help if symptoms worsen, persist, or significantly impact your daily life.",
    disclaimer: "This is not a substitute for professional medical advice."
  };
  
  return JSON.stringify(defaultResponse, null, 2);
}