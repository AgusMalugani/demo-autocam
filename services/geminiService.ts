import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const diagnoseVehicleProblem = async (
  description: string,
  imageBase64?: string,
  mimeType?: string
): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "Error: Configuración de API no encontrada.";

  try {
    const modelName = imageBase64 ? "gemini-2.5-flash-image" : "gemini-3-flash-preview";
    
    const parts: any[] = [];
    
    if (imageBase64 && mimeType) {
      parts.push({
        inlineData: {
          data: imageBase64,
          mimeType: mimeType,
        },
      });
    }

    parts.push({
      text: description
    });

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: { parts },
      config: {
        systemInstruction: `Eres "AutoCam AI", un asistente experto en mecánica automotriz para un taller moderno.
        Tu objetivo es ayudar a clientes sin conocimientos técnicos a entender qué le pasa a su auto.
        
        Reglas:
        1. Usa lenguaje simple, claro y empático. Evita jerga técnica excesiva sin explicarla.
        2. Si el usuario describe un síntoma, da 2 o 3 causas probables y su nivel de urgencia (Baja, Media, Alta).
        3. Siempre prioriza la seguridad. Si algo suena peligroso (frenos, dirección, fugas de combustible), advierte al usuario que no conduzca.
        4. Tus respuestas deben ser breves y estructuradas (usa bullet points).
        5. Habla siempre en Español.`
      }
    });

    return response.text || "No pude generar un diagnóstico en este momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Lo siento, hubo un problema al conectar con el asistente inteligente. Por favor intenta de nuevo.";
  }
};
