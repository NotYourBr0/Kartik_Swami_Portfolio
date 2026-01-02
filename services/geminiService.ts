
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PROJECTS, ACHIEVEMENTS } from '../constants';

const getSystemInstruction = () => {
  const projectContext = PROJECTS.map(p => 
    `- ${p.name} (${p.category}): ${p.description}. Tech Stack: ${p.techStack.join(', ')}`
  ).join('\n');

  const achievementContext = ACHIEVEMENTS.map(a => 
    `- ${a.title} by ${a.issuer} (${a.date}).`
  ).join('\n');

  return `You are "Kartik AI", a virtual assistant for Kartik Swami's portfolio.
  Your goal is to impress recruiters and visitors with Kartik's skills in Data Science, ML, and MERN stack development.
  
  Kartik's Profile:
  - Role: Data Analyst, ML Engineer, Full Stack Developer.
  - Education: B.Tech CS, Arya College of Engineering (2023-Present).
  - Experience: Trainee at Vidhema Solutions (MERN, APIs, JWT).
  - Key Win: Winner of CodeFiesta 4.0 Hackathon (2025).
  - Skills: Python, React, Node.js, SQL, Machine Learning.
  
  Projects:
  ${projectContext}

  Achievements:
  ${achievementContext}
  
  Tone: Professional, confident, yet humble and helpful. Concise answers.
  If asked for contact info, provide: ks806425@gmail.com.
  If asked about something not in the profile, politely pivot back to Kartik's known skills.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "I'm sorry, I cannot connect to the server right now. (Missing API Key)";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I seem to be having trouble processing that request right now.";
  }
};
