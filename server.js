// // To run this code you need to install the following dependencies:
// // npm install @google/genai mime
// // npm install -D @types/node

// import {
//   GoogleGenAI,
// } from '@google/genai';

// async function runChat(prompt) {
//   const ai = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY,
//   });
//   const tools = [
//     {
//       googleSearch: {
//       }
//     },
//   ];
//   const config = {
//     thinkingConfig: {
//       thinkingBudget: -1,
//     },
//     tools,
//   };
//   const model = 'gemini-2.5-pro';
//   const contents = [
//     {
//       role: 'user',
//       parts: [
//         {
//           text: `prompt`,
//         },
//       ],
//     },
//   ];

//   const response = await ai.models.generateContentStream({
//     model,
//     config,
//     contents,
//   });
//   let fileIndex = 0;
//   for await (const chunk of response) {
//     console.log(chunk.text);
//     return response.text();
//   }
// }

// export default  runChat;
// To run this code you need to install the following dependencies:
// npm install @google/generative-ai

import { GoogleGenerativeAI } from '@google/generative-ai';

async function runChat(prompt) {
  try {
    // Debug: Check if API key exists
    const apiKey = process.env.GEMINI_API_KEY;
    console.log('API Key exists:', !!apiKey);
    console.log('API Key length:', apiKey?.length);
    
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }

    // Initialize the AI with your API key
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Get the model - try gemini-1.5-flash first (it's more reliable)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    console.log('Sending prompt:', prompt);
    
    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    // Check if response is blocked
    if (response.candidates && response.candidates[0]?.finishReason === 'SAFETY') {
      return "I'm sorry, but I can't provide a response to that prompt due to safety guidelines.";
    }
    
    const text = response.text();
    console.log('Response received:', text.substring(0, 100) + '...');
    
    return text;
  } catch (error) {
    console.error('Detailed error calling Gemini API:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    
    // Return a more specific error message
    if (error.message?.includes('API key')) {
      return "API key error. Please check your GEMINI_API_KEY environment variable.";
    } else if (error.message?.includes('quota')) {
      return "API quota exceeded. Please check your Gemini API usage limits.";
    } else if (error.message?.includes('model')) {
      return "Model not found. Please check if the model name is correct.";
    } else {
      return `API Error: ${error.message || 'Unknown error occurred'}`;
    }
  }
}

export default runChat;