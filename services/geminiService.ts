
import { GoogleGenAI, Type } from "@google/genai";
import { ProductSuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getProductSuggestions = async (ppc: number): Promise<ProductSuggestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 3 realistic Ghana street or market products that a hustler could sell to make approximately GH${ppc} profit per single unit/sale. 
      The description should be a very short 1-line phrase explaining why it fits or where to sell it. 
      Also, provide a valid Google Material Icon name (e.g., 'shopping_bag', 'smartphone', 'headphones', 'local_mall', 'diamond', etc.) that best represents the item.
      Focus on items relevant to the Ghanaian economy (Accra, Kumasi, etc.).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              icon: { type: Type.STRING, description: "A valid Google Material Icon identifier" },
            },
            required: ["name", "description", "icon"],
          },
        },
      },
    });

    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as ProductSuggestion[];
  } catch (error) {
    console.error("Error fetching AI suggestions:", error);
    throw error;
  }
};
