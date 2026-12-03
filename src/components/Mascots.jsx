import React from 'react';

export function CatMascot({ mood = 'idle', className = 'h-24 w-24' }) {
  const isExcited = mood === 'excited';
  return (
    <svg viewBox="0 0 120 120" className={className} aria-label="Mèo Béo">
      {/* Chef beret */}
      <ellipse cx="60" cy="24" rx="26" ry="11" fill="#fb7185" />
      <circle cx="60" cy="14" r="5" fill="#be123c" />
      {/* Ears */}
      <polygon points="28,44 34,20 50,36" fill="#fdba74" stroke="#9a3412" strokeWidth="2.5" />
      <polygon points="92,44 86,20 70,36" fill="#fdba74" stroke="#9a3412" strokeWidth="2.5" />
      <polygon points="33,40 37,26 46,36" fill="#fda4af" />
      <polygon points="87,40 83,26 74,36" fill="#fda4af" />
      {/* Head */}
      <ellipse cx="60" cy="64" rx="36" ry="32" fill="#fed7aa" stroke="#9a3412" strokeWidth="2.5" />
      {/* Forehead stripes */}
      <path d="M54 34 L54 42 M60 33 L60 43 M66 34 L66 42" stroke="#c2410c" strokeWidth="2.5" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="36" cy="68" rx="6" ry="3.5" fill="#fda4af" opacity="0.85" />
      <ellipse cx="84" cy="68" rx="6" ry="3.5" fill="#fda4af" opacity="0.85" />
      {/* Eyes */}
      {isExcited ? (
        <>
          <path d="M40 58 Q45 52 50 58" fill="none" stroke="#431407" strokeWidth="3" strokeLinecap="round" />
          <path d="M70 58 Q75 52 80 58" fill="none" stroke="#431407" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="45" cy="58" r="4.5" fill="#431407" />
          <circle cx="75" cy="58" r="4.5" fill="#431407" />
          <circle cx="43.5" cy="56.5" r="1.5" fill="#fff" />
          <circle cx="73.5" cy="56.5" r="1.5" fill="#fff" />
        </>
      )}
      {/* Nose & Mouth */}
      <polygon points="57,66 63,66 60,70" fill="#fb7185" />
      <path d="M52 74 Q60 80 68 74" fill="none" stroke="#431407" strokeWidth="2.5" strokeLinecap="round" />
      {/* Whiskers */}
      <path d="M22 62 L34 64 M22 70 L34 69 M98 62 L86 64 M98 70 L86 69" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
      {/* Paws holding chopsticks */}
      <circle cx="42" cy="96" r="8" fill="#fed7aa" stroke="#9a3412" strokeWidth="2.2" />
      <circle cx="78" cy="96" r="8" fill="#fed7aa" stroke="#9a3412" strokeWidth="2.2" />
    </svg>
  );
}

export function DogMascot({ mood = 'idle', className = 'h-24 w-24' }) {
  const isExcited = mood === 'excited';
  return (
    <svg viewBox="0 0 120 120" className={className} aria-label="Cún Bơ">
      {/* Headphones band */}
      <path d="M24 58 C24 22, 96 22, 96 58" fill="none" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
      {/* Floppy ears */}
      <ellipse cx="24" cy="58" rx="10" ry="18" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
      <ellipse cx="96" cy="58" rx="10" ry="18" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
      {/* Ear cups */}
      <rect x="14" y="48" width="11" height="22" rx="5" fill="#34d399" stroke="#065f46" strokeWidth="2" />
      <rect x="95" y="48" width="11" height="22" rx="5" fill="#34d399" stroke="#065f46" strokeWidth="2" />
      {/* Head */}
      <ellipse cx="60" cy="64" rx="34" ry="31" fill="#fde68a" stroke="#78350f" strokeWidth="2.5" />
      {/* Cream snout */}
      <ellipse cx="60" cy="73" rx="18" ry="14" fill="#fffbeb" />
      {/* Blush */}
      <ellipse cx="38" cy="68" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.8" />
      <ellipse cx="82" cy="68" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.8" />
      {/* Eyes */}
      {isExcited ? (
        <>
          <path d="M41 56 Q46 50 51 56" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
          <path d="M69 56 Q74 50 79 56" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="46" cy="57" r="4.5" fill="#451a03" />
          <circle cx="74" cy="57" r="4.5" fill="#451a03" />
          <circle cx="44.5" cy="55.5" r="1.5" fill="#fff" />
          <circle cx="72.5" cy="55.5" r="1.5" fill="#fff" />
        </>
      )}
      {/* Nose & happy tongue */}
      <ellipse cx="60" cy="67" rx="5.5" ry="4" fill="#451a03" />
      <path d="M54 75 Q60 82 66 75" fill="none" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="60" cy="82" rx="4" ry="5" fill="#fb7185" />
    </svg>
  );
}

export function DuckMascot({ mood = 'idle', className = 'h-24 w-24' }) {
  const isExcited = mood === 'excited';
  return (
    <svg viewBox="0 0 120 120" className={className} aria-label="Vịt Trà Sữa">
      {/* Little sprout on head */}
      <path d="M60 28 Q60 16 52 14" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="67" cy="17" rx="7" ry="4" transform="rotate(-20 67 17)" fill="#4ade80" />
      {/* Head */}
      <ellipse cx="60" cy="64" rx="35" ry="33" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
      {/* Rosy cheeks */}
      <ellipse cx="36" cy="69" rx="6" ry="4" fill="#fda4af" opacity="0.85" />
      <ellipse cx="84" cy="69" rx="6" ry="4" fill="#fda4af" opacity="0.85" />
      {/* Eyes */}
      {isExcited ? (
        <>
          <path d="M40 57 Q45 51 50 57" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <path d="M70 57 Q75 51 80 57" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="45" cy="57" r="4.5" fill="#1e293b" />
          <circle cx="75" cy="57" r="4.5" fill="#1e293b" />
          <circle cx="43.5" cy="55.5" r="1.5" fill="#fff" />
          <circle cx="73.5" cy="55.5" r="1.5" fill="#fff" />
        </>
      )}
      {/* Duck bill */}
      <ellipse cx="60" cy="70" rx="12" ry="7" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      {/* Boba cup in wing */}
      <rect x="78" y="76" width="18" height="24" rx="4" fill="#fbcfe8" stroke="#9d174d" strokeWidth="2" />
      <line x1="87" y1="68" x2="87" y2="82" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="84" cy="94" r="2" fill="#4a044e" />
      <circle cx="90" cy="94" r="2" fill="#4a044e" />
    </svg>
  );
}
