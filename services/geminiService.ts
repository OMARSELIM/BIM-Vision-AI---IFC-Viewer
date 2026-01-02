
import { GoogleGenAI } from "@google/genai";

// Always initialize GoogleGenAI inside the function to ensure it uses the most up-to-date API key from process.env.API_KEY
export const analyzeIFCModel = async (modelMetadata: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", // Complex BIM analysis requires the Pro model for advanced reasoning
      contents: `You are a professional BIM (Building Information Modeling) expert. Analyze the following IFC model metadata and provide a concise summary, key insights, and any potential architectural concerns. Output in professional Markdown.
      
      Model Metadata:
      ${modelMetadata}`,
      config: {
        temperature: 0.7,
      }
    });
    // Directly access the .text property from the response
    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to analyze model. Please check your connectivity.";
  }
};

// Always initialize GoogleGenAI inside the function to ensure it uses the most up-to-date API key from process.env.API_KEY
export const chatAboutElement = async (elementName: string, properties: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", // Technical element context requires high reasoning capability
      contents: `Explain the technical significance and common maintenance requirements for this BIM element: ${elementName}. 
      Properties context: ${properties}.
      Keep the answer technical and helpful for a construction manager.`,
    });
    // Directly access the .text property from the response
    return response.text || "No information found.";
  } catch (error) {
    return "Error querying AI expert.";
  }
};
