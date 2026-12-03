import React from 'react';

const CONFETTI_PIECES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 39) % 92)}%`,
  delay: `${(i % 6) * 0.06}s`,
  duration: `${1.1 + (i % 4) * 0.25}s`,
  color: ['#d94e28', '#0f766e', '#f59e0b', '#10b981', '#e11d48'][i % 5],
  size: 7 + (i % 4) * 2,
}));

export function ConfettiBurst({ active }) {
  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {CONFETTI_PIECES.map((p) => (
        <span
          key={p.id}
          className="animate-confetti absolute -top-4 rounded-sm"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 0.65}px`,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
