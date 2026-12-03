import React, { useState } from 'react';
import { MessageCircleHeart, Sparkles } from 'lucide-react';
import { playCelebrate, playPop } from '../utils/sound';
import { CatMascot, DogMascot, DuckMascot } from './Mascots';
import { ResultCard } from './ResultCard';

export function GamePetCouncil({
  dishes,
  muted,
  favorites,
  onToggleFavorite,
  onSkipToday,
  cityId,
  onRevealDish,
}) {
  const [stage, setStage] = useState('idle'); // idle | debating | decided
  const [bubbles, setBubbles] = useState({
    cat: 'Hôm nay bụng réo chưa? Gọi hội đồng ngay đi!',
    dog: 'Tớ sẵn sàng chấm điểm độ ngon nè!',
    duck: 'Hay là uống một ly cho tỉnh táo trước nhỉ?',
  });
  const [winner, setWinner] = useState(null);

  const runCouncil = () => {
    if (dishes.length === 0 || stage === 'debating') return;
    playPop(muted);
    setWinner(null);
    setStage('debating');

    const pickA = dishes[Math.floor(Math.random() * dishes.length)];
    const pickB = dishes[Math.floor(Math.random() * dishes.length)];
    const pickC = dishes[Math.floor(Math.random() * dishes.length)];
    const finalPick = [pickA, pickB, pickC][Math.floor(Math.random() * 3)];

    setBubbles({
      cat: `Mèo Béo đề xuất: "${pickA.name}" đi, bao ngon!`,
      dog: 'Đợi đã, để tớ check xem còn món nào đỉnh hơn không...',
      duck: 'Tớ cũng đang lót dép hóng kết quả đây!',
    });

    setTimeout(() => {
      playPop(muted);
      setBubbles({
        cat: `"${pickA.name}" ổn áp lắm rồi mà!`,
        dog: `Cún Bơ bỏ phiếu cho "${pickB.name}" (~${pickB.price}k)!`,
        duck: 'Khoan, Vịt thấy cả hai đều mê, nhưng nghe theo đa số nha!',
      });
    }, 700);

    setTimeout(() => {
      setStage('decided');
      setWinner(finalPick);
      setBubbles({
        cat: `CHỐT ĐƠN! Hôm nay ăn "${finalPick.name}" nha!`,
        dog: `Chuẩn bài! "${finalPick.name}" 10 điểm không có nhưng!`,
        duck: `Vịt đồng ý hai cánh! Triển "${finalPick.name}" thôi!`,
      });
      playCelebrate(muted);
      onRevealDish(finalPick);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Mascots Debate Stage */}
      <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-gradient-to-b from-stone-100/80 via-stone-50 to-white p-6 dark:border-white/10 dark:from-[#1b1e23] dark:via-[#15181c] dark:to-[#121417]">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Mèo Béo */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 min-h-[64px] w-full rounded-2xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/10 dark:bg-slate-800 dark:text-zinc-100">
              {bubbles.cat}
            </div>
            <div className={stage === 'debating' ? 'animate-bounce-gentle' : ''}>
              <CatMascot mood={stage === 'decided' ? 'excited' : 'idle'} className="h-24 w-24" />
            </div>
            <span className="mt-1 rounded-full bg-orange-100 px-3 py-0.5 text-xs font-bold text-[#9a3412] dark:bg-orange-500/20 dark:text-orange-300">
              🐱 Mèo Béo · Team Đậm Đà
            </span>
          </div>

          {/* Cún Bơ */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 min-h-[64px] w-full rounded-2xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/10 dark:bg-slate-800 dark:text-zinc-100">
              {bubbles.dog}
            </div>
            <div
              className={stage === 'debating' ? 'animate-bounce-gentle' : ''}
              style={{ animationDelay: '0.2s' }}
            >
              <DogMascot mood={stage === 'decided' ? 'excited' : 'idle'} className="h-24 w-24" />
            </div>
            <span className="mt-1 rounded-full bg-teal-100 px-3 py-0.5 text-xs font-bold text-teal-800 dark:bg-teal-500/20 dark:text-teal-300">
              🐶 Cún Bơ · Team Chất Lượng
            </span>
          </div>

          {/* Vịt Trà Sữa */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 min-h-[64px] w-full rounded-2xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/10 dark:bg-slate-800 dark:text-zinc-100">
              {bubbles.duck}
            </div>
            <div
              className={stage === 'debating' ? 'animate-bounce-gentle' : ''}
              style={{ animationDelay: '0.4s' }}
            >
              <DuckMascot mood={stage === 'decided' ? 'excited' : 'idle'} className="h-24 w-24" />
            </div>
            <span className="mt-1 rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
              🦆 Vịt Trà Sữa · Team Vui Vẻ
            </span>
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            disabled={dishes.length === 0 || stage === 'debating'}
            onClick={runCouncil}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d94e28] to-teal-700 px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60 dark:from-amber-400 dark:to-teal-500 dark:text-zinc-950"
          >
            <MessageCircleHeart className="h-5 w-5" />
            {stage === 'debating'
              ? 'Hội đồng đang tranh luận...'
              : stage === 'decided'
              ? 'Bầu lại kèo khác!'
              : 'Triệu hồi Hội Đồng Chốt Đơn'}
            <Sparkles className="h-4 w-4" />
          </button>
        </div>
      </div>

      {winner && (
        <ResultCard
          dish={winner}
          cosmicMessage="Cả 3 bé Mèo Béo, Cún Bơ và Vịt Trà Sữa đã bỏ phiếu 3/3 cho món này!"
          isFavorite={favorites.includes(winner.id)}
          onToggleFavorite={onToggleFavorite}
          onSkipToday={(id) => {
            onSkipToday(id);
            setWinner(null);
            setStage('idle');
          }}
          cityId={cityId}
          onRetry={runCouncil}
          retryLabel="Nhờ hội đồng chọn lại"
        />
      )}
    </div>
  );
}
