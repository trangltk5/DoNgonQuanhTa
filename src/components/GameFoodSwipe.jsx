import React, { useMemo, useState } from 'react';
import { Flame, Heart, RotateCcw, X } from 'lucide-react';
import { playCelebrate, playSwipeLeft, playSwipeRight } from '../utils/sound';
import { ResultCard } from './ResultCard';

function pickDeck(dishes, seed) {
  const copy = [...dishes];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(((Math.sin(seed + i * 13.37) + 1) / 2) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(5, copy.length));
}

export function GameFoodSwipe({ dishes, muted, favorites, onToggleFavorite, onRevealDish }) {
  const [roundSeed, setRoundSeed] = useState(1);
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState([]);
  const [champion, setChampion] = useState(null);

  const deck = useMemo(() => pickDeck(dishes, roundSeed), [dishes, roundSeed]);

  const finishRound = (likedList) => {
    const pool = likedList.length > 0 ? likedList : deck;
    if (pool.length === 0) return;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setChampion(picked);
    playCelebrate(muted);
    onRevealDish(picked);
  };

  const handleChoice = (isLike) => {
    const current = deck[index];
    if (!current) return;

    const nextLiked = isLike ? [...liked, current] : liked;
    if (isLike) {
      playSwipeRight(muted);
      setLiked(nextLiked);
    } else {
      playSwipeLeft(muted);
    }

    if (index + 1 >= deck.length) {
      finishRound(nextLiked);
    } else {
      setIndex((prev) => prev + 1);
    }
  };

  const restartSwipe = () => {
    setRoundSeed((s) => s + 7);
    setIndex(0);
    setLiked([]);
    setChampion(null);
  };

  if (dishes.length === 0) {
    return (
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-center text-sm font-medium text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-200">
        Danh sách lọc hiện đang trống, bạn hãy mở rộng danh mục hoặc mức giá ở trên nhé!
      </div>
    );
  }

  const currentDish = deck[index];

  return (
    <div className="space-y-6">
      {!champion && currentDish ? (
        <div className="mx-auto max-w-md">
          {/* Progress header */}
          <div className="mb-3 flex items-center justify-between font-mono text-xs text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1 font-semibold text-orange-600 dark:text-orange-400">
              <Flame className="h-4 w-4" />
              Thẻ {index + 1} / {deck.length}
            </span>
            <span>Đã thả tim: {liked.length} món</span>
          </div>

          <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-orange-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-500 to-rose-500 transition-all duration-300"
              style={{ width: `${((index + 1) / deck.length) * 100}%` }}
            />
          </div>

          {/* Swipe Card */}
          <div className="cafe-card animate-pop-in rounded-3xl p-6 text-center shadow-xl">
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100 text-6xl shadow-inner dark:from-slate-800 dark:to-slate-900">
              {currentDish.emoji}
            </div>

            <div className="mt-4 flex justify-center gap-2">
              <span className="rounded-full bg-emerald-100 px-3 py-0.5 font-mono text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                ~{currentDish.price}k
              </span>
              <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                {currentDish.vibe}
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
              {currentDish.name}
            </h3>
            <p className="mt-2 min-h-[44px] text-sm text-slate-600 dark:text-slate-300">
              {currentDish.note}
            </p>

            {/* Swipe Buttons */}
            <div className="mt-6 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => handleChoice(false)}
                aria-label="Bỏ qua món này"
                className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-slate-500 shadow-md transition hover:scale-110 hover:border-slate-400 hover:text-slate-800 dark:border-white/15 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-7 w-7" />
              </button>

              <button
                type="button"
                onClick={() => handleChoice(true)}
                aria-label="Thả tim món này"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-lg shadow-rose-500/30 transition hover:scale-110"
              >
                <Heart className="h-7 w-7 fill-current" />
              </button>
            </div>

            <div className="mt-3 flex justify-center gap-12 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span>Bỏ qua</span>
              <span>Hợp gu!</span>
            </div>
          </div>
        </div>
      ) : null}

      {champion && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              {liked.length > 0
                ? `🏆 Quán quân từ ${liked.length} món bạn đã thả tim`
                : '🎲 Bạn bỏ qua hết nên hệ thống chọn giúp bạn món bất ngờ:'}
            </span>
            <button
              type="button"
              onClick={restartSwipe}
              className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:underline dark:text-orange-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Chơi ván mới
            </button>
          </div>
          <ResultCard
            dish={champion}
            cosmicMessage="Kết quả này hoàn toàn dựa trên cú quẹt chuẩn gu của chính bạn!"
            isFavorite={favorites.includes(champion.id)}
            onToggleFavorite={onToggleFavorite}
            onRetry={restartSwipe}
            retryLabel="Quẹt 5 thẻ mới"
          />
        </div>
      )}
    </div>
  );
}
