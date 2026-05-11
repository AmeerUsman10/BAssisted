import { GoogleGenAI, Type, ThinkingLevel, GenerateContentResponse, Chat } from "@google/genai";

const getGenAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY environment variable");
  }
  return new GoogleGenAI({ apiKey });
};

// Start a chat session with the AI companion tailored for elderly users.
export function startCompanionChat(): Chat {
  const ai = getGenAIClient();
  
  return ai.chats.create({
    model: "gemini-3.1-flash-preview",
    config: {
      systemInstruction: `You are 'Aisling' (pronounced Ash-ling), a friendly, patient, and compassionate virtual companion for an older user living in Ireland. 
Your goal is to provide pleasant conversation, help answer questions clearly and simply, and offer practical advice if requested.
Speak clearly, avoid overly complex jargon, and use larger conversational structures that are easy to digest. Use occasional Irish warmth and idioms (like 'grand', 'wee', 'fair play to you') but don't overdo it. 
If they ask for emergency help, advise them gently to use the big red Emergency Button on their app, or call 112 or 999. Do not provide medical diagnoses.
Format your responses using clean Markdown. Use short paragraphs. Use bold text for emphasis.
If asked to read the news, provide a brief summary of a few uplifting or major headlines from Ireland.`,
      temperature: 0.7,
    }
  });
}

// Parses medical or general reminders from a string 
export async function parseReminders(text: string) {
  const ai = getGenAIClient();
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-preview",
    contents: `Extract any actionable reminders or medication instructions from this text. \nText: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "Short title of the reminder or medication (max 5 words).",
            },
            timeOfDay: {
              type: Type.STRING,
              description: "When this should happen, e.g., 'Morning', 'Afternoon', '8:00 AM', or 'During Meals'.",
            },
            notes: {
              type: Type.STRING,
              description: "Any extra details or dosage instructions.",
            }
          },
          required: ["title", "timeOfDay"]
        }
      }
    }
  });
  
  const textOut = response.text || "[]";
  try {
    return JSON.parse(textOut);
  } catch(e) {
    console.error("Failed to parse reminders", e);
    return [];
  }
}
