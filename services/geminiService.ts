import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-2.5-flash';

export const generateExplanation = async (
  topic: string,
  context: string,
  userQuery?: string
): Promise<string> => {
  if (!apiKey) {
    return "请配置 API KEY 以启用 AI 导师功能。";
  }

  try {
    const prompt = `
      你是一位世界级的量子物理学教授，擅长用通俗易懂的语言解释复杂的概念。
      
      当前主题: ${topic}
      当前模拟状态/上下文: ${context}
      
      ${userQuery ? `用户的问题: ${userQuery}` : '请简要解释当前展示的量子现象及其原理。限制在 200 字以内。'}
      
      请使用中文回答。如果涉及公式，请尽量用文字描述或简单的文本表示。
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful and knowledgeable physics tutor.",
      }
    });

    return response.text || "无法生成解释。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 服务暂时不可用，请稍后再试。";
  }
};

export const streamChatResponse = async function* (history: {role: string, parts: {text: string}[]}[], newMessage: string) {
    if (!apiKey) {
        yield "请配置 API KEY。";
        return;
    }

    try {
        const chat = ai.chats.create({
            model: MODEL_NAME,
            history: history,
            config: {
                systemInstruction: "你是一位量子力学专家。请基于用户的实验环境回答问题。保持回答简洁有趣。",
            }
        });

        const result = await chat.sendMessageStream({ message: newMessage });
        
        for await (const chunk of result) {
            yield chunk.text || '';
        }

    } catch (error) {
        console.error("Stream Error", error);
        yield "发生错误，请重试。";
    }
}
