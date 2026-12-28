
import { useState, useRef } from "react";
import AnimeAvatar from "./AnimeAvatar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import "./AICompanion.css";

export default function AICompanion() {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState(null);

  const dragRef = useRef(null);
  const movedRef = useRef(false);
  const suppressClickRef = useRef(false);

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;

    const rect = e.currentTarget.getBoundingClientRect();

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originalX: rect.left,
      originalY: rect.top,
    };

    movedRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      movedRef.current = true;
    }

    if (!movedRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();

    const x = Math.max(
      8,
      Math.min(window.innerWidth - rect.width - 8, drag.originalX + dx)
    );

    const y = Math.max(
      8,
      Math.min(window.innerHeight - rect.height - 8, drag.originalY + dy)
    );

    setPosition({ x, y });
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current) return;

    if (movedRef.current) {
      suppressClickRef.current = true;
    }

    dragRef.current = null;
  };

  const handleClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }

    setIsOpen((prev) => !prev);
  };

  return (
    <div
      className="ai-companion"
      style={
        position
          ? {
              left: `${position.x}px`,
              top: `${position.y}px`,
              right: "auto",
              bottom: "auto",
            }
          : undefined
      }
    >
      {isOpen && (
        <div className="ai-chat-panel">
          <ChatWindow onClose={() => setIsOpen(false)} />
        </div>
      )}

      <button
        type="button"
        className="ai-avatar-button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClick={handleClick}
        aria-label={isOpen ? "Close NOVA" : "Open NOVA"}
        title="Drag NOVA to move"
        style={{
          touchAction: "none",
          cursor: "grab",
        }}
      >
        <AnimeAvatar />

        {!isOpen && (
          <span className="ai-tooltip">
            Drag me or chat with NOVA ✨
          </span>
        )}
      </button>
    </div>
  );
}
