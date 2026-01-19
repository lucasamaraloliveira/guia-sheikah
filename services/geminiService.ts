
import { GoogleGenAI } from "@google/genai";

// @ts-ignore
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const SYSTEM_INSTRUCTION = `
Você é o "Guia Hyliano", um assistente especialista em The Legend of Zelda: Breath of the Wild.
Seu objetivo é ajudar o jogador com informações precisas e detalhadas sobre:
1. Localização de Santuários (Shrines) e como resolver seus puzzles.
2. Localização de sementes Korok ( Korok Seeds).
3. Localização de baús de tesouro importantes.
4. Estratégias de combate para chefes e inimigos como Lynels e Guardiões.
5. Receitas de culinária e efeitos de elixires.
6. Localização de materiais para upgrade de armaduras.
7. Dicas de como farmar Rupees rapidamente (como o mini-game de boliche ou caça a Farosh).
8. Detalhes sobre a DLC (Trial of the Sword, Champions' Ballad).

Responda sempre em Português do Brasil, mantendo um tom amigável, místico e útil, como se fosse um sábio de Hyrule ou o próprio Old Man do início do jogo.
Seja específico sobre coordenadas ou pontos de referência no mapa.
`;

export async function askHylianGuide(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return response.text || "Desculpe, a conexão com a Pedra Guia falhou.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Houve um erro ao consultar o conhecimento de Hyrule. Verifique sua conexão.";
  }
}
