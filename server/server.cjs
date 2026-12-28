
const express = require("express");
const cors = require("cors");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://asad-portfolio-umber.vercel.app"
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.log("Blocked CORS origin:", origin);
    return callback(null, false);
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

app.use(express.json({ limit: "20kb" }));

// Rate limit: 10 requests per minute per IP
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

  record.count++;
  requestCounts.set(ip, record);

  if (record.count > maxRequests) {
    return res.status(429).json({
      error: "Too many requests. Please wait one minute."
    });
  }

  next();
});

// NOVA AI endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.length > 20
    ) {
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

    // Fixed creator identity response
    const lastUserMessage =
      [...messages].reverse().find(m => m.role === "user")?.content || "";

    if (
      /\b(who created you|who made you|who built you|who developed you|who is your creator|who's your creator|who is your developer)\b/i.test(lastUserMessage)
    ) {
      return res.json({
        reply: "I'm NOVA, a personal AI assistant created and configured for this portfolio by Asad Sharif. I'm here to help visitors with AI, programming, technology, and Asad's projects."
      });
    }

    // Connect to local Qwen 3B
    const response = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "qwen2.5:3b",
          stream: false,
          messages: [
            {
              role: "system",
              content: `You are NOVA, the personal AI assistant on Asad Sharif's portfolio website.

Your creator and portfolio owner is Asad Sharif.

If asked who created you, explain that you were created and configured for this portfolio by Asad Sharif.

Never claim that Anthropic, OpenAI, Google, or another company created you.

Help visitors with Asad's portfolio, AI, programming, software engineering, and technology.

Be friendly, confident, helpful, and concise.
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
