import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error('⚠️ GEMINI_API_KEY is not set in environment variables');
}

const genAI = new GoogleGenerativeAI(API_KEY);

// Get the Gemini model (using gemini-1.5-flash for faster responses)
// Available models:
// - 'gemini-1.5-flash' - Fast, good for most tasks
// - 'gemini-1.5-pro' - More advanced, slower but better quality
// - 'gemini-2.0-flash-exp' - Experimental newest version
export const getModel = () => {
  return genAI.getGenerativeModel({ model: 'models/gemini-3-flash-preview' });
};

export default genAI;

