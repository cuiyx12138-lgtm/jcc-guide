import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  SpatulaSealIcon,
  HeroTokenArt,
  StarBadge,
} from '../icons/GameIcons';

export const HeroCover: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative mx-auto max-w-5xl px-4 pt-10 pb-10 sm:px-6 sm:pt-24 sm:pb-14"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C69B4B]/35 bg-[#FFFDF9]/90 px-3.5 py-1.5 text-xs font-semibold text-[#9D7428] shadow-xs">
            <SpatulaSealIcon className="h-5 w-5" />
            <span>零基础友好 · 3 分钟上手绘本指南</span>
          </div>

          <h1 className="font-editorial text-4xl leading-[1.18] font-bold tracking-tight text-[#2B231D] sm:text-5xl">
            金铲铲之战
            <span className="mt-1 block gold-foil-text">轻享入门手账</span>
          </h1>

          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#5E5046] sm:text-base">
            不用拼手速、不用背连招，把它当成
            <strong className="font-semibold text-[#2B231D]">
              「策略版电子麻将 + 抽盲盒」
            </strong>
            就秒懂。顺着这本手账翻 3 分钟、点几下里面的小实验，第一局就能轻松玩明白。
          </p>

          {/* 4 Reassuring Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { text: '不拼手速操作', tone: 'bg-[#EEF7F3] text-[#48806D] border-[#6DA994]/30' },
              { text: '三合一自动升星', tone: 'bg-[#FBF4E4] text-[#9D7428] border-[#C69B4B]/30' },
              { text: '装备点两下速查', tone: 'bg-[#FDF0EE] text-[#B85D52] border-[#DF867B]/30' },
              { text: '双人模式超解压', tone: 'bg-[#EFF4FA] text-[#52749E] border-[#7A9CC6]/30' },
            ].map((pill) => (
              <span
                key={pill.text}
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${pill.tone}`}
              >
                {pill.text}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('core-loop')}
              className="gold-foil-bg inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#FFFDF9] shadow-[0_10px_24px_-8px_rgba(157,116,40,0.55)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>翻开第 1 页</span>
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('mini-board')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C69B4B]/40 bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-[#7C591A] shadow-xs transition-colors hover:bg-[#FBF4E4]"
            >
              <Sparkles className="h-4 w-4 text-[#C69B4B]" />
              <span>直接玩升星小实验</span>
            </button>
          </div>
        </motion.div>

        {/* Right Boutique Illustrated Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="journal-card relative rounded-[28px] p-5 sm:p-6">
            {/* Decorative Washi Tape */}
            <span
              aria-hidden="true"
              className="washi-tape -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 bg-[#E8D09B]/80"
            />

            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-[#9D7428] uppercase">
                Core Magic · 核心爽点预览
              </span>
              <span className="rounded-full bg-[#EEF7F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#48806D]">
                10 秒看懂
              </span>
            </div>

            {/* Visual 3-into-1 Diagram */}
            <div className="journal-dot-grid rounded-2xl border border-[#C69B4B]/22 p-4">
              <div className="flex items-center justify-center gap-2.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -3, 0] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      delay: i * 0.25,
                      ease: 'easeInOut',
                    }}
                    className="flex flex-col items-center rounded-xl border border-[#DF867B]/35 bg-[#FFFDF9] px-2.5 py-2 shadow-xs"
                  >
                    <HeroTokenArt id="fox" className="h-9 w-9" />
                    <div className="mt-1">
                      <StarBadge stars={1} />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="my-3 flex items-center justify-center gap-2 text-xs font-medium text-[#9D7428]">
                <span className="h-px w-10 bg-[#C69B4B]/35" />
                <span className="rounded-full bg-[#FFFDF9] px-2.5 py-0.5 border border-[#C69B4B]/30">
                  自动三合一 ✨
                </span>
                <span className="h-px w-10 bg-[#C69B4B]/35" />
              </div>

              <motion.div
                animate={{ scale: [1, 1.025, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto flex max-w-[235px] items-center gap-3 rounded-2xl border-2 border-[#D4A74F] bg-gradient-to-br from-[#FFFDF7] to-[#FBF1D9] px-4 py-3 shadow-[0_8px_20px_-8px_rgba(198,155,75,0.45)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FDF0EE] border border-[#DF867B]/35">
                  <HeroTokenArt id="fox" className="h-10 w-10" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-[#2B231D]">
                      星弓小狐
                    </span>
                    <StarBadge stars={2} />
                  </div>
                  <p className="mt-0.5 text-xs text-[#8E651F]">
                    血量与伤害瞬间翻倍！
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Active Synergy Footer Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F6EFE2] px-3.5 py-2.5 text-xs">
              <div className="flex items-center gap-1.5 font-medium text-[#48806D]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>凑同标签点亮羁绊</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-md bg-[#FFFDF9] px-2 py-0.5 font-semibold text-[#48806D] border border-[#6DA994]/30">
                  守护 2/2
                </span>
                <span className="rounded-md bg-[#FFFDF9] px-2 py-0.5 font-semibold text-[#B85D52] border border-[#DF867B]/30">
                  射手 2/2
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
