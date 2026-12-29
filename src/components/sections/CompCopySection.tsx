import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, Star, Layers } from 'lucide-react';
import {
  ARCHETYPE_COMPS,
  IN_GAME_AUTO_APPLY_STEPS,
  SEASON_SPECIFIC_COMPS,
} from '../../data/seasonComps';
import { SectionHeader, JournalCard } from '../ui/JournalPrimitives';

const accentStyles = {
  coral: {
    pill: 'bg-[#FDF0EE] text-[#B85D52] border-[#DF867B]/40',
    activeTab: 'border-[#DF867B] bg-[#FDF0EE] text-[#9E493E]',
    bar: 'bg-[#DF867B]',
  },
  sky: {
    pill: 'bg-[#EFF4FA] text-[#52749E] border-[#7A9CC6]/40',
    activeTab: 'border-[#7A9CC6] bg-[#EFF4FA] text-[#3F6088]',
    bar: 'bg-[#7A9CC6]',
  },
  gold: {
    pill: 'bg-[#FBF4E4] text-[#9D7428] border-[#C69B4B]/40',
    activeTab: 'border-[#C69B4B] bg-[#FBF4E4] text-[#7C591A]',
    bar: 'bg-[#C69B4B]',
  },
};

export const CompCopySection: React.FC = () => {
  const [selectedCompId, setSelectedCompId] = useState<string>(
    ARCHETYPE_COMPS[0].id
  );
  const currentComp =
    ARCHETYPE_COMPS.find((c) => c.id === selectedCompId) ?? ARCHETYPE_COMPS[0];
  const style = accentStyles[currentComp.accent];

  return (
    <section
      id="copy-comps"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-6 sm:px-6"
    >
      <SectionHeader
        chapter="Chapter 05 · 新手抄作业秘籍"
        title="不用背英雄名，两步直接抄作业"
        subtitle="刚入坑最怕不认识棋子。其实游戏自带「自动标牌导航」，再配上下方 3 套永不过时的万能公式，任何赛季都能轻松上分。"
        badgeColor="coral"
      />

      {/* Featured Card: In-Game Auto Apply Cheat Code */}
      <JournalCard
        tape="gold"
        tapePosition="center"
        className="mb-6 bg-gradient-to-br from-[#FFFDF9] via-[#FFFBF2] to-[#FAF2E1]"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FBF4E4] text-[#C69B4B] border border-[#C69B4B]/35">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <span className="text-[11px] font-bold tracking-wider text-[#9D7428] uppercase">
                新手第一神技
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#2B231D]">
                打开游戏内置「一键应用阵容」，商店自动给你发光提示！
              </h3>
            </div>
          </div>
          <span className="rounded-full bg-[#EEF7F3] px-3 py-1 text-xs font-semibold text-[#48806D] border border-[#6DA994]/35">
            强烈推荐首局开启
          </span>
        </div>

        <div className="grid gap-3.5 md:grid-cols-3">
          {IN_GAME_AUTO_APPLY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#C69B4B]/24 bg-[#FFFDF9]/90 p-4"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="font-editorial text-lg font-bold text-[#C69B4B]">
                  {item.step}
                </span>
                <h4 className="text-sm font-bold text-[#2B231D]">
                  {item.title}
                </h4>
              </div>
              <p className="text-xs leading-relaxed text-[#6B5D52]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </JournalCard>

      {/* 3 Evergreen Archetype Recipe Cards */}
      <JournalCard className="p-4 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#C69B4B]" />
            <h3 className="font-editorial text-xl font-bold text-[#2B231D]">
              三大永不过时的万能阵容公式
            </h3>
          </div>
          <span className="text-xs text-[#8D7F72]">
            点下方流派切换查看配装与口诀
          </span>
        </div>

        {/* Comp Selector Tabs */}
        <div className="grid gap-2.5 sm:grid-cols-3">
          {ARCHETYPE_COMPS.map((comp) => {
            const active = comp.id === selectedCompId;
            const cStyle = accentStyles[comp.accent];
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedCompId(comp.id)}
                className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? `${cStyle.activeTab} shadow-xs`
                    : 'border-[#C69B4B]/22 bg-[#FAF5EC] text-[#5E5046] hover:bg-[#FFFDF9]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FFFDF9]/85 px-2.5 py-0.5 text-[11px] font-semibold">
                    {comp.vibeTag}
                  </span>
                  <span
                    className="inline-flex items-center gap-0.5 text-[11px] opacity-80"
                    title={`上手难度 ${comp.difficulty} 星`}
                  >
                    难度
                    {Array.from({ length: comp.difficulty }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 fill-current"
                      />
                    ))}
                  </span>
                </div>
                <div className="mt-2 font-editorial text-base font-bold text-[#2B231D]">
                  {comp.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Comp Recipe Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentComp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="mt-5 rounded-2xl border border-[#C69B4B]/25 bg-[#FAF5EC]/80 p-4 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#C69B4B]/20 pb-4">
              <div>
                <h4 className="font-editorial text-xl font-bold text-[#2B231D]">
                  {currentComp.name}
                </h4>
                <p className="mt-1 text-sm text-[#6B5D52]">
                  {currentComp.subtitle}
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${style.pill}`}
              >
                {currentComp.coreTraitsHint}
              </span>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-12">
              {/* Left: Structure & Gear */}
              <div className="space-y-3 md:col-span-5">
                <div className="rounded-2xl border border-[#C69B4B]/20 bg-[#FFFDF9] p-3.5">
                  <div className="text-xs font-bold text-[#7C6753]">
                    阵容骨架比例
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold">
                    <span className="flex-1 rounded-xl bg-[#EEF7F3] px-3 py-2 text-center text-[#3D725F] border border-[#6DA994]/30">
                      🛡 {currentComp.frontlineRatio}
                    </span>
                    <span className="flex-1 rounded-xl bg-[#FDF0EE] px-3 py-2 text-center text-[#A84F44] border border-[#DF867B]/30">
                      ✨ {currentComp.backlineRatio}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#C69B4B]/20 bg-[#FFFDF9] p-3.5">
                  <div className="text-xs font-bold text-[#7C6753]">
                    万能装备怎么分
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div>
                      <span className="font-semibold text-[#B85D52]">
                        主输出（主 C）：
                      </span>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {currentComp.carryItems.map((it) => (
                          <span
                            key={it}
                            className="rounded-full bg-[#FDF0EE] px-2.5 py-0.5 font-medium text-[#9E493E]"
                          >
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="font-semibold text-[#48806D]">
                        前排主坦：
                      </span>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {currentComp.tankItems.map((it) => (
                          <span
                            key={it}
                            className="rounded-full bg-[#EEF7F3] px-2.5 py-0.5 font-medium text-[#3D725F]"
                          >
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: 3-Step Mantra */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#C69B4B]/20 bg-[#FFFDF9] p-4 md:col-span-7">
                <div>
                  <div className="text-xs font-bold text-[#7C6753]">
                    三句傻瓜运营口诀
                  </div>
                  <ol className="mt-3 space-y-2.5">
                    {currentComp.threeSteps.map((stepText, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4E4239]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C69B4B]" />
                        <span>{stepText}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-4 rounded-xl bg-[#FBF4E4]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#7C591A]">
                  <strong>爽点在哪：</strong>
                  {currentComp.whyFun}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Optional Season-Specific Comps Renderer (auto-shows when seasonComps.ts is populated) */}
        {SEASON_SPECIFIC_COMPS.length > 0 && (
          <div className="mt-5 rounded-2xl border border-[#C69B4B]/30 bg-[#FBF4E4]/50 p-4">
            <div className="mb-3 text-xs font-bold text-[#9D7428]">
              本赛季自定义精选阵容
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {SEASON_SPECIFIC_COMPS.map((sc) => (
                <div
                  key={sc.name}
                  className="rounded-xl border border-[#C69B4B]/25 bg-[#FFFDF9] p-3.5 text-xs"
                >
                  <div className="font-bold text-[#2B231D]">
                    [{sc.seasonLabel}] {sc.name}
                  </div>
                  <div className="mt-1 text-[#6B5D52]">
                    阵容：{sc.units.join(' · ')}
                  </div>
                  <div className="mt-1 text-[#9D7428]">
                    主 C：{sc.carry}（{sc.coreItems.join(' / ')}）
                  </div>
                  <p className="mt-1.5 text-[#6B5D52]">{sc.notes}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </JournalCard>
    </section>
  );
};
