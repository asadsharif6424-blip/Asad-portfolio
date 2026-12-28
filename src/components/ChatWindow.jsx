
import { useState } from "react";
import "./ChatWindow.css";

// NOVA public backend
const API_URL = "https://desktop-br8hs70.tailfbdabb.ts.net";

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! I'm NOVA, Asad's AI companion. What would you like to know?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();

    const userMessage = input.trim();

    if (!userMessage || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", text: userMessage }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages.map((message) => ({
            role: message.role,
            content: message.text
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI connection failed");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply
        }
      ]);

    } catch (error) {
      console.error("NOVA connection error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: `Sorry! I couldn't connect to my AI brain. ${error.message}`
        }
      ]);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-window">

      <header className="chat-header">
        <div>
          <h3>NOVA AI</h3>
          <span>●Your Personal Intelligent Assistant</span>
        </div>

        <button
          onClick={onClose}
          aria-label="Close chat"
        >
          ×
        </button>
      </header>

      <div className="chat-messages">

        {messages.map((message, index) => (
          <div
            key={index}
            className={`chat-message ${message.role}`}
          >
            {message.text}
          </div>
        ))}

        {loading && (
          <div className="chat-message assistant nova-typing">
            <span className="typing-dot"></span>
            <span className="typing-dot"></span>
            <span className="typing-dot"></span>
          </div>
        )}

      </div>

      <form className="chat-input" onSubmit={sendMessage}>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask NOVA anything..."
          disabled={loading}
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
        >
          {loading ? "..." : "↑"}
        </button>

      </form>

    </div>
  );
}
