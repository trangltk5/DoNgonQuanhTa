import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Flame,
  Gift,
  Heart,
  Moon,
  Plus,
  Search,
  Sun,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BUDGETS, CATEGORIES, INITIAL_DISHES } from './data/dishes';
import { GameBlindBox } from './components/GameBlindBox';
import { GamePetCouncil } from './components/GamePetCouncil';
import { GameFoodSwipe } from './components/GameFoodSwipe';
import { AddDishModal, PassportModal } from './components/Modals';
import { playPop } from './utils/sound';

const GAMES = [
  {
    id: 'blindbox',
    name: 'Túi Mù Vị Ngon',
    desc: 'Chọn tâm trạng & khui 1 trong 3 túi mù định mệnh',
    icon: Gift,
  },
  {
    id: 'council',
    name: 'Hội Đồng Chốt Đơn',
    desc: 'Mèo Béo, Cún Bơ & Vịt Trà Sữa tranh luận chọn món',
    icon: Users,
  },
  {
    id: 'swipe',
    name: 'Quẹt Thẻ Đúng Gu',
    desc: 'Thả tim hoặc bỏ qua nhanh 5 món để tìm quán quân',
    icon: Flame,
  },
];

function getTimeHint() {
  const h = new Date().getHours();
  if (h >= 5 && h < 10) return 'Chào buổi sáng! Gợi ý đang ưu tiên các món nhẹ nhàng hoặc tỉnh táo.';
  if (h >= 10 && h < 14) return 'Đến giờ trưa rồi! Chốt ngay một bữa no bụng hoặc ly trà mát nhé.';
  if (h >= 14 && h < 18) return 'Giờ xế chiều! Rất hợp để ăn vặt hoặc gọi một ly Matcha / Trà sữa.';
  if (h >= 18 && h < 22) return 'Buổi tối thư giãn! Hôm nay tự thưởng cho bản thân món gì thật ngon nào.';
  return 'Team cú đêm điểm danh! Chọn nhẹ một món ấm bụng khuya nhé.';
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [muted, setMuted] = useState(false);
  const [activeGame, setActiveGame] = useState('blindbox');
  const [category, setCategory] = useState('all');
  const [budget, setBudget] = useState('all');
  const [search, setSearch] = useState('');

  const [customDishes, setCustomDishes] = useState(() => readStorage('dnqt_custom_dishes', []));
  const [favorites, setFavorites] = useState(() => readStorage('dnqt_favorites', []));
  const [unlockedIds, setUnlockedIds] = useState(() => readStorage('dnqt_unlocked', []));
  const [playCount, setPlayCount] = useState(() => readStorage('dnqt_plays', 0));

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('dnqt_custom_dishes', JSON.stringify(customDishes));
  }, [customDishes]);

  useEffect(() => {
    localStorage.setItem('dnqt_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('dnqt_unlocked', JSON.stringify(unlockedIds));
  }, [unlockedIds]);

  useEffect(() => {
    localStorage.setItem('dnqt_plays', JSON.stringify(playCount));
  }, [playCount]);

  const allDishes = useMemo(() => [...customDishes, ...INITIAL_DISHES], [customDishes]);

  const filteredDishes = useMemo(() => {
    const budgetRule = BUDGETS.find((b) => b.id === budget) || BUDGETS[0];
    const q = search.trim().toLowerCase();

    return allDishes.filter((d) => {
      if (category !== 'all' && d.category !== category) return false;
      if (budgetRule.min && d.price < budgetRule.min) return false;
      if (budgetRule.max && d.price > budgetRule.max) return false;
      if (q && !d.name.toLowerCase().includes(q) && !d.vibe.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [allDishes, category, budget, search]);

  const toggleFavorite = (id) => {
    playPop(muted);
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRevealDish = (dish) => {
    setPlayCount((c) => c + 1);
    setUnlockedIds((prev) => (prev.includes(dish.id) ? prev : [...prev, dish.id]));
  };

  const handleAddDish = (newDish) => {
    setCustomDishes((prev) => [newDish, ...prev]);
    setUnlockedIds((prev) => [newDish.id, ...prev]);
  };

  const handleDeleteCustom = (id) => {
    setCustomDishes((prev) => prev.filter((d) => d.id !== id));
    setFavorites((prev) => prev.filter((f) => f !== id));
    setUnlockedIds((prev) => prev.filter((u) => u !== id));
  };

  return (
    <div className="cafe-pattern relative min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-orange-200/60 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#130f1c]/85">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-xl shadow-md">
              🍜
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Đồ Ngon Quanh Ta
              </h1>
              <p className="font-mono text-[11px] text-orange-600 dark:text-orange-300">
                Đã chọn món {playCount} lần · {unlockedIds.length}/{allDishes.length} vị đã mở
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Thêm món tủ</span>
            </button>

            <button
              type="button"
              onClick={() => setPassportOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-orange-400 dark:border-white/15 dark:bg-slate-800 dark:text-slate-100"
            >
              <BookOpen className="h-3.5 w-3.5 text-orange-500" />
              <span className="hidden sm:inline">Sổ tay</span>
              <span className="rounded-full bg-orange-100 px-1.5 py-0.2 font-mono text-[10px] text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                {unlockedIds.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 hover:border-orange-400 dark:border-white/15 dark:bg-slate-800 dark:text-slate-200"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Đổi giao diện Sáng/Đêm"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 hover:border-orange-400 dark:border-white/15 dark:bg-slate-800 dark:text-amber-300"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Hero Banner */}
        <section className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold text-orange-700 dark:border-orange-400/25 dark:bg-orange-500/10 dark:text-orange-300">
            ✨ {getTimeHint()}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Hết cảnh đứng hình vì câu hỏi{' '}
            <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-emerald-600 bg-clip-text italic text-transparent">
              “Hôm nay ăn gì?”
            </span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Chọn 1 trong 3 trò chơi bên dưới để tìm món ngon đúng gu, rủ hội bạn thân hoặc khám phá
            thêm các quán quen quanh bạn.
          </p>
        </section>

        {/* 3 Game Modes Switcher */}
        <section className="mb-6 grid gap-3 sm:grid-cols-3">
          {GAMES.map((g) => {
            const Icon = g.icon;
            const active = activeGame === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  playPop(muted);
                  setActiveGame(g.id);
                }}
                className={`flex items-start gap-3.5 rounded-3xl border-2 p-4 text-left transition ${
                  active
                    ? 'border-orange-500 bg-white shadow-lg shadow-orange-500/10 dark:border-orange-400 dark:bg-[#1f172e]'
                    : 'border-orange-200/70 bg-white/70 hover:border-orange-300 dark:border-white/10 dark:bg-slate-900/50'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                    active
                      ? 'bg-gradient-to-br from-orange-500 to-rose-500 text-white'
                      : 'bg-orange-100 text-orange-600 dark:bg-white/10 dark:text-orange-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">{g.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{g.desc}</p>
                </div>
              </button>
            );
          })}
        </section>

        {/* Filter Bar */}
        <section className="cafe-card mb-6 rounded-3xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Categories */}
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    playPop(muted);
                    setCategory(c.id);
                  }}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    category === c.id
                      ? 'bg-slate-900 text-white dark:bg-orange-500 dark:text-white'
                      : 'bg-orange-50 text-slate-700 hover:bg-orange-100 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span>{c.emoji}</span>
                  <span>{c.label}</span>
                </button>
              ))}
            </div>

            {/* Budget & Search */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                aria-label="Chọn ngân sách"
                className="rounded-full border border-orange-200 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-700 outline-none focus:border-orange-500 dark:border-white/15 dark:bg-slate-800 dark:text-slate-200"
              >
                {BUDGETS.map((b) => (
                  <option key={b.id} value={b.id}>
                    💰 {b.label}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm món nhanh..."
                  className="w-40 rounded-full border border-orange-200 bg-white py-1.5 pl-8 pr-3 text-xs outline-none focus:border-orange-500 dark:border-white/15 dark:bg-slate-800 dark:text-white sm:w-48"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Active Game Stage */}
        <section className="cafe-card mb-10 rounded-3xl p-5 sm:p-7">
          {activeGame === 'blindbox' && (
            <GameBlindBox
              dishes={filteredDishes}
              muted={muted}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onRevealDish={handleRevealDish}
            />
          )}
          {activeGame === 'council' && (
            <GamePetCouncil
              dishes={filteredDishes}
              muted={muted}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onRevealDish={handleRevealDish}
            />
          )}
          {activeGame === 'swipe' && (
            <GameFoodSwipe
              dishes={filteredDishes}
              muted={muted}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onRevealDish={handleRevealDish}
            />
          )}
        </section>

        {/* Menu Explorer Grid */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              🍽️ Kho Đồ Ngon Quanh Ta ({filteredDishes.length} món)
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Bấm ♥ để lưu món ruột
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => {
              const isFav = favorites.includes(dish.id);
              const isUnlocked = unlockedIds.includes(dish.id);
              return (
                <div
                  key={dish.id}
                  className="cafe-card flex flex-col justify-between rounded-2xl p-4 transition hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl dark:bg-slate-800">
                        {dish.emoji}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {dish.name}
                        </h4>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            ~{dish.price}k
                          </span>
                          <span className="text-[11px] text-slate-400">•</span>
                          <span className="text-[11px] font-medium text-orange-600 dark:text-orange-300">
                            {dish.vibe}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(dish.id)}
                      aria-label="Thả tim món ăn"
                      className={`rounded-full p-1.5 transition ${
                        isFav
                          ? 'bg-rose-100 text-rose-500 dark:bg-rose-500/20'
                          : 'text-slate-400 hover:text-rose-500'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {dish.note}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-orange-100 pt-2.5 text-[11px] dark:border-white/10">
                    <span className="font-mono text-slate-400">
                      {isUnlocked ? '✅ Đã mở trong Sổ tay' : '🔒 Chưa mở khóa'}
                    </span>
                    <a
                      href={`https://www.google.com/maps/search/${encodeURIComponent(dish.name)}+gần+đây`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      Tìm quán ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-orange-200/60 py-6 text-center text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
        © 2026 • <strong>Đồ Ngon Quanh Ta</strong> — Được xây dựng riêng bởi Lê Thùy Trang
      </footer>

      <AddDishModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAddDish={handleAddDish}
      />
      <PassportModal
        open={passportOpen}
        onClose={() => setPassportOpen(false)}
        allDishes={allDishes}
        unlockedIds={unlockedIds}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onDeleteCustom={handleDeleteCustom}
      />
    </div>
  );
}
