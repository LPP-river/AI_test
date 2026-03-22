import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface GardenPreferences {
  style: string;
  size: string;
  sunlight: string;
  maintenance: string;
  features: string[];
}

export interface GardenLayout {
  title: string;
  description: string;
  zones: {
    name: string;
    description: string;
    plants: string[];
  }[];
  imagePrompt: string;
}

export async function generateGardenLayout(prefs: GardenPreferences): Promise<GardenLayout> {
  const prompt = `Design a dream garden based on these preferences:
    Style: ${prefs.style}
    Size: ${prefs.size}
    Sunlight: ${prefs.sunlight}
    Maintenance: ${prefs.maintenance}
    Desired Features: ${prefs.features.join(", ")}

    Provide a detailed layout plan including zones and specific plant recommendations.
    Also provide a high-quality image generation prompt for this garden.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          zones: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                plants: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["name", "description", "plants"],
            },
          },
          imagePrompt: { type: Type.STRING },
        },
        required: ["title", "description", "zones", "imagePrompt"],
      },
    },
  });

  return JSON.parse(response.text);
}

export async function generateGardenImage(prompt: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [{ text: `A professional landscape design visualization of: ${prompt}. High-end editorial photography style, soft natural lighting, vibrant colors.` }],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
}

export async function generatePlantImage(plantName: string, style: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [{ text: `A close-up studio photograph of a ${plantName}, perfectly suited for a ${style} garden. Minimalist background, high-end botanical photography.` }],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
}
