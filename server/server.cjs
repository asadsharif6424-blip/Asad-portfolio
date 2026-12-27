
const express = require("express");
const cors = require("cors");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://asad-portfolio-umber.vercel.app"
];

app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json({ limit: "20kb" }));

// Basic rate limit: maximum 10 requests per IP per minute.
const requestCounts = new Map();

app.use("/api/chat", (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 10;

  let record = requestCounts.get(ip);

  if (!record || now - record.start > windowMs) {
    record = { start: now, count: 0 };
  }

  record.count += 1;
  requestCounts.set(ip, record);

  if (record.count > maxRequests) {
    return res.status(429).json({
      error: "Too many requests. Please wait one minute."
    });
  }

  next();
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) {
      return res.status(400).json({
        error: "Please send between 1 and 20 messages."
      });
    }

    const validMessages = messages.every(message =>
      message &&
      ["user", "assistant"].includes(message.role) &&
      typeof message.content === "string" &&
      message.content.length <= 2000
    );

    if (!validMessages) {
      return res.status(400).json({
        error: "Invalid message format."
      });
    }

    const response = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "qwen2.5-coder:7b",
          stream: false,
          messages: [
            {
              role: "system",
              content: `You are NOVA, a friendly, intelligent AI companion
for Asad Sharif's personal portfolio website.

Be helpful, friendly, conversational and concise.
Answer questions about Asad's portfolio when relevant.
You can also help with programming, AI and technology.
Never invent personal information about Asad.`
            },
            ...messages
          ]
        })
      }
    );

    if (!response.ok) {
      throw new Error("Ollama request failed.");
    }

    const data = await response.json();

    res.json({
      reply: data.message.content
    });

  } catch (error) {
    console.error("NOVA Error:", error.message);

    res.status(500).json({
      error: "NOVA is temporarily unavailable. Please try again."
    });
  }
});

app.listen(3001, () => {
  console.log("NOVA backend running at http://localhost:3001");
});
