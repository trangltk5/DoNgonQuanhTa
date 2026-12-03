import React, { useState } from 'react';
import { BookOpen, Heart, Plus, Trash2, X } from 'lucide-react';
import { CATEGORIES } from '../data/dishes';

export function AddDishModal({ open, onClose, onAddDish }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('no');
  const [price, setPrice] = useState('45');
  const [emoji, setEmoji] = useState('🍜');
  const [note, setNote] = useState('');

  if (!open) return null;

  const emojis = ['🍜', '🍚', '🧋', '🍗', '🍕', '🥗', '🍰', '🥟', '☕', '🍲'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddDish({
      id: `custom-${Date.now()}`,
      name: name.trim(),
      category,
      price: Math.max(5, Number(price) || 40),
      emoji,
      moods: ['warm', 'chill', 'quick'],
      vibe: 'Món tủ của tui',
      note: note.trim() || 'Quán quen / món yêu thích do chính bạn thêm vào kho Đồ Ngon Quanh Ta!',
      isCustom: true,
    });

    setName('');
    setPrice('45');
    setNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Thêm món tủ của bạn"
        className="w-full max-w-md rounded-3xl border border-orange-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#1d162a]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-orange-100 pb-3 dark:border-white/10">
          <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
            <Plus className="h-5 w-5 text-orange-500" />
            Thêm Món Tủ / Quán Quen
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-700 dark:bg-white/10 dark:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
              Tên món hoặc quán quen *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Bún riêu cô Lan ngõ 12"
              className="w-full rounded-2xl border border-orange-200 bg-orange-50/40 px-4 py-2.5 text-sm outline-none focus:border-orange-500 dark:border-white/15 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                Danh mục
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-2xl border border-orange-200 bg-orange-50/40 px-3 py-2.5 text-sm outline-none focus:border-orange-500 dark:border-white/15 dark:bg-slate-900 dark:text-white"
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.emoji} {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                Giá ước lượng (nghìn đ)
              </label>
              <input
                type="number"
                min="5"
                max="999"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-2xl border border-orange-200 bg-orange-50/40 px-3 py-2.5 text-sm outline-none focus:border-orange-500 dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
              Chọn icon đại diện
            </label>
            <div className="flex flex-wrap gap-1.5">
              {emojis.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setEmoji(em)}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg transition ${
                    emoji === em
                      ? 'bg-orange-500 ring-2 ring-orange-300'
                      : 'bg-orange-50 hover:bg-orange-100 dark:bg-slate-800'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
              Ghi chú (địa chỉ hoặc lý do mê)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="VD: Topping đầy ụ, mở đến 10h tối..."
              className="w-full resize-none rounded-2xl border border-orange-200 bg-orange-50/40 px-4 py-2 text-sm outline-none focus:border-orange-500 dark:border-white/15 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
          >
            Lưu vào Đồ Ngon Quanh Ta
          </button>
        </form>
      </div>
    </div>
  );
}

export function PassportModal({
  open,
  onClose,
  allDishes,
  unlockedIds,
  favorites,
  onToggleFavorite,
  onDeleteCustom,
}) {
  const [tab, setTab] = useState('unlocked');
  if (!open) return null;

  const unlockedDishes = allDishes.filter((d) => unlockedIds.includes(d.id));
  const favoriteDishes = allDishes.filter((d) => favorites.includes(d.id));
  const list = tab === 'unlocked' ? unlockedDishes : favoriteDishes;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sổ Tay Vị Ngon"
        className="flex max-h-[84vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-orange-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#1d162a]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-orange-100 pb-3 dark:border-white/10">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <BookOpen className="h-5 w-5 text-orange-500" />
              Sổ Tay Vị Ngon ({unlockedIds.length} / {allDishes.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Lưu tự động các món bạn đã mở khóa hoặc thả tim trên trình duyệt này.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-700 dark:bg-white/10 dark:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setTab('unlocked')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              tab === 'unlocked'
                ? 'bg-orange-500 text-white'
                : 'bg-orange-50 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Đã khám phá ({unlockedDishes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('favorites')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              tab === 'favorites'
                ? 'bg-rose-500 text-white'
                : 'bg-rose-50 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            ♥ Yêu thích ({favoriteDishes.length})
          </button>
        </div>

        <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto pr-1">
          {list.length === 0 ? (
            <div className="rounded-2xl bg-orange-50/70 p-8 text-center text-sm text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              {tab === 'unlocked'
                ? 'Chưa mở khóa món nào — hãy thử chơi Túi Mù, Hội Đồng hoặc Quẹt Thẻ nhé!'
                : 'Bạn chưa thả tim món nào — bấm vào biểu tượng trái tim để lưu món tủ nhé!'}
            </div>
          ) : (
            list.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3 dark:border-white/10 dark:bg-slate-800/60"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{d.emoji}</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{d.name}</p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      ~{d.price}k · {d.vibe}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(d.id)}
                    className={`rounded-full p-2 ${
                      favorites.includes(d.id)
                        ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300'
                        : 'bg-white text-slate-400 dark:bg-slate-900'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${favorites.includes(d.id) ? 'fill-current' : ''}`}
                    />
                  </button>
                  {d.isCustom && (
                    <button
                      type="button"
                      onClick={() => onDeleteCustom(d.id)}
                      title="Xóa món tự thêm"
                      className="rounded-full bg-white p-2 text-slate-400 hover:text-red-500 dark:bg-slate-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
