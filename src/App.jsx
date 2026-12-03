import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CloudSun,
  Flame,
  Gift,
  Heart,
  MapPin,
  Moon,
  Plus,
  Receipt,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BUDGETS, CATEGORIES, CITIES, INITIAL_DISHES, PHOTOS, getDishImage } from './data/dishes';
import { GameBlindBox } from './components/GameBlindBox';
import { GamePetCouncil } from './components/GamePetCouncil';
import { GameFoodSwipe } from './components/GameFoodSwipe';
import {
  AddDishModal,
  PassportModal,
  SplitBillModal,
  TasteWrappedModal,
} from './components/Modals';
import { ConfettiBurst } from './components/ConfettiBurst';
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

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getTimeHint() {
  const h = new Date().getHours();
  if (h >= 5 && h < 10) return 'Chào buổi sáng! Bắt đầu ngày mới với một bữa sáng thật chất.';
  if (h >= 10 && h < 14) return 'Đến giờ trưa rồi! Chốt ngay một bữa no bụng hoặc ly trà mát.';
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
  const [cityId, setCityId] = useState(() => readStorage('dnqt_city', 'hanoi'));
  const [weatherAware, setWeatherAware] = useState(false);
  const [weatherInfo, setWeatherInfo] = useState({
    temp: 24,
    label: 'Thời tiết dễ chịu',
    vibe: 'any',
  });

  const [category, setCategory] = useState('all');
  const [budget, setBudget] = useState('all');
  const [search, setSearch] = useState('');

  const [customDishes, setCustomDishes] = useState(() => readStorage('dnqt_custom_dishes', []));
  const [favorites, setFavorites] = useState(() => readStorage('dnqt_favorites', []));
  const [unlockedIds, setUnlockedIds] = useState(() => readStorage('dnqt_unlocked', []));
  const [playCount, setPlayCount] = useState(() => readStorage('dnqt_plays', 0));
  const [skippedState, setSkippedState] = useState(() => {
    const saved = readStorage('dnqt_skipped', { date: getTodayKey(), ids: [] });
    return saved.date === getTodayKey() ? saved : { date: getTodayKey(), ids: [] };
  });

  const [confettiActive, setConfettiActive] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [wrappedOpen, setWrappedOpen] = useState(false);
  const [splitBillOpen, setSplitBillOpen] = useState(false);

  const currentCity = CITIES.find((c) => c.id === cityId) || CITIES[0];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('dnqt_city', JSON.stringify(cityId));
  }, [cityId]);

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

  useEffect(() => {
    localStorage.setItem('dnqt_skipped', JSON.stringify(skippedState));
  }, [skippedState]);

  // Close any open modal on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setAddModalOpen(false);
        setPassportOpen(false);
        setWrappedOpen(false);
        setSplitBillOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Fetch real live weather from Open-Meteo (zero API key required)
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${currentCity.lat}&longitude=${currentCity.lon}&current_weather=true`,
      { signal: controller.signal }
    )
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data?.current_weather) return;
        const temp = Math.round(data.current_weather.temperature);
        const code = data.current_weather.weathercode;
        const isRain = code >= 51;
        const vibe = isRain || temp < 24 ? 'cool' : temp >= 28 ? 'hot' : 'any';
        const label = isRain
          ? 'Có mưa nhẹ · Hợp đồ ấm'
          : temp < 24
          ? 'Trời se mát · Hợp món nóng'
          : temp >= 28
          ? 'Trời nắng · Hợp đồ thanh mát'
          : 'Thời tiết đẹp · Ăn gì cũng cuốn';
        setWeatherInfo({ temp, label, vibe });
      })
      .catch(() => {
        if (!cancelled) {
          setWeatherInfo({ temp: 24, label: 'Thời tiết dễ chịu', vibe: 'any' });
        }
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [currentCity]);

  const allDishes = useMemo(() => [...customDishes, ...INITIAL_DISHES], [customDishes]);

  const filteredDishes = useMemo(() => {
    const budgetRule = BUDGETS.find((b) => b.id === budget) || BUDGETS[0];
    const q = search.trim().toLowerCase();

    return allDishes.filter((d) => {
      if (skippedState.ids.includes(d.id)) return false;
      if (category !== 'all' && d.category !== category) return false;
      if (budgetRule.min && d.price < budgetRule.min) return false;
      if (budgetRule.max && d.price > budgetRule.max) return false;
      if (
        weatherAware &&
        weatherInfo &&
        weatherInfo.vibe !== 'any' &&
        d.weather &&
        d.weather !== 'any' &&
        d.weather !== weatherInfo.vibe
      ) {
        return false;
      }
      if (q && !d.name.toLowerCase().includes(q) && !d.vibe.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [allDishes, skippedState.ids, category, budget, weatherAware, weatherInfo, search]);

  const toggleFavorite = (id) => {
    playPop(muted);
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRevealDish = (dish) => {
    setPlayCount((c) => c + 1);
    setUnlockedIds((prev) => (prev.includes(dish.id) ? prev : [...prev, dish.id]));
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 1600);
  };

  const handleSkipToday = (id) => {
    playPop(muted);
    setSkippedState((prev) => ({
      date: getTodayKey(),
      ids: prev.ids.includes(id) ? prev.ids : [...prev.ids, id],
    }));
  };

  const handleResetSkipped = () => {
    setSkippedState({ date: getTodayKey(), ids: [] });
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
      <ConfettiBurst active={confettiActive} />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#f6f4ef]/88 backdrop-blur-md dark:border-white/10 dark:bg-[#101214]/88">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d94e28] to-teal-700 text-xl shadow-md">
              🍜
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Đồ Ngon Quanh Ta
              </h1>
              <p className="font-mono text-[11px] text-teal-800 dark:text-amber-300">
                {playCount} lượt chọn · {unlockedIds.length}/{allDishes.length} vị đã mở
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* City Selector */}
            <div className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 dark:border-white/15 dark:bg-slate-800 dark:text-zinc-200">
              <MapPin className="h-3.5 w-3.5 text-[#d94e28]" />
              <select
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
                aria-label="Chọn khu vực"
                className="bg-transparent outline-none dark:bg-slate-800"
              >
                {CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setSplitBillOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-zinc-800 transition hover:border-teal-600 dark:border-white/15 dark:bg-slate-800 dark:text-zinc-100"
            >
              <Receipt className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
              <span className="hidden md:inline">Chia Bill</span>
            </button>

            <button
              type="button"
              onClick={() => setWrappedOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-zinc-800 transition hover:border-amber-500 dark:border-white/15 dark:bg-slate-800 dark:text-zinc-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span className="hidden md:inline">Gu của tôi</span>
            </button>

            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-zinc-700 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Thêm món tủ</span>
            </button>

            <button
              type="button"
              onClick={() => setPassportOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-zinc-800 transition hover:border-[#d94e28] dark:border-white/15 dark:bg-slate-800 dark:text-zinc-100"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#d94e28]" />
              <span className="hidden sm:inline">Sổ tay</span>
              <span className="rounded-full bg-stone-200 px-1.5 font-mono text-[10px] text-zinc-800 dark:bg-amber-400/20 dark:text-amber-300">
                {unlockedIds.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-zinc-700 hover:border-[#d94e28] dark:border-white/15 dark:bg-slate-800 dark:text-zinc-200"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Đổi giao diện Sáng/Đêm"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-zinc-700 hover:border-[#d94e28] dark:border-white/15 dark:bg-slate-800 dark:text-amber-300"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* WOW Split Asymmetric Bento Hero */}
        <section className="mb-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white/90 px-3 py-1 text-xs font-semibold text-teal-800 shadow-sm dark:border-white/15 dark:bg-slate-800/80 dark:text-teal-300">
                ✨ {getTimeHint()}
              </span>
              {weatherInfo && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50/90 px-3 py-1 font-mono text-xs font-semibold text-amber-900 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-200">
                  <CloudSun className="h-3.5 w-3.5" />
                  {currentCity.label} · {weatherInfo.temp}°C · {weatherInfo.label}
                </span>
              )}
            </div>

            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
              Hết cảnh đứng hình vì{' '}
              <span className="bg-gradient-to-r from-[#d94e28] via-amber-600 to-teal-700 bg-clip-text italic text-transparent dark:from-amber-400 dark:to-teal-400">
                “Hôm nay ăn gì?”
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              Khám phá 36+ món ngon quanh bạn theo thời tiết thực tế, tâm trạng và ngân sách —
              chốt đơn qua 3 trò chơi tương tác và tìm quán ngay trên Maps, GrabFood & ShopeeFood.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playPop(muted);
                  setWeatherAware((w) => !w);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold shadow-sm transition ${
                  weatherAware
                    ? 'bg-teal-700 text-white shadow-teal-700/20'
                    : 'border border-stone-300 bg-white text-zinc-800 hover:border-teal-600 dark:border-white/15 dark:bg-slate-800 dark:text-zinc-100'
                }`}
              >
                <CloudSun className="h-4 w-4" />
                {weatherAware ? 'Đang lọc theo thời tiết ✓' : 'Gợi ý theo thời tiết'}
              </button>

              {skippedState.ids.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetSkipped}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Đang ẩn {skippedState.ids.length} món hôm nay (Khôi phục)
                </button>
              )}
            </div>
          </div>

          {/* Right: Appetizing 3-Photo Bento Collage */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-7 overflow-hidden rounded-3xl border border-stone-200 bg-white p-1.5 shadow-lg dark:border-white/10 dark:bg-slate-800">
                <div className="relative h-56 overflow-hidden rounded-2xl">
                  <img
                    src={PHOTOS.pho}
                    alt="Phở bò tái chín"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-sm">
                    🍜 Phở bò · ~45k
                  </span>
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-3">
                <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white p-1.5 shadow-lg dark:border-white/10 dark:bg-slate-800">
                  <div className="relative h-24 overflow-hidden rounded-2xl">
                    <img
                      src={PHOTOS.matcha}
                      alt="Matcha Latte"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                    <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      🍵 Matcha · 52k
                    </span>
                  </div>
                </div>

                <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white p-1.5 shadow-lg dark:border-white/10 dark:bg-slate-800">
                  <div className="relative h-24 overflow-hidden rounded-2xl">
                    <img
                      src={PHOTOS.bun1}
                      alt="Bún chả"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                    <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      🥢 Bún chả · 45k
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sleek Segmented Game Dock */}
        <section className="mb-6 rounded-3xl border border-stone-200/90 bg-white/80 p-2 shadow-sm dark:border-white/10 dark:bg-[#16191d]/90">
          <div className="grid gap-2 sm:grid-cols-3">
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
                  className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 text-left transition ${
                    active
                      ? 'bg-gradient-to-r from-[#d94e28] to-amber-500 text-white shadow-md dark:from-amber-400 dark:to-teal-500 dark:text-zinc-950'
                      : 'text-zinc-700 hover:bg-stone-100 dark:text-zinc-200 dark:hover:bg-white/5'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? 'bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950'
                        : 'bg-stone-200/70 text-[#d94e28] dark:bg-white/10 dark:text-amber-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">{g.name}</p>
                    <p
                      className={`text-[11px] ${
                        active ? 'text-white/90 dark:text-zinc-900' : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {g.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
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
                      ? 'bg-zinc-900 text-white dark:bg-amber-400 dark:text-zinc-950'
                      : 'bg-stone-100 text-zinc-700 hover:bg-stone-200 dark:bg-slate-800 dark:text-zinc-300'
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
                className="rounded-full border border-stone-300 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-zinc-700 outline-none focus:border-[#d94e28] dark:border-white/15 dark:bg-slate-800 dark:text-zinc-200"
              >
                {BUDGETS.map((b) => (
                  <option key={b.id} value={b.id}>
                    💰 {b.label}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm món nhanh..."
                  className="w-40 rounded-full border border-stone-300 bg-white py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#d94e28] dark:border-white/15 dark:bg-slate-800 dark:text-white sm:w-48"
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
              onSkipToday={handleSkipToday}
              cityId={cityId}
              onRevealDish={handleRevealDish}
            />
          )}
          {activeGame === 'council' && (
            <GamePetCouncil
              dishes={filteredDishes}
              muted={muted}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onSkipToday={handleSkipToday}
              cityId={cityId}
              onRevealDish={handleRevealDish}
            />
          )}
          {activeGame === 'swipe' && (
            <GameFoodSwipe
              dishes={filteredDishes}
              muted={muted}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onSkipToday={handleSkipToday}
              cityId={cityId}
              onRevealDish={handleRevealDish}
            />
          )}
        </section>

        {/* Menu Explorer Grid with 36 Distinct Real Photos */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">
              🍽️ Kho Đồ Ngon Quanh Ta ({filteredDishes.length} món)
            </h3>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Bấm ♥ để lưu món ruột
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => {
              const isFav = favorites.includes(dish.id);
              const isUnlocked = unlockedIds.includes(dish.id);
              return (
                <div
                  key={dish.id}
                  className="cafe-card group flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-stone-200 dark:bg-slate-800">
                    <img
                      src={getDishImage(dish)}
                      alt={dish.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                    <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white backdrop-blur-sm">
                      ~{dish.price}k
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(dish.id)}
                      aria-label="Thả tim món ăn"
                      className={`absolute right-3 top-3 rounded-full p-2 backdrop-blur-sm transition ${
                        isFav
                          ? 'bg-[#d94e28] text-white shadow'
                          : 'bg-black/45 text-white hover:bg-black/65'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>

                    <span className="absolute bottom-2.5 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 dark:bg-slate-900/90 dark:text-amber-300">
                      {dish.vibe}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                        {dish.emoji} {dish.name}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {dish.note}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 pt-2.5 text-[11px] dark:border-white/10">
                      <span className="font-mono text-zinc-400">
                        {isUnlocked ? '✅ Đã mở khóa' : '🔒 Chưa mở'}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <a
                          href={`https://www.google.com/maps/search/${encodeURIComponent(
                            `${dish.name} ${currentCity.label}`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-teal-700 hover:underline dark:text-teal-400"
                        >
                          Maps ↗
                        </a>
                        <a
                          href={`https://shopeefood.vn/${currentCity.slug}/danh-sach-dia-diem-giao-tan-noi?q=${encodeURIComponent(
                            dish.name
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-[#EE4D2D] hover:underline"
                        >
                          ShopeeFood ↗
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-stone-200 py-6 text-center text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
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
      <TasteWrappedModal
        open={wrappedOpen}
        onClose={() => setWrappedOpen(false)}
        allDishes={allDishes}
        unlockedIds={unlockedIds}
        favorites={favorites}
      />
      <SplitBillModal open={splitBillOpen} onClose={() => setSplitBillOpen(false)} />
    </div>
  );
}
