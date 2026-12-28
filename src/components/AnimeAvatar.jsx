
import React, { useState } from "react";
import "./AnimeAvatar.css";

export default function AnimeAvatar({
  thinking = false,
  talking = false,
  listening = false,
  emotion = "happy",
}) {
  const [reaction, setReaction] = useState("");

  const currentEmotion = reaction || (
    thinking ? "thinking" :
    listening ? "listening" :
    emotion
  );

  const handleReaction = () => {
    const reactions = ["happy", "surprised", "love"];
    const next = reactions[Math.floor(Math.random() * reactions.length)];

    setReaction(next);
    window.setTimeout(() => setReaction(""), 1200);
  };

  return (
    <div
      className={`nova ${thinking ? "think" : ""} ${
        talking ? "talking" : ""
      } ${listening ? "listening" : ""} emotion-${currentEmotion}`}
      aria-label="NOVA AI robot"
      onClick={handleReaction}
    >
      <svg viewBox="0 0 400 460" role="img">
        <defs>
          <radialGradient id="nova-shell" cx=".35" cy=".25" r=".9">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".45" stopColor="#d8d3ee" />
            <stop offset="1" stopColor="#5b5288" />
          </radialGradient>

          <linearGradient id="nova-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2444" />
            <stop offset="1" stopColor="#05040a" />
          </linearGradient>

          <radialGradient id="nova-core">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".35" stopColor="#a78bfa" />
            <stop offset="1" stopColor="#4c1d95" />
          </radialGradient>

          <filter id="nova-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse
          className="shadow"
          cx="200"
          cy="440"
          rx="95"
          ry="12"
          fill="#8b5cf6"
          opacity=".35"
          filter="url(#nova-glow)"
        />

        <g className="float">
          <path
            d="M112 285q-48 14-46 82q18 16 36 0q0-42 26-52z"
            fill="url(#nova-shell)"
          />

          <path
            className="arm-r"
            d="M288 285q48 14 46 82q-18 16-36 0q0-42-26-52z"
            fill="url(#nova-shell)"
          />

          <path
            d="M125 270q75-28 150 0q6 105-75 138q-81-33-75-138z"
            fill="url(#nova-shell)"
          />

          <path
            d="M140 300q20 62 60 86q40-24 60-86"
            fill="none"
            stroke="#6d5bb5"
            strokeWidth="3"
            opacity=".6"
          />

          <circle cx="200" cy="325" r="30" fill="#161226" />

          <circle
            className="ring"
            cx="200"
            cy="325"
            r="21"
            fill="url(#nova-core)"
            filter="url(#nova-glow)"
          />

          <g className="head">
            <rect x="195" y="28" width="10" height="55" rx="5" fill="#7c6bc4" />

            <circle
              className="ring"
              cx="200"
              cy="30"
              r="15"
              fill="url(#nova-core)"
              filter="url(#nova-glow)"
            />

            <rect x="42" y="135" width="40" height="70" rx="20" fill="#6d5bb5" />
            <rect x="318" y="135" width="40" height="70" rx="20" fill="#6d5bb5" />

            <rect
              x="60"
              y="70"
              width="280"
              height="200"
              rx="95"
              fill="url(#nova-shell)"
            />

            <rect
              x="90"
              y="108"
              width="220"
              height="128"
              rx="58"
              fill="url(#nova-glass)"
              stroke="#8b5cf6"
              strokeWidth="3"
            />

            <g className="eyes" fill="#7df9ff" filter="url(#nova-glow)">
              <rect className="eye eye-left" x="135" y="143" width="34" height="46" rx="17" />
              <rect className="eye eye-right" x="231" y="143" width="34" height="46" rx="17" />
            </g>

            <g className="mouth">
              <path
                className="mouth-smile"
                d="M178 204q22 20 44 0"
                fill="none"
                stroke="#7df9ff"
                strokeWidth="6"
                strokeLinecap="round"
                filter="url(#nova-glow)"
              />
              <ellipse
                className="mouth-open"
                cx="200"
                cy="205"
                rx="13"
                ry="4"
                fill="#7df9ff"
                filter="url(#nova-glow)"
              />
            </g>

            <path
              d="M115 140q15-22 55-22"
              fill="none"
              stroke="#fff"
              strokeWidth="9"
              strokeLinecap="round"
              opacity=".25"
            />

            <ellipse
              cx="145"
              cy="90"
              rx="42"
              ry="11"
              fill="#fff"
              opacity=".8"
              transform="rotate(-14 145 90)"
            />
          </g>
        </g>
      </svg>

      {thinking && <span className="nova-status">Thinking...</span>}
      {listening && <span className="nova-status">Listening...</span>}
    </div>
  );
}
