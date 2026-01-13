
import { GoogleGenAI } from "@google/genai";

export const getAIPersonalityMessage = async (grade: number, feedback: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a warm, professional, and encouraging academic tutor at a leading university. 
      A student received a grade of ${grade}/100 and this feedback: "${feedback}".
      Provide a personalized message of encouragement in HEBREW that highlights their strengths based on the feedback and gives them one small piece of advice for the future. 
      Keep it very positive, motivating, and professional. 
      Limit to 2-3 short sentences in Hebrew.`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "עבודה מצוינת! המשך להשקיע ולפתח את היכולות שלך בעולם הבינה המלאכותית.";
  }
};
