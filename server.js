import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000; // ✅ BẮT BUỘC

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // ✅ CHO WEB CHẠY ONLINE

console.log("API loaded:", !!process.env.OPENAI_API_KEY);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.json({ reply: "Em nói gì anh chưa nghe rõ 🥺" });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Bạn là chatbot tư vấn tâm lý, nói tiếng Việt, dịu dàng, chuyên nghiệp, không quá sến."
        },
        { role: "user", content: userMessage }
      ],
    });

    res.json({
      reply: completion.choices[0].message.content,
    });

  } catch (err) {
    console.error("AI ERROR:", err);
    res.status(500).json({
      reply: "Bot đang mệt 😵‍💫, thử lại sau nhé!"
    });
  }
});

app.listen(PORT, () => {
  console.log(`🤖 AI server running on port ${PORT}`);
});