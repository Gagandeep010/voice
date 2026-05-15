import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function generateContent(prompt) {
  try {
    const result =
      await model.generateContent(prompt);

    const response =
      await result.response;

    return response.text();
  } catch (error) {
    console.error("Gemini Error:", error);

    return null;
  }
}