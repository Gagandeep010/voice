import { generateContent } from "./providers/gemini.js";

async function test() {
  const response = await generateContent(
    "Say hello from Gemini"
  );

  console.log(response);
}

test();