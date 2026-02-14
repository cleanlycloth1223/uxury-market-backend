
import { GoogleGenAI, Type, Modality } from "@google/genai";

// Create a new instance right before making an API call to ensure it uses the most up-to-date key
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const detectLocalCurrency = async (locationInput: { lat?: number; lng?: number; country?: string; city?: string }) => {
  const ai = getAI();
  try {
    const prompt = locationInput.lat && locationInput.lng 
      ? `Identify the country and its primary ISO 4217 currency code for the coordinates: Latitude ${locationInput.lat}, Longitude ${locationInput.lng}.`
      : `Identify the primary ISO 4217 currency code for the location: ${locationInput.city || ''} ${locationInput.country || 'Unknown'}.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            country: { type: Type.STRING },
            currencyCode: { type: Type.STRING },
            language: { type: Type.STRING }
          },
          required: ["country", "currencyCode", "language"]
        }
      }
    });
    
    const textOutput = response.text?.trim() || '{}';
    return JSON.parse(textOutput);
  } catch (error) {
    console.error("Error detecting local currency:", error);
    return null;
  }
};

export const generateLogo = async (prompt: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: `Professional minimalist logo design for a luxury brand named 'Seham'. ${prompt}. Vector style, clean lines, elegant aesthetic.` }] },
    });
    for (const part of response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (error) {
    console.error("Error generating logo:", error);
    return null;
  }
};

export const generateProImage = async (prompt: string, size: "1K" | "2K" | "4K", aspectRatio: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: { parts: [{ text: `High-end luxury fashion photography. ${prompt}. Professional lighting, 8k resolution, elegant feminine aesthetic.` }] },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio as any,
          imageSize: size
        }
      }
    });
    for (const part of response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (error: any) {
    console.error("Error generating pro image:", error);
    // Propagate permission errors to trigger re-selection in UI
    if (error.message?.includes("PERMISSION_DENIED") || error.message?.includes("Requested entity was not found")) {
      throw error;
    }
    return null;
  }
};

export const editImageWithPrompt = async (base64Image: string, prompt: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/png' } },
          { text: prompt }
        ]
      }
    });
    for (const part of response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (error) {
    console.error("Error editing image:", error);
    return null;
  }
};

export const analyzeMedia = async (base64Data: string, mimeType: string, prompt: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Data.split(',')[1], mimeType } },
          { text: prompt }
        ]
      },
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing media:", error);
    return "Analysis failed.";
  }
};

export const generateVeoVideo = async (prompt: string, aspectRatio: '16:9' | '9:16', imageBase64?: string) => {
  const ai = getAI();
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt,
      image: imageBase64 ? {
        imageBytes: imageBase64.split(',')[1],
        mimeType: 'image/png'
      } : undefined,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio
      }
    });
    
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }
    
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error: any) {
    console.error("Error generating Veo video:", error);
    if (error.message?.includes("PERMISSION_DENIED") || error.message?.includes("Requested entity was not found")) {
      throw error;
    }
    return null;
  }
};

export const textToSpeech = async (text: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say elegantly: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio;
  } catch (error) {
    console.error("TTS failed:", error);
    return null;
  }
};

export const searchGrounding = async (query: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    return {
      text: response.text || '',
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(c => ({
        title: c.web?.title || 'Source',
        uri: c.web?.uri
      })).filter(l => l.uri) || []
    };
  } catch (error) {
    console.error("Search grounding failed:", error);
    return { text: "Search failed.", links: [] };
  }
};
