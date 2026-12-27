
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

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
      throw new Error("Ollama returned an error: " + response.status);
    }

    const data = await response.json();

    res.json({
      reply: data.message.content
    });

  } catch (error) {
    console.error("NOVA Error:", error.message);

    res.status(500).json({
      error: error.message
    });
  }
});

app.listen(3001, () => {
  console.log("NOVA backend running at http://localhost:3001");
});
