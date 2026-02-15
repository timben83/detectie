import { GoogleGenAI, Type } from "@google/genai";
import { Exercise, Language } from "../types";

const apiKey = process.env.API_KEY;

// Create the AI instance once (if API key is available).
// In a real app, we might handle missing keys more gracefully in UI.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateExercises = async (
  level: string,
  area: string,
  language: Language
): Promise<Exercise[]> => {
  if (!ai) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const langInstruction = language === 'nl' 
    ? "IMPORTANT: Generate the response completely in Dutch (Nederlands)." 
    : "Generate the response in English.";

  const systemInstruction = `
    You are an expert K9 Scent Detection coach, highly knowledgeable about NSDB (Nederlandse Speur- en Detectie Bond) standards.
    
    Your goal is to create high-quality, safe, and challenging training exercises for a handler and their dog based on their specific diploma level.
    
    ${langInstruction}
    
    The user will provide a 'Level' (ranging from Level 1 to Ere-Klasse) and an 'Area'.
    
    Level Guide for context:
    - Level 1: Basic. Single hide. Accessible.
    - Level 2: Multiple hides. Some height variation.
    - Level 3: Distractions, inaccessible hides, larger areas.
    - Level 4: Unknown number of hides, time pressure.
    - Level 5: Very complex, converging odors, high endurance.
    - Ere-Klasse: Top tier, extreme precision and difficulty.

    Special Area Instruction:
    - If the Area is "Mystery Search": Ignore strict competition rules. Create fun, novelty scent games suitable for a home environment. Suggest using consumer products (e.g., finding a specific tea bag, a favorite toy, or a hidden treat) if the user implies casual play, or using target odor in very creative ways (e.g., "Find the key", "The Floor is Lava"). The goal is engagement and mental stimulation.

    Create 3 distinct exercises.
    For each exercise, provide:
    1. A catchy title.
    2. A clear objective (what skill is being worked on).
    3. Setup instructions (how to place hides, environment prep).
    4. Step-by-step execution guide.
    5. Handler tips (leash handling, reading the dog).
    6. Estimated duration.
    7. Difficulty rating (Easy/Medium/Hard) relative to the chosen level.

    Ensure the exercises are creative and not just "hide the odor and find it". incorporate specific drills like:
    - Converging odor problems.
    - High/Low hides.
    - Inaccessible hides.
    - Blank areas (clearing a room).
    - Distraction training.
    
    Format the output strictly as a JSON array of objects.
  `;

  const prompt = `Generate 3 scent detection exercises for Level: "${level}" in the Area: "${area}". Language: ${language === 'nl' ? 'Dutch' : 'English'}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              objective: { type: Type.STRING },
              setup: { type: Type.STRING },
              steps: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              tips: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              duration: { type: Type.STRING },
            },
            required: ["title", "objective", "setup", "steps", "tips", "difficulty", "duration"]
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No content generated from Gemini.");
    }

    const exercises = JSON.parse(jsonText) as Exercise[];
    
    // Ensure IDs are present (sometimes AI might skip or hallucinate, good to have a fallback)
    return exercises.map((ex, index) => ({
      ...ex,
      id: ex.id || `ex-${Date.now()}-${index}`
    }));

  } catch (error) {
    console.error("Error generating exercises:", error);
    throw error;
  }
};
