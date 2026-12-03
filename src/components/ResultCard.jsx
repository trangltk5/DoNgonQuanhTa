import React, { useState } from 'react';
import { Check, ExternalLink, Heart, MapPin, RotateCcw, Share2, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../data/dishes';

export function ResultCard({
  dish,
  cosmicMessage,
  isFavorite,
  onToggleFavorite,
  onRetry,
  retryLabel = 'Chọn lại lần nữa',
}) {
  const [copiedInvite, setCopiedInvite] = useState(false);

  if (!dish) return null;

  const categoryObj = CATEGORIES.find((c) => c.id === dish.category) || CATEGORIES[0];
  const encodedQuery = encodeURIComponent(dish.name);

  const handleShareInvite = async () => {
    const inviteText = `Ê cả nhà ơi! Hôm nay vũ trụ + Đồ Ngon Quanh Ta vừa chốt kèo ăn "${dish.name}" (~${dish.price}k) ${dish.emoji}\nAi đi cùng thả tim lẹ nha!`;
    try {
      await navigator.clipboard.writeText(inviteText);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2200);
    } catch {
      // ignore clipboard error
    }
  };

  return (
    <div className="animate-pop-in mt-6 overflow-hidden rounded-3xl border-2 border-orange-300/80 bg-gradient-to-br from-orange-50/90 via-white to-emerald-50/70 p-6 shadow-xl dark:border-orange-400/30 dark:from-slate-900 dark:via-[#1c1628] dark:to-emerald-950/30">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white text-5xl shadow-md ring-2 ring-orange-200 dark:bg-slate-800 dark:ring-orange-400/20">
            {dish.emoji}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-orange-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                {categoryObj.emoji} {categoryObj.label}
              </span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                ~{dish.price}k
              </span>
              <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                {dish.vibe}
              </span>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
              {dish.name}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{dish.note}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite(dish.id)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
            isFavorite
              ? 'border-rose-400 bg-rose-500 text-white shadow-sm'
              : 'border-orange-200 bg-white text-slate-700 hover:border-rose-300 hover:text-rose-600 dark:border-white/15 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          {isFavorite ? 'Đã thích' : 'Thả tim'}
        </button>
      </div>

      {cosmicMessage && (
        <div className="mt-4 rounded-2xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-sm font-medium text-amber-900 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-200">
          ✨ {cosmicMessage}
        </div>
      )}

      {/* Action Links: Maps, GrabFood, Invite Friends, Retry */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <a
          href={`https://www.google.com/maps/search/${encodedQuery}+gần+đây`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <MapPin className="h-3.5 w-3.5" />
          Tìm quán gần đây
          <ExternalLink className="h-3 w-3" />
        </a>

        <a
          href={`https://food.grab.com/vn/vi/restaurants?search=${encodedQuery}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-500/30 dark:bg-slate-800 dark:text-emerald-300"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Tìm trên GrabFood
        </a>

        <button
          type="button"
          onClick={handleShareInvite}
          className="inline-flex items-center gap-1.5 rounded-full border border-orange-300 bg-white px-4 py-2 text-xs font-semibold text-orange-700 transition hover:bg-orange-50 dark:border-orange-400/30 dark:bg-slate-800 dark:text-orange-300"
        >
          {copiedInvite ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              Đã chép tin nhắn rủ bạn!
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              Tạo kèo rủ bạn
            </>
          )}
        </button>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-orange-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {retryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
