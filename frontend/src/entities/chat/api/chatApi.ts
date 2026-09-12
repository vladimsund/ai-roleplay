import { client } from "@/shared";

interface LLMResponse {
  response: string;
}

export const generateLLMResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await client.post<LLMResponse>("/generate", {
      text: prompt,
    });
    return response.data.response;
  } catch (error) {
    console.error("Ошибка при запросе к LLM:", error);
    throw error;
  }
};
