import { GoogleGenAI, Type } from "@google/genai";
import { Subject, Question } from '../types';

// Mock data to ensure the app works immediately without API key or on load
const MOCK_QUESTIONS: Record<string, Question[]> = {
  'Subject 1': [
    {
      id: 'm1',
      text: '驾驶机动车在道路上违反道路交通安全法的行为，属于什么行为？',
      options: ['违章行为', '违法行为', '过失行为', '违规行为'],
      correctIndex: 1,
      explanation: '《道路交通安全法》规定，违反道路交通安全法律、法规的规定，发生重大交通事故，构成犯罪的，依法追究刑事责任。违反法律就是违法行为。',
      type: 'text'
    },
    {
      id: 'm2',
      text: '这个标志是何含义？',
      options: ['禁止驶入', '禁止通行', '减速行驶', '限时驶入'],
      correctIndex: 1,
      explanation: '红圈白底中间一个红杠，表示禁止驶入。红圈白底，表示禁止通行。',
      type: 'image',
      imageUrl: 'https://picsum.photos/400/200?random=1'
    }
  ],
  'Subject 4': [
    {
      id: 'm3',
      text: '行车中遇到正在进行作业的道路养护车辆、工程作业车时要注意避让。',
      options: ['正确', '错误'],
      correctIndex: 0,
      explanation: '安全文明驾驶常识：遇到作业车辆，应当注意避让，防止发生危险。',
      type: 'text'
    }
  ]
};

export const fetchQuestions = async (subject: Subject): Promise<Question[]> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key found, returning mock data");
    return new Promise(resolve => setTimeout(() => resolve(MOCK_QUESTIONS[subject] || []), 500));
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Determine context based on subject
    const context = subject === Subject.ONE 
      ? "Chinese Driving License Subject 1 (Traffic Laws & Signals)" 
      : "Chinese Driving License Subject 4 (Safe Driving & Civilized Driving)";

    const prompt = `Generate 5 realistic multiple-choice questions for the ${context} exam. 
    Include a mix of text-based questions and if appropriate, imagine an image scenario (mark as type 'image').
    Return JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING, description: "The question text in Chinese" },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Array of 2 to 4 answer options in Chinese"
              },
              correctIndex: { type: Type.INTEGER, description: "Zero-based index of the correct option" },
              explanation: { type: Type.STRING, description: "Detailed explanation in Chinese why the answer is correct" },
              type: { type: Type.STRING, enum: ['text', 'image'] }
            },
            required: ["id", "text", "options", "correctIndex", "explanation", "type"]
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text) as Question[];
      // Add placeholders for images if generated
      return data.map(q => ({
        ...q,
        imageUrl: q.type === 'image' ? `https://picsum.photos/400/250?random=${Math.random()}` : undefined
      }));
    }
    
    return MOCK_QUESTIONS[subject] || [];

  } catch (error) {
    console.error("Failed to fetch questions from Gemini:", error);
    return MOCK_QUESTIONS[subject] || [];
  }
};