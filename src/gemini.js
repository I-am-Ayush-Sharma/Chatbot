import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function getGeminiResponse(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
You are a concise chatbot.
Keep answers under 100 words unless explicitly asked for detail.
Use simple language.
Answer directly.
`,
            },
            {
              text: prompt,
            },
          ],
        },
      ],
    });

    return response.text;
  } catch (error) {
    console.error(error);
    return "Sorry, something went wrong.";
  }
}
