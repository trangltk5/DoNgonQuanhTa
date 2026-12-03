import React, { useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { COSMIC_MESSAGES, MOODS, getDishImage } from '../data/dishes';
import { playCelebrate, playPop } from '../utils/sound';
import { ResultCard } from './ResultCard';

const BOX_THEMES = [
  {
    id: 0,
    label: 'Hộp Đất Nung',
    gradient: 'from-[#d94e28] to-amber-500',
    icon: '🎁',
  },
  {
    id: 1,
    label: 'Hộp Thảo Mộc',
    gradient: 'from-teal-700 to-emerald-500',
    icon: '🌿',
  },
  {
    id: 2,
    label: 'Hộp Đêm Nay',
    gradient: 'from-zinc-800 to-stone-600',
    icon: '✨',
  },
];

export function GameBlindBox({
  dishes,
  muted,
  favorites,
  onToggleFavorite,
  onSkipToday,
  cityId,
  onRevealDish,
}) {
  const [selectedMood, setSelectedMood] = useState('any');
  const [openingIdx, setOpeningIdx] = useState(null);
  const [openedIdx, setOpenedIdx] = useState(null);
  const [result, setResult] = useState(null);
  const [cosmicMsg, setCosmicMsg] = useState('');

  const moodFiltered =
    selectedMood === 'any'
      ? dishes
      : dishes.filter((d) => d.moods && d.moods.includes(selectedMood));

  const pool = moodFiltered.length > 0 ? moodFiltered : dishes;

  const handleOpenBox = (idx) => {
    if (pool.length === 0 || openingIdx !== null) return;
    playPop(muted);
    setOpeningIdx(idx);
    setResult(null);

    setTimeout(() => {
      const picked = pool[Math.floor(Math.random() * pool.length)];
      const msg = COSMIC_MESSAGES[Math.floor(Math.random() * COSMIC_MESSAGES.length)];
      setOpeningIdx(null);
      setOpenedIdx(idx);
      setResult(picked);
      setCosmicMsg(msg);
      playCelebrate(muted);
      onRevealDish(picked);
    }, 650);
  };

  const resetBoxes = () => {
    setOpenedIdx(null);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Mood Selector */}
      <div>
        <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          Bước 1: Chọn tâm trạng hiện tại của bạn
        </p>
        <div className="flex flex-wrap gap-2">
          {MOODS.map((m) => {
            const active = selectedMood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  playPop(muted);
                  setSelectedMood(m.id);
                  resetBoxes();
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-zinc-900 text-white shadow-md dark:bg-amber-400 dark:text-zinc-950'
                    : 'border border-stone-300 bg-white text-zinc-700 hover:border-[#d94e28] dark:border-white/10 dark:bg-slate-800/80 dark:text-zinc-200'
                }`}
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Blind Boxes */}
      <div>
        <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-amber-300">
          <Gift className="h-3.5 w-3.5" />
          Bước 2: Chạm 1 túi mù để nhận tín hiệu món ngon ({pool.length} món hợp gu)
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          {BOX_THEMES.map((box) => {
            const isShaking = openingIdx === box.id;
            const isOpened = openedIdx === box.id;
            return (
              <button
                key={box.id}
                type="button"
                disabled={pool.length === 0 || openingIdx !== null}
                onClick={() => handleOpenBox(box.id)}
                className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border-2 p-6 text-center transition duration-300 ${
                  isOpened
                    ? 'border-[#d94e28] bg-amber-50/70 shadow-lg dark:border-amber-400/60 dark:bg-amber-500/10'
                    : 'border-stone-200 bg-white hover:-translate-y-1.5 hover:border-[#d94e28] hover:shadow-xl dark:border-white/10 dark:bg-slate-800/70'
                } ${isShaking ? 'animate-wiggle-soft scale-105' : ''}`}
              >
                {isOpened && result ? (
                  <img
                    src={getDishImage(result)}
                    alt={result.name}
                    className="h-24 w-32 rounded-2xl object-cover shadow-md"
                  />
                ) : (
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${box.gradient} text-4xl shadow-lg transition-transform group-hover:scale-110`}
                  >
                    {box.icon}
                  </div>
                )}
                <p className="mt-3 text-sm font-bold text-zinc-900 dark:text-white">
                  {isOpened && result ? result.name : box.label}
                </p>
                <p className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {isShaking
                    ? 'Đang mở túi...'
                    : isOpened
                    ? 'Đã mở khóa!'
                    : 'Bấm để khui ngay'}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {pool.length === 0 && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-center text-sm font-medium text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-200">
          Không có món nào khớp bộ lọc hiện tại — thử chọn lại mức giá rộng hơn hoặc danh mục "Tất cả" nhé!
        </div>
      )}

      {result && (
        <ResultCard
          dish={result}
          cosmicMessage={cosmicMsg}
          isFavorite={favorites.includes(result.id)}
          onToggleFavorite={onToggleFavorite}
          onSkipToday={(id) => {
            onSkipToday(id);
            resetBoxes();
          }}
          cityId={cityId}
          onRetry={resetBoxes}
          retryLabel="Khui túi khác"
        />
      )}
    </div>
  );
}
