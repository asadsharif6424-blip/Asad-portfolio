
import { useState } from "react";
import AnimeAvatar from "./AnimeAvatar";
import ChatWindow from "./ChatWindow";
import "./AICompanion.css";

export default function AICompanion() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="ai-companion">

      {isOpen && (
        <div className="ai-chat-panel">
          <ChatWindow onClose={() => setIsOpen(false)} />
        </div>
      )}

      <button
        className="ai-avatar-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        <AnimeAvatar />
        {!isOpen && <span className="ai-tooltip">Chat with ARIA ✨</span>}
      </button>

    </div>
  );
}
