/**
 * NESMA chatbot backend
 *
 * HOW TO USE:
 * 1. In VS Code terminal, run: npm install
 * 2. Create a file named .env in the same folder
 * 3. Add your key like this:
 *    OPENAI_API_KEY=your_real_key_here
 * 4. Start the server:
 *    npm start
 *
 * IMPORTANT:
 * Never put your OpenAI key inside frontend files like script.js or chatbot.js
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message || "";

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "You are a helpful assistant for NESMA, a fragrance brand. Help users choose perfumes, explain delivery, describe products, and stay concise, elegant, and brand-friendly.",
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const reply =
      response.output_text || "I'm here to help you with NESMA fragrances.";

    res.json({ reply });
  } catch (error) {
    console.error("Chatbot error:", error);
    res.status(500).json({
      reply: "Sorry, the assistant is temporarily unavailable.",
    });
  }
});

app.listen(port, () => {
  console.log(`NESMA chatbot server running at http://localhost:${port}`);
});