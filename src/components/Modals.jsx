import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Heart,
  Minus,
  Plus,
  Receipt,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES, getDishImage } from '../data/dishes';

export function AddDishModal({ open, onClose, onAddDish }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('no');
  const [price, setPrice] = useState('45');
  const [emoji, setEmoji] = useState('🍜');
  const [imageUrl, setImageUrl] = useState('');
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
      image: imageUrl.trim() || undefined,
      moods: ['warm', 'chill', 'quick'],
      weather: 'any',
      vibe: 'Món tủ của tui',
      note: note.trim() || 'Quán quen / món yêu thích do chính bạn thêm vào kho Đồ Ngon Quanh Ta!',
      isCustom: true,
    });

    setName('');
    setPrice('45');
    setImageUrl('');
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
        className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#181b1f]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 dark:border-white/10">
          <h3 className="flex items-center gap-2 text-lg font-extrabold text-zinc-900 dark:text-white">
            <Plus className="h-5 w-5 text-[#d94e28]" />
            Thêm Món Tủ / Quán Quen
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-zinc-700 dark:bg-white/10 dark:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
              Tên món hoặc quán quen *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Bún riêu cô Lan ngõ 12"
              className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-[#d94e28] dark:border-white/15 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
                Danh mục
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm outline-none focus:border-[#d94e28] dark:border-white/15 dark:bg-slate-900 dark:text-white"
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.emoji} {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
                Giá ước lượng (nghìn đ)
              </label>
              <input
                type="number"
                min="5"
                max="999"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm outline-none focus:border-[#d94e28] dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
              Link ảnh món (tùy chọn — để trống sẽ dùng ảnh mặc định)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-2 text-xs outline-none focus:border-[#d94e28] dark:border-white/15 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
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
                      ? 'bg-[#d94e28] ring-2 ring-amber-300'
                      : 'bg-stone-100 hover:bg-stone-200 dark:bg-slate-800'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
              Ghi chú (địa chỉ hoặc lý do mê)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="VD: Topping đầy ụ, mở đến 10h tối..."
              className="w-full resize-none rounded-2xl border border-stone-300 bg-stone-50 px-4 py-2 text-sm outline-none focus:border-[#d94e28] dark:border-white/15 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-[#d94e28] to-teal-700 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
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
        className="flex max-h-[84vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#181b1f]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 dark:border-white/10">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-zinc-900 dark:text-white">
              <BookOpen className="h-5 w-5 text-[#d94e28]" />
              Sổ Tay Vị Ngon ({unlockedIds.length} / {allDishes.length})
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Lưu tự động các món bạn đã mở khóa hoặc thả tim trên trình duyệt này.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-zinc-700 dark:bg-white/10 dark:text-white"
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
                ? 'bg-zinc-900 text-white dark:bg-amber-400 dark:text-zinc-950'
                : 'bg-stone-100 text-zinc-700 dark:bg-slate-800 dark:text-zinc-300'
            }`}
          >
            Đã khám phá ({unlockedDishes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('favorites')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              tab === 'favorites'
                ? 'bg-[#d94e28] text-white'
                : 'bg-stone-100 text-zinc-700 dark:bg-slate-800 dark:text-zinc-300'
            }`}
          >
            ♥ Yêu thích ({favoriteDishes.length})
          </button>
        </div>

        <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto pr-1">
          {list.length === 0 ? (
            <div className="rounded-2xl bg-stone-100 p-8 text-center text-sm text-zinc-500 dark:bg-slate-800/60 dark:text-zinc-400">
              {tab === 'unlocked'
                ? 'Chưa mở khóa món nào — hãy thử chơi Túi Mù, Hội Đồng hoặc Quẹt Thẻ nhé!'
                : 'Bạn chưa thả tim món nào — bấm vào biểu tượng trái tim để lưu món tủ nhé!'}
            </div>
          ) : (
            list.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-stone-50/70 px-4 py-2.5 dark:border-white/10 dark:bg-slate-800/60"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={getDishImage(d)}
                    alt={d.name}
                    className="h-12 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-zinc-900 dark:text-white">
                      {d.emoji} {d.name}
                    </p>
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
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
                        ? 'bg-orange-100 text-[#d94e28] dark:bg-orange-500/20 dark:text-orange-300'
                        : 'bg-white text-zinc-400 dark:bg-slate-900'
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
                      className="rounded-full bg-white p-2 text-zinc-400 hover:text-red-500 dark:bg-slate-900"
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

export function TasteWrappedModal({ open, onClose, allDishes, unlockedIds, favorites }) {
  const [copied, setCopied] = useState(false);
  if (!open) return null;

  const sampleDishes = allDishes.filter(
    (d) => favorites.includes(d.id) || unlockedIds.includes(d.id)
  );
  const avgPrice =
    sampleDishes.length > 0
      ? Math.round(sampleDishes.reduce((sum, d) => sum + d.price, 0) / sampleDishes.length)
      : 45;

  const catCounts = {};
  sampleDishes.forEach((d) => {
    catCounts[d.category] = (catCounts[d.category] || 0) + 1;
  });
  const topCatId = Object.keys(catCounts).sort((a, b) => catCounts[b] - catCounts[a])[0] || 'no';
  const topCat = CATEGORIES.find((c) => c.id === topCatId) || CATEGORIES[2];

  const personaMap = {
    sang: 'Chiến Thần Bữa Sáng 🌅',
    no: 'Tín Đồ No Bụng Đậm Đà 🍚',
    vat: 'Thánh Ăn Vặt Đường Phố 🍢',
    uong: 'Hệ Trà Sữa & Caffeine 🧋',
    dem: 'Cú Đêm Săn Đồ Nóng 🌙',
  };
  const persona =
    sampleDishes.length === 0
      ? 'Nhà Thám Hiểm Mới Toanh ✨'
      : personaMap[topCatId] || 'Người Sành Ăn Đa Hệ ✨';

  const progressPct = Math.round((unlockedIds.length / Math.max(1, allDishes.length)) * 100);

  const handleCopyStory = async () => {
    const text = `🍽️ GU ẨM THỰC CỦA TUI (Đồ Ngon Quanh Ta):\n• Danh hiệu: ${persona}\n• Gu chính: ${topCat.emoji} ${topCat.label}\n• Mức chi TB: ~${avgPrice}k/bữa\n• Đã khám phá: ${unlockedIds.length}/${allDishes.length} món (${progressPct}%)\n• Món thả tim: ${favorites.length} món`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Gu Ẩm Thực Của Bạn"
        className="w-full max-w-md overflow-hidden rounded-3xl border border-stone-200 bg-gradient-to-br from-zinc-900 via-[#1f1916] to-teal-950 p-6 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            TASTE WRAPPED 2026
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 className="mt-5 font-display text-2xl font-bold text-amber-300">{persona}</h3>
        <p className="mt-1 text-xs text-stone-300">
          Tổng hợp tự động từ các món bạn đã mở khóa & thả tim trên Đồ Ngon Quanh Ta.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
            <p className="font-mono text-[10px] uppercase text-stone-400">Gu chủ đạo</p>
            <p className="mt-1 text-sm font-bold">
              {topCat.emoji} {topCat.label}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
            <p className="font-mono text-[10px] uppercase text-stone-400">Chi tiêu TB</p>
            <p className="mt-1 font-mono text-base font-bold text-emerald-300">~{avgPrice}k / bữa</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
            <p className="font-mono text-[10px] uppercase text-stone-400">Đã khám phá</p>
            <p className="mt-1 font-mono text-base font-bold text-amber-300">
              {unlockedIds.length} / {allDishes.length} ({progressPct}%)
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
            <p className="font-mono text-[10px] uppercase text-stone-400">Món chân ái</p>
            <p className="mt-1 font-mono text-base font-bold text-rose-300">
              ♥ {favorites.length} món
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyStory}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d94e28] to-amber-500 py-3 text-sm font-bold text-white shadow-lg transition hover:opacity-95"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Đã chép thẻ Gu Ẩm Thực!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Chép khoe Story / Bạn bè
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function SplitBillModal({ open, onClose }) {
  const [totalK, setTotalK] = useState('250');
  const [extraK, setExtraK] = useState('15');
  const [discountK, setDiscountK] = useState('30');
  const [people, setPeople] = useState(4);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const netK = Math.max(0, (Number(totalK) || 0) + (Number(extraK) || 0) - (Number(discountK) || 0));
  const perPersonK = Math.ceil((netK / Math.max(1, people)) * 10) / 10;

  const handleCopyBill = async () => {
    const text = `🧾 CHIA BILL ĐI ĂN NHÓM:\n• Tổng món: ${totalK || 0}k | Ship/Tip: +${
      extraK || 0
    }k | Giảm giá: -${discountK || 0}k\n• Tổng thanh toán: ${netK}k chia ${people} người\n👉 Mỗi người: ${perPersonK}k (${Math.round(
      perPersonK * 1000
    ).toLocaleString('vi-VN')}đ)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chia Bill Nhóm"
        className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#181b1f]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 dark:border-white/10">
          <h3 className="flex items-center gap-2 text-lg font-extrabold text-zinc-900 dark:text-white">
            <Receipt className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Chia Bill Ăn Nhóm Nhanh
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-zinc-700 dark:bg-white/10 dark:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
              Tổng tiền đồ ăn (nghìn đồng)
            </label>
            <input
              type="number"
              min="0"
              value={totalK}
              onChange={(e) => setTotalK(e.target.value)}
              className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-2.5 font-mono text-sm font-bold outline-none focus:border-teal-600 dark:border-white/15 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
                Phí ship / phụ thu (+k)
              </label>
              <input
                type="number"
                min="0"
                value={extraK}
                onChange={(e) => setExtraK(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-3 py-2 font-mono text-sm outline-none focus:border-teal-600 dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
                Voucher giảm giá (-k)
              </label>
              <input
                type="number"
                min="0"
                value={discountK}
                onChange={(e) => setDiscountK(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-3 py-2 font-mono text-sm outline-none focus:border-teal-600 dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-zinc-700 dark:text-zinc-200">
              Số người chia
            </label>
            <div className="flex items-center justify-between rounded-2xl border border-stone-300 bg-stone-50 px-4 py-2 dark:border-white/15 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setPeople((p) => Math.max(1, p - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-800 shadow-sm dark:bg-slate-800 dark:text-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-mono text-lg font-extrabold text-zinc-900 dark:text-white">
                {people} người
              </span>
              <button
                type="button"
                onClick={() => setPeople((p) => Math.min(30, p + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-800 shadow-sm dark:bg-slate-800 dark:text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-700 p-4 text-center text-white">
            <p className="font-mono text-[11px] uppercase tracking-wider text-teal-100">
              Tổng {netK}k · Mỗi người đóng
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold">
              {Math.round(perPersonK * 1000).toLocaleString('vi-VN')}đ
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyBill}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 py-3 text-sm font-bold text-white transition hover:bg-zinc-700 dark:bg-amber-400 dark:text-zinc-950"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                Đã chép bill gửi nhóm!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Chép tin nhắn chia bill gửi Zalo
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
