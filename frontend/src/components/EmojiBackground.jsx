import React from "react";

const emojis = ["🎉","💜","✨","🎊","🌸","🦄"];

export default function EmojiBackground() {
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
      {Array.from({length: 20}).map((_, i) => {
        const size = Math.random() * 30 + 20;
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 5 + 5;
        return (
          <span
            key={i}
            className="emoji-float absolute"
            style={{
              left: `${left}%`,
              fontSize: `${size}px`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            {emoji}
          </span>
        );
      })}
    </div>
  );
}