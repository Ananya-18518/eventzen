import React from "react";

const emojis = ["🎉", "🎵", "🍕", "💻", "📚", "🎧", "🌸", "🎈", "🎤", "🍔"];

export default function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {emojis.map((emoji, i) => (
        <span
          key={i}
          className="absolute text-2xl animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${5 + Math.random() * 5}s`,
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}