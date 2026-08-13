import { GoogleGenAI } from '@google/genai';

export function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

export async function generateGeminiText(prompt: string) {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('Chave GEMINI_API_KEY não foi configurada no arquivo .env.local');
  }

  const candidateModels = [
    'gemini-3.6-flash',
    'gemini-3.5-flash',
    'gemini-2.5-flash-lite',
    'gemini-flash-latest'
  ];

  for (const modelName of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
      });
      if (response && response.text) {
        return response.text;
      }
    } catch (e: any) {
      if (e?.message?.includes('404') || e?.message?.includes('NOT_FOUND')) {
        continue;
      }
      throw e;
    }
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: prompt,
  });
  return response.text;
}
