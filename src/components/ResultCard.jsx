import React, { useState } from 'react';
import {
  Ban,
  Check,
  ExternalLink,
  Heart,
  MapPin,
  RotateCcw,
  Share2,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { CATEGORIES, CITIES, getDishImage } from '../data/dishes';

export function ResultCard({
  dish,
  cosmicMessage,
  isFavorite,
  onToggleFavorite,
  onSkipToday,
  cityId = 'hanoi',
  onRetry,
  retryLabel = 'Chọn lại lần nữa',
}) {
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!dish) return null;

  const categoryObj = CATEGORIES.find((c) => c.id === dish.category) || CATEGORIES[0];
  const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
  const encodedQuery = encodeURIComponent(dish.name);
  const mapsQuery = encodeURIComponent(`${dish.name} ${city.label}`);
  const photoUrl = getDishImage(dish);

  const handleShareInvite = async () => {
    const inviteText = `Ê cả nhà ơi! Hôm nay Đồ Ngon Quanh Ta vừa chốt kèo ăn "${dish.name}" (~${dish.price}k) tại ${city.label} ${dish.emoji}\nAi đi cùng thả tim lẹ nha!`;
    try {
      await navigator.clipboard.writeText(inviteText);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2200);
    } catch {
      // ignore clipboard error
    }
  };

  return (
    <div className="animate-pop-in mt-6 overflow-hidden rounded-3xl border border-stone-200 bg-gradient-to-br from-stone-50 via-white to-amber-50/50 p-5 shadow-xl dark:border-white/10 dark:from-[#1b1e23] dark:via-[#181b1f] dark:to-teal-950/20 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-2xl bg-stone-200 shadow-md dark:bg-slate-800 sm:h-28 sm:w-36">
            {!imgError ? (
              <img
                src={photoUrl}
                alt={dish.name}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-5xl">
                {dish.emoji}
              </div>
            )}
            <span className="absolute left-2 top-2 rounded-full bg-black/65 px-2 py-0.5 font-mono text-[11px] font-bold text-white backdrop-blur-sm">
              ~{dish.price}k
            </span>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-stone-200/80 px-2.5 py-0.5 font-mono text-xs font-semibold text-stone-800 dark:bg-white/10 dark:text-stone-200">
                {categoryObj.emoji} {categoryObj.label}
              </span>
              <span className="rounded-full bg-teal-700/10 px-2.5 py-0.5 text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                {dish.vibe}
              </span>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold text-zinc-900 dark:text-white">
              {dish.emoji} {dish.name}
            </h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">{dish.note}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-start">
          {onSkipToday && (
            <button
              type="button"
              onClick={() => onSkipToday(dish.id)}
              title="Bỏ qua món này trong hôm nay"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-600 transition hover:border-amber-500 hover:text-amber-700 dark:border-white/15 dark:bg-slate-800 dark:text-zinc-300"
            >
              <Ban className="h-3.5 w-3.5" />
              Bỏ qua hôm nay
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleFavorite(dish.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
              isFavorite
                ? 'border-[#d94e28] bg-[#d94e28] text-white shadow-sm'
                : 'border-stone-300 bg-white text-zinc-700 hover:border-[#d94e28] hover:text-[#d94e28] dark:border-white/15 dark:bg-slate-800 dark:text-zinc-200'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            {isFavorite ? 'Đã thích' : 'Thả tim'}
          </button>
        </div>
      </div>

      {cosmicMessage && (
        <div className="mt-4 rounded-2xl border border-amber-300/60 bg-amber-50/70 px-4 py-3 text-sm font-medium text-amber-950 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-200">
          ✨ {cosmicMessage}
        </div>
      )}

      {/* Action Links: Google Maps, GrabFood, ShopeeFood, Invite Friends, Retry */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <a
          href={`https://www.google.com/maps/search/${mapsQuery}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-800"
        >
          <MapPin className="h-3.5 w-3.5" />
          Google Maps
          <ExternalLink className="h-3 w-3" />
        </a>

        <a
          href={`https://food.grab.com/vn/vi/restaurants?search=${encodedQuery}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#00B14F] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          GrabFood
          <ExternalLink className="h-3 w-3" />
        </a>

        <a
          href={`https://shopeefood.vn/${city.slug}/danh-sach-dia-diem-giao-tan-noi?q=${encodedQuery}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#EE4D2D] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          <Utensils className="h-3.5 w-3.5" />
          ShopeeFood
          <ExternalLink className="h-3 w-3" />
        </a>

        <button
          type="button"
          onClick={handleShareInvite}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:border-zinc-500 dark:border-white/15 dark:bg-slate-800 dark:text-zinc-200"
        >
          {copiedInvite ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              Đã chép kèo!
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              Rủ bạn đi ăn
            </>
          )}
        </button>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {retryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
