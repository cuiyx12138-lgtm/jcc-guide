import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Equal, Sparkles, X, Wand2 } from 'lucide-react';
import {
  BASE_COMPONENTS,
  TOP_BEGINNER_RECIPES,
  findCraftedItem,
  type ComponentId,
  type ItemRoleTag,
} from '../../data/items';
import { ItemComponentIcon } from '../icons/GameIcons';
import { SectionHeader, JournalCard } from '../ui/JournalPrimitives';

const roleBadgeStyle: Record<ItemRoleTag, string> = {
  后排物理输出: 'bg-[#FDF0EE] text-[#B85D52] border-[#DF867B]/40',
  后排法系输出: 'bg-[#EFF4FA] text-[#52749E] border-[#7A9CC6]/40',
  前排肉盾: 'bg-[#EEF7F3] text-[#48806D] border-[#6DA994]/40',
  战士续航: 'bg-[#FBF4E4] text-[#9D7428] border-[#C69B4B]/40',
  通用功能: 'bg-[#F3EBDD] text-[#5E5046] border-[#C69B4B]/30',
};

export const ItemCraftStudio: React.FC = () => {
  const [selected, setSelected] = useState<ComponentId[]>(['bow', 'rod']);

  const crafted = useMemo(() => {
    if (selected.length === 2) {
      return findCraftedItem(selected[0], selected[1]) ?? null;
    }
    return null;
  }, [selected]);

  const handlePickComponent = (id: ComponentId) => {
    setSelected((prev) => {
      if (prev.length >= 2) {
        return [id];
      }
      return [...prev, id];
    });
  };

  const handleRemoveSlot = (index: number) => {
    setSelected((prev) => prev.filter((_, idx) => idx !== index));
  };

  const getComponentMeta = (id: ComponentId) =>
    BASE_COMPONENTS.find((c) => c.id === id)!;

  return (
    <section
      id="item-craft"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-6 sm:px-6"
    >
      <SectionHeader
        chapter="Chapter 03 · 装备不用背"
        title="装备合成小工坊"
        subtitle="野怪掉的小散件，任意两件拖到同一个英雄身上就会自动合成强力大件。随便点两件试试，马上用大白话告诉你它适合谁！"
        badgeColor="gold"
      />

      <JournalCard tape="coral" tapePosition="right" className="p-4 sm:p-7">
        {/* Quick Top 5 Beginner Shortcuts */}
        <div className="mb-5 border-b border-[#C69B4B]/20 pb-4">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#8E651F]">
            <Wand2 className="h-3.5 w-3.5 text-[#C69B4B]" />
            <span>新手闭眼合 Top 5 万能装（点一下直接看配方）：</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {TOP_BEGINNER_RECIPES.map((recipe) => {
              const isCurrent =
                selected.length === 2 &&
                ((selected[0] === recipe.pair[0] &&
                  selected[1] === recipe.pair[1]) ||
                  (selected[0] === recipe.pair[1] &&
                    selected[1] === recipe.pair[0]));
              return (
                <button
                  key={recipe.label}
                  type="button"
                  onClick={() => setSelected([...recipe.pair])}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    isCurrent
                      ? 'border-[#C69B4B] bg-[#FBF4E4] text-[#7C591A] shadow-xs'
                      : 'border-[#C69B4B]/25 bg-[#FAF5EC] text-[#6B5D52] hover:border-[#C69B4B]/55 hover:bg-[#FFFDF9]'
                  }`}
                >
                  {recipe.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: 8 Base Components Grid */}
          <div className="lg:col-span-6">
            <div className="mb-2.5 flex items-center justify-between text-xs text-[#7C6753]">
              <span className="font-semibold">
                ① 任选 2 件基础散件（可连点同一件）
              </span>
              {selected.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  className="cursor-pointer font-medium text-[#9D7428] underline-offset-2 hover:underline"
                >
                  清空重选
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
              {BASE_COMPONENTS.map((comp) => {
                const pickCount = selected.filter((s) => s === comp.id).length;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => handlePickComponent(comp.id)}
                    className={`group relative flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition-all active:scale-[0.98] ${
                      pickCount > 0
                        ? 'border-[#C69B4B] bg-[#FBF4E4]/85 shadow-[0_6px_16px_-8px_rgba(198,155,75,0.45)]'
                        : 'border-[#C69B4B]/22 bg-[#FFFDF9] hover:border-[#C69B4B]/55 hover:bg-[#FAF5EC]'
                    }`}
                  >
                    {pickCount > 0 && (
                      <span className="absolute -top-2 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C69B4B] px-1.5 text-[10px] font-bold text-white shadow-xs">
                        ×{pickCount}
                      </span>
                    )}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF5EC] border border-[#C69B4B]/25">
                      <ItemComponentIcon id={comp.id} className="h-7 w-7" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#2B231D]">
                        {comp.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#8D7F72]">
                        {comp.shortStat}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Synthesis Workbench */}
          <div className="flex flex-col lg:col-span-6">
            <div className="mb-2.5 text-xs font-semibold text-[#7C6753]">
              ② 合成结果台（共内置全部 36 种配方）
            </div>

            <div className="journal-dot-grid flex flex-1 flex-col justify-between rounded-2xl border border-[#C69B4B]/28 p-4 sm:p-5">
              {/* Formula Slots */}
              <div className="flex items-center justify-center gap-2.5 sm:gap-3">
                {[0, 1].map((slotIdx) => {
                  const id = selected[slotIdx];
                  const meta = id ? getComponentMeta(id) : null;
                  return (
                    <React.Fragment key={slotIdx}>
                      {slotIdx === 1 && (
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFFDF9] text-[#9D7428] border border-[#C69B4B]/25">
                          <Plus className="h-3.5 w-3.5" />
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={!meta}
                        onClick={() => meta && handleRemoveSlot(slotIdx)}
                        className={`relative flex h-20 flex-1 max-w-[138px] flex-col items-center justify-center rounded-2xl border-2 px-2 transition-all ${
                          meta
                            ? 'cursor-pointer border-[#C69B4B]/60 bg-[#FFFDF9] shadow-xs hover:border-[#DF867B]'
                            : 'cursor-default border-dashed border-[#C69B4B]/35 bg-[#FFFDF9]/50 text-[#9B8D80]'
                        }`}
                      >
                        {meta ? (
                          <>
                            <span className="absolute top-1.5 right-1.5 text-[#9B8D80]">
                              <X className="h-3 w-3" />
                            </span>
                            <ItemComponentIcon id={meta.id} className="h-8 w-8" />
                            <span className="mt-1 text-[11px] font-bold text-[#2B231D]">
                              {meta.name}
                            </span>
                          </>
                        ) : (
                          <span className="text-[11px] font-medium">
                            {slotIdx === 0 ? '点选第 1 件' : '再点第 2 件'}
                          </span>
                        )}
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Crafted Output Card */}
              <div className="my-3 flex justify-center">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF4E4] text-[#9D7428] border border-[#C69B4B]/30">
                  <Equal className="h-3.5 w-3.5" />
                </span>
              </div>

              <AnimatePresence mode="wait">
                {crafted ? (
                  <motion.div
                    key={crafted.id}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl border-2 border-[#D4A74F]/75 bg-[#FFFDF9] p-4 shadow-[0_10px_26px_-12px_rgba(157,116,40,0.35)]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-lg font-bold text-[#2B231D]">
                            {crafted.name}
                          </h3>
                          <span className="rounded-full bg-[#FBF4E4] px-2.5 py-0.5 text-xs font-semibold text-[#9D7428] border border-[#C69B4B]/30">
                            俗称：{crafted.nickname}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          roleBadgeStyle[crafted.roleTag]
                        }`}
                      >
                        给谁带：{crafted.roleTag}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#4E4239]">
                      {crafted.plainDesc}
                    </p>

                    <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#FAF5EC] px-3 py-2 text-xs text-[#7C6753]">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C69B4B]" />
                      <span>{crafted.beginnerTip}</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[146px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#C69B4B]/30 bg-[#FFFDF9]/75 p-4 text-center text-sm text-[#8D7F72]"
                  >
                    <p className="font-medium text-[#6B5D52]">
                      {selected.length === 1
                        ? `已选「${getComponentMeta(selected[0]).name}」，再点任意 1 件散件即可合成！`
                        : '点左侧任意 2 件小散件，马上查看大件效果'}
                    </p>
                    <p className="mt-1 text-xs text-[#9B8D80]">
                      小窍门：相同散件连点两次也能合出神器（如腰带+腰带=狂徒）
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </JournalCard>
    </section>
  );
};
