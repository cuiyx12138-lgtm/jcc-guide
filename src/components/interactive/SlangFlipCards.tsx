import React, { useState } from 'react';
import { RotateCw, MessageCircle } from 'lucide-react';
import {
  SLANG_CARDS,
  SLANG_CATEGORIES,
  type SlangCategory,
} from '../../data/slang';
import { SectionHeader } from '../ui/JournalPrimitives';

const cardAccentMap = {
  gold: {
    pill: 'bg-[#FBF4E4] text-[#9D7428] border-[#C69B4B]/30',
    backBg: 'bg-gradient-to-br from-[#FFFDF8] to-[#FAF0DA] border-[#D4A74F]/60',
    quote: 'bg-[#FFFDF9]/90 text-[#7C591A]',
  },
  coral: {
    pill: 'bg-[#FDF0EE] text-[#B85D52] border-[#DF867B]/30',
    backBg: 'bg-gradient-to-br from-[#FFFDFC] to-[#FCEBE8] border-[#DF867B]/60',
    quote: 'bg-[#FFFDF9]/90 text-[#9E493E]',
  },
  sage: {
    pill: 'bg-[#EEF7F3] text-[#48806D] border-[#6DA994]/30',
    backBg: 'bg-gradient-to-br from-[#FDFEFE] to-[#E8F5EF] border-[#6DA994]/60',
    quote: 'bg-[#FFFDF9]/90 text-[#356655]',
  },
  sky: {
    pill: 'bg-[#EFF4FA] text-[#52749E] border-[#7A9CC6]/30',
    backBg: 'bg-gradient-to-br from-[#FDFEFF] to-[#E9F1FA] border-[#7A9CC6]/60',
    quote: 'bg-[#FFFDF9]/90 text-[#3F6088]',
  },
};

export const SlangFlipCards: React.FC = () => {
  const [category, setCategory] = useState<SlangCategory>('全部');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const visibleCards =
    category === '全部'
      ? SLANG_CARDS
      : SLANG_CARDS.filter((c) => c.category === category);

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allVisibleFlipped =
    visibleCards.length > 0 && visibleCards.every((c) => flippedIds[c.id]);

  const toggleAllVisible = () => {
    const nextState = !allVisibleFlipped;
    setFlippedIds((prev) => {
      const updated = { ...prev };
      visibleCards.forEach((c) => {
        updated[c.id] = nextState;
      });
      return updated;
    });
  };

  return (
    <section
      id="slang-cards"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-6 sm:px-6"
    >
      <SectionHeader
        chapter="Chapter 07 · 听懂开麦暗号"
        title="金铲铲黑话翻翻卡"
        subtitle="队友喊“快 D 两下锁血”“妮蔻捏一下”到底在说啥？点任意卡片翻面，12 个高频术语一秒翻译成人话。"
        badgeColor="gold"
      />

      {/* Filter Bar + Flip All Toggle */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {SLANG_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#C69B4B] bg-[#FBF4E4] text-[#8E651F] shadow-xs'
                    : 'border-[#C69B4B]/22 bg-[#FFFDF9] text-[#6B5D52] hover:border-[#C69B4B]/55'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleAllVisible}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C69B4B]/30 bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold text-[#7C591A] transition-colors hover:bg-[#FBF4E4]"
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span>{allVisibleFlipped ? '全部翻回正面' : '一键全部翻开'}</span>
        </button>
      </div>

      {/* 3D Flip Card Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCards.map((card) => {
          const flipped = Boolean(flippedIds[card.id]);
          const tone = cardAccentMap[card.accent];
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              aria-pressed={flipped}
              className="flip-perspective group h-[206px] w-full cursor-pointer text-left focus:outline-none"
            >
              <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
                {/* Front Face */}
                <div className="flip-face journal-card flex flex-col justify-between rounded-[22px] p-5 transition-colors group-hover:border-[#C69B4B]/55">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tone.pill}`}
                    >
                      {card.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#9B8D80]">
                      <RotateCw className="h-3 w-3 transition-transform group-hover:rotate-45" />
                      点击翻面
                    </span>
                  </div>

                  <div className="my-auto py-2">
                    <h3 className="font-editorial text-2xl font-bold text-[#2B231D]">
                      {card.term}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#7C6753]">
                      {card.shortHook}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#C69B4B]/18 pt-2.5 text-[11px] text-[#9B8D80]">
                    <span>猜猜是什么意思？</span>
                    <span className="font-semibold text-[#9D7428]">
                      翻开看人话 →
                    </span>
                  </div>
                </div>

                {/* Back Face */}
                <div
                  className={`flip-face flip-face-back flex flex-col justify-between rounded-[22px] border p-5 shadow-[0_12px_28px_-14px_rgba(92,70,42,0.16)] ${tone.backBg}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-editorial text-base font-bold text-[#2B231D]">
                        {card.term}
                      </span>
                      <span className="text-[11px] text-[#8D7F72]">
                        再点翻回
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#4E4239]">
                      {card.plainMeaning}
                    </p>
                  </div>

                  <div
                    className={`mt-2 flex items-start gap-1.5 rounded-xl px-2.5 py-2 text-[11px] leading-snug ${tone.quote}`}
                  >
                    <MessageCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-75" />
                    <span>{card.voiceExample}</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
