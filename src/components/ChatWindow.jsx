
import { useState } from "react";
import "./ChatWindow.css";

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! I'm your AI assistant. Ask me anything about Asad's portfolio!"
    }
  ]);

  const [input, setInput] = useState("");

  function sendMessage(e) {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = input.trim();

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userMessage },
      {
        role: "assistant",
        text: "Thanks for your question! I'm currently in demo mode. My AI connection is coming soon."
      }
    ]);

    setInput("");
  }

  return (
    <div className="chat-window">
      <header className="chat-header">
        <div>
          <h3>ARIA AI</h3>
          <span>● Online · Portfolio Assistant</span>
        </div>

        <button onClick={onClose} aria-label="Close chat">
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
      </div>

      <form className="chat-input" onSubmit={sendMessage}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
        />

        <button type="submit">↑</button>
      </form>
    </div>
  );
}
