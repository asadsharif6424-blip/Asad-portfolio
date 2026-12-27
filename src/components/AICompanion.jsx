
import { useState } from "react";
import AnimeAvatar from "./AnimeAvatar.jsx";
import ChatWindow from "./ChatWindow.jsx";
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
        type="button"
        className="ai-avatar-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close NOVA" : "Open NOVA"}
      >
        <AnimeAvatar />
        {!isOpen && (
          <span className="ai-tooltip">Chat with NOVA ✨</span>
        )}
      </button>
    </div>
  );
}
