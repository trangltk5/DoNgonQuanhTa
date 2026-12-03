import React, { useMemo, useState } from 'react';
import { Flame, Heart, RotateCcw, X } from 'lucide-react';
import { getDishImage } from '../data/dishes';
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

export function GameFoodSwipe({
  dishes,
  muted,
  favorites,
  onToggleFavorite,
  onSkipToday,
  cityId,
  onRevealDish,
}) {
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
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-center text-sm font-medium text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-200">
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
          <div className="mb-3 flex items-center justify-between font-mono text-xs text-zinc-600 dark:text-zinc-300">
            <span className="inline-flex items-center gap-1 font-semibold text-[#d94e28] dark:text-amber-400">
              <Flame className="h-4 w-4" />
              Thẻ {index + 1} / {deck.length}
            </span>
            <span>Đã thả tim: {liked.length} món</span>
          </div>

          <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#d94e28] to-teal-600 transition-all duration-300"
              style={{ width: `${((index + 1) / deck.length) * 100}%` }}
            />
          </div>

          {/* Swipe Card with Real Dish Photo */}
          <div className="cafe-card animate-pop-in overflow-hidden rounded-3xl text-center shadow-xl">
            <div className="relative h-48 w-full bg-stone-200 dark:bg-slate-800">
              <img
                src={getDishImage(currentDish)}
                alt={currentDish.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                <span className="rounded-full bg-black/55 px-3 py-1 font-mono text-xs font-bold backdrop-blur-sm">
                  ~{currentDish.price}k
                </span>
                <span className="rounded-full bg-teal-600/90 px-3 py-1 text-xs font-semibold">
                  {currentDish.vibe}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-white">
                {currentDish.emoji} {currentDish.name}
              </h3>
              <p className="mt-2 min-h-[44px] text-sm text-zinc-600 dark:text-zinc-300">
                {currentDish.note}
              </p>

              {/* Swipe Buttons */}
              <div className="mt-5 flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={() => handleChoice(false)}
                  aria-label="Bỏ qua món này"
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-stone-200 bg-white text-zinc-500 shadow-md transition hover:scale-110 hover:border-zinc-500 hover:text-zinc-900 dark:border-white/15 dark:bg-slate-800 dark:text-zinc-300"
                >
                  <X className="h-7 w-7" />
                </button>

                <button
                  type="button"
                  onClick={() => handleChoice(true)}
                  aria-label="Thả tim món này"
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#d94e28] to-amber-500 text-white shadow-lg transition hover:scale-110"
                >
                  <Heart className="h-7 w-7 fill-current" />
                </button>
              </div>

              <div className="mt-3 flex justify-center gap-12 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <span>Bỏ qua</span>
                <span>Hợp gu!</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {champion && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-amber-400">
              {liked.length > 0
                ? `🏆 Quán quân từ ${liked.length} món bạn đã thả tim`
                : '🎲 Bạn bỏ qua hết nên hệ thống chọn giúp bạn món bất ngờ:'}
            </span>
            <button
              type="button"
              onClick={restartSwipe}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#d94e28] hover:underline dark:text-amber-300"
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
            onSkipToday={(id) => {
              onSkipToday(id);
              restartSwipe();
            }}
            cityId={cityId}
            onRetry={restartSwipe}
            retryLabel="Quẹt 5 thẻ mới"
          />
        </div>
      )}
    </div>
  );
}
