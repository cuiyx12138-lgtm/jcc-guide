import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RefreshCw,
  RotateCcw,
  Coins,
  Sparkles,
  CheckCircle2,
  PlusCircle,
} from 'lucide-react';
import {
  MINI_TRAITS,
  MINI_UNITS,
  type MiniUnitTemplate,
  type TraitId,
} from '../../data/miniBoard';
import { HeroTokenArt, StarBadge } from '../icons/GameIcons';
import { SectionHeader, JournalCard } from '../ui/JournalPrimitives';

interface BoardUnit {
  uid: string;
  templateId: MiniUnitTemplate['id'];
  stars: 1 | 2 | 3;
  justMerged?: boolean;
}

interface ShopSlot {
  slotId: string;
  templateId: MiniUnitTemplate['id'];
  sold: boolean;
}

const MAX_SLOTS = 6;

const getUnitTemplate = (id: MiniUnitTemplate['id']): MiniUnitTemplate =>
  MINI_UNITS.find((u) => u.id === id)!;

const createGuidedInitialShop = (): ShopSlot[] => [
  { slotId: 'init-0', templateId: 'fox', sold: false },
  { slotId: 'init-1', templateId: 'fox', sold: false },
  { slotId: 'init-2', templateId: 'fox', sold: false },
  { slotId: 'init-3', templateId: 'cat', sold: false },
  { slotId: 'init-4', templateId: 'bear', sold: false },
];

const generateSmartShop = (units: BoardUnit[], seed: number): ShopSlot[] => {
  const ids = MINI_UNITS.map((u) => u.id);
  const ownedIds = units
    .filter((u) => u.stars === 1)
    .map((u) => u.templateId);

  return Array.from({ length: 5 }).map((_, i) => {
    let chosen: MiniUnitTemplate['id'];
    if (i < 2 && ownedIds.length > 0) {
      chosen = ownedIds[(seed + i) % ownedIds.length];
    } else {
      chosen = ids[(seed * 3 + i * 2) % ids.length];
    }
    return {
      slotId: `s-${seed}-${i}`,
      templateId: chosen,
      sold: false,
    };
  });
};

export const MiniBoardPlayground: React.FC = () => {
  const [gold, setGold] = useState<number>(18);
  const [board, setBoard] = useState<BoardUnit[]>([]);
  const [shop, setShop] = useState<ShopSlot[]>(() => createGuidedInitialShop());
  const [rollCount, setRollCount] = useState<number>(1);
  const [hasMergedTwoStar, setHasMergedTwoStar] = useState<boolean>(false);
  const [toast, setToast] = useState<string>(
    '提示：连点 3 张「星弓小狐」试试看，会立刻自动三合一升星哦！'
  );

  // Compute unique unit traits active on board
  const traitCounts = useMemo(() => {
    const uniqueTemplates = new Set(board.map((u) => u.templateId));
    const counts: Record<TraitId, number> = {
      guardian: 0,
      marksman: 0,
      arcanist: 0,
    };
    uniqueTemplates.forEach((tid) => {
      const tpl = getUnitTemplate(tid);
      tpl.traits.forEach((tr) => {
        counts[tr] += 1;
      });
    });
    return counts;
  }, [board]);

  const hasActiveTrait = useMemo(
    () => MINI_TRAITS.some((t) => traitCounts[t.id] >= t.threshold),
    [traitCounts]
  );

  const bothCompleted = hasMergedTwoStar && hasActiveTrait;

  const handleBuy = (slotIndex: number) => {
    const slot = shop[slotIndex];
    if (!slot || slot.sold) return;
    const tpl = getUnitTemplate(slot.templateId);

    if (gold < tpl.cost) {
      setToast('金币不够啦，点右上角「领 10 金币」继续随便玩～');
      return;
    }

    // Check if buying triggers a 3-of-a-kind merge even when board is full
    const sameOneStar = board.filter(
      (u) => u.templateId === tpl.id && u.stars === 1
    );
    const willMergeToTwo = sameOneStar.length >= 2;

    if (!willMergeToTwo && board.length >= MAX_SLOTS) {
      setToast('棋盘满 6 个啦！点击棋盘上的任意小人可卖出腾出空位。');
      return;
    }

    setGold((g) => g - tpl.cost);
    setShop((prev) =>
      prev.map((s, idx) => (idx === slotIndex ? { ...s, sold: true } : s))
    );

    setBoard((prev) => {
      const cleaned = prev.map((u) => ({ ...u, justMerged: false }));
      const nextList: BoardUnit[] = [
        ...cleaned,
        {
          uid: `${tpl.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          templateId: tpl.id,
          stars: 1,
        },
      ];

      // Cascade merge 1★ -> 2★ -> 3★
      let mergedStar: 2 | 3 | null = null;
      let current = nextList;

      ([1, 2] as const).forEach((starLevel) => {
        const matches = current.filter(
          (u) => u.templateId === tpl.id && u.stars === starLevel
        );
        if (matches.length >= 3) {
          const removeIds = new Set(matches.slice(0, 3).map((m) => m.uid));
          current = current.filter((u) => !removeIds.has(u.uid));
          const nextStar = (starLevel + 1) as 2 | 3;
          current.push({
            uid: `${tpl.id}-star${nextStar}-${Date.now()}`,
            templateId: tpl.id,
            stars: nextStar,
            justMerged: true,
          });
          mergedStar = nextStar;
        }
      });

      if (mergedStar === 2) {
        setHasMergedTwoStar(true);
        setToast(
          `✨ 叮咚！三张「${tpl.name}」自动合成 2★ 耀金卡！再买张同羁绊伙伴就能点亮特效啦`
        );
      } else if (mergedStar === 3) {
        setHasMergedTwoStar(true);
        setToast(`👑 欧皇降临！「${tpl.name}」晋升 3★ 大哥，直接碾压全场！`);
      } else {
        const countNow = current.filter(
          (u) => u.templateId === tpl.id && u.stars === 1
        ).length;
        if (countNow === 2) {
          setToast(
            `买下「${tpl.name}」！场上已经有 2 张了，再买 1 张就能三合一升星！`
          );
        } else {
          setToast(`「${tpl.name}」已上场！看看左侧的羁绊计数有没有变化～`);
        }
      }

      return current;
    });
  };

  const handleSell = (uid: string) => {
    const target = board.find((u) => u.uid === uid);
    if (!target) return;
    const tpl = getUnitTemplate(target.templateId);
    const refund = target.stars === 1 ? tpl.cost : target.stars === 2 ? tpl.cost * 3 : tpl.cost * 6;
    setBoard((prev) => prev.filter((u) => u.uid !== uid));
    setGold((g) => g + refund);
    setToast(`卖出「${tpl.name}」，返还 +${refund} 金币！`);
  };

  const handleRefreshShop = () => {
    if (gold < 2) {
      setToast('刷新需要 2 金币，点「领 10 金币」马上继续抽！');
      return;
    }
    const nextRoll = rollCount + 1;
    setGold((g) => g - 2);
    setRollCount(nextRoll);
    setShop(generateSmartShop(board, nextRoll));
    setToast('花 2 金币刷新了一批新棋子（这就是老玩家说的「D 牌」哦！）');
  };

  const handleReset = () => {
    setGold(18);
    setBoard([]);
    setShop(createGuidedInitialShop());
    setRollCount(1);
    setHasMergedTwoStar(false);
    setToast('已重置棋盘！再试一次连点 3 张相同小人触发升星吧～');
  };

  const traitToneClasses = {
    sage: {
      active: 'bg-[#EEF7F3] border-[#6DA994] text-[#356655] shadow-xs',
      idle: 'bg-[#FAF5EC] border-[#C69B4B]/20 text-[#8D7F72]',
      pill: 'bg-[#6DA994] text-white',
    },
    coral: {
      active: 'bg-[#FDF0EE] border-[#DF867B] text-[#9E493E] shadow-xs',
      idle: 'bg-[#FAF5EC] border-[#C69B4B]/20 text-[#8D7F72]',
      pill: 'bg-[#DF867B] text-white',
    },
    sky: {
      active: 'bg-[#EFF4FA] border-[#7A9CC6] text-[#3F6088] shadow-xs',
      idle: 'bg-[#FAF5EC] border-[#C69B4B]/20 text-[#8D7F72]',
      pill: 'bg-[#7A9CC6] text-white',
    },
  };

  return (
    <section
      id="mini-board"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-6 sm:px-6"
    >
      <SectionHeader
        chapter="Chapter 02 · 动手玩一次就懂"
        title="迷你升星 & 羁绊实验棋盘"
        subtitle="光看文字太抽象，不如直接在这块小棋盘上亲手点几下：买 3 张同款触发升星、凑 2 个不同名同标签点亮羁绊。"
        badgeColor="coral"
      />

      <JournalCard tape="gold" className="p-4 sm:p-7">
        {/* Top Goal Strip + Gold Controls */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#C69B4B]/20 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                hasMergedTwoStar
                  ? 'border-[#6DA994]/45 bg-[#EEF7F3] text-[#3E7562]'
                  : 'border-[#C69B4B]/30 bg-[#FBF4E4] text-[#9D7428]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>体验① 买 3 张同款合二星</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                hasActiveTrait
                  ? 'border-[#6DA994]/45 bg-[#EEF7F3] text-[#3E7562]'
                  : 'border-[#C69B4B]/30 bg-[#FBF4E4] text-[#9D7428]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>体验② 凑 2 位同羁绊激活特效</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C69B4B]/40 bg-[#FBF4E4] px-3.5 py-1.5 text-sm font-bold text-[#8E651F] tabular-nums">
              <Coins className="h-4 w-4 text-[#C69B4B]" />
              <span>{gold} 金币</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setGold((g) => g + 10);
                setToast('已补充 +10 金币，放开手继续抽卡！');
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#C69B4B]/35 bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#7C591A] transition-colors hover:bg-[#FBF4E4]"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>+10金</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="重置实验棋盘"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#6B5D52]/20 bg-[#F3EBDD] px-3 py-1.5 text-xs font-medium text-[#5E5046] transition-colors hover:bg-[#EAE0CE]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>重置</span>
            </button>
          </div>
        </div>

        {/* Main Playground Area: Left Traits + Right Mini Board */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Synergy Panel */}
          <div className="lg:col-span-4">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#7C6753]">
              <span>羁绊徽章栏（同名棋子只算 1 个）</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
              {MINI_TRAITS.map((trait) => {
                const count = traitCounts[trait.id];
                const active = count >= trait.threshold;
                const tone = traitToneClasses[trait.accent];
                return (
                  <motion.div
                    key={trait.id}
                    animate={active ? { scale: [1, 1.03, 1] } : {}}
                    transition={{ duration: 0.35 }}
                    className={`rounded-2xl border p-3 transition-all ${
                      active ? tone.active : tone.idle
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{trait.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                          active
                            ? tone.pill
                            : 'bg-[#EAE0CE] text-[#7C6D61]'
                        }`}
                      >
                        {count}/{trait.threshold} {active ? '已激活' : ''}
                      </span>
                    </div>
                    <p className="mt-1 text-xs opacity-85">{trait.effect}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: 6-Slot Mini Board */}
          <div className="lg:col-span-8">
            <div className="mb-2 flex items-center justify-between text-xs text-[#7C6753]">
              <span className="font-semibold">
                我的迷你棋盘（{board.length}/{MAX_SLOTS}）
              </span>
              <span>点击已上场棋子可卖出换金币</span>
            </div>

            <div className="journal-dot-grid min-h-[164px] rounded-2xl border border-[#C69B4B]/28 p-3.5 sm:p-4">
              {board.length === 0 ? (
                <div className="flex h-[132px] flex-col items-center justify-center text-center text-sm text-[#8F7E6F]">
                  <Sparkles className="mb-2 h-6 w-6 text-[#C69B4B]/70" />
                  <p className="font-medium text-[#6B5D52]">
                    棋盘还是空的，点下面商店卡片买小人上场吧！
                  </p>
                  <p className="mt-1 text-xs text-[#9B8D80]">
                    试试先连点 3 张「星弓小狐」
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {board.map((unit) => {
                      const tpl = getUnitTemplate(unit.templateId);
                      const isTwoOrThree = unit.stars >= 2;
                      return (
                        <motion.button
                          key={unit.uid}
                          layout
                          type="button"
                          onClick={() => handleSell(unit.uid)}
                          initial={{ opacity: 0, scale: 0.72, y: 12 }}
                          animate={{
                            opacity: 1,
                            scale: unit.justMerged ? [1, 1.12, 1] : 1,
                            y: 0,
                          }}
                          exit={{ opacity: 0, scale: 0.75 }}
                          transition={{
                            type: 'spring',
                            stiffness: 340,
                            damping: 22,
                          }}
                          className={`group relative flex cursor-pointer items-center gap-2.5 rounded-2xl border-2 p-2.5 text-left transition-shadow hover:shadow-md ${
                            isTwoOrThree
                              ? 'border-[#D4A74F] bg-gradient-to-br from-[#FFFDF7] to-[#FBF0D4] shadow-[0_8px_20px_-8px_rgba(198,155,75,0.5)]'
                              : 'border-[#C69B4B]/25 bg-[#FFFDF9]'
                          }`}
                        >
                          {unit.justMerged && (
                            <motion.span
                              initial={{ opacity: 0.9, scale: 0.8 }}
                              animate={{ opacity: 0, scale: 1.5 }}
                              transition={{ duration: 0.75 }}
                              className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#E4B85B]"
                            />
                          )}
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                            style={{
                              backgroundColor: tpl.palette.bg,
                              borderColor: `${tpl.palette.border}55`,
                            }}
                          >
                            <HeroTokenArt id={tpl.id} className="h-9 w-9" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate text-xs font-bold text-[#2B231D]">
                                {tpl.name}
                              </span>
                            </div>
                            <div className="mt-0.5 flex items-center gap-1.5">
                              <StarBadge stars={unit.stars} />
                              <span className="text-[10px] font-medium text-[#8D7F72]">
                                {tpl.role}
                              </span>
                            </div>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {tpl.traits.map((tr) => {
                                const trMeta = MINI_TRAITS.find(
                                  (t) => t.id === tr
                                )!;
                                return (
                                  <span
                                    key={tr}
                                    className="rounded bg-[#F3EBDD] px-1.5 py-0.5 text-[10px] text-[#6B5D52]"
                                  >
                                    {trMeta.name}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Live Feedback Toast */}
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#C69B4B]/25 bg-[#FBF4E4]/75 px-3.5 py-2.5 text-xs font-medium text-[#6B4E1B]">
              <span>{toast}</span>
            </div>
          </div>
        </div>

        {/* Completion Banner */}
        <AnimatePresence>
          {bothCompleted && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#6DA994]/45 bg-[#EEF7F3] px-4 py-3 text-sm text-[#326151]"
            >
              <div className="flex items-center gap-2 font-semibold">
                <Sparkles className="h-4 w-4 text-[#48806D]" />
                <span>
                  太棒了！三合一升星 + 点亮羁绊都体验过啦，金铲铲最核心的乐趣就是这个节奏！
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-full bg-[#FFFDF9] px-3 py-1 text-xs font-semibold text-[#3E7562] border border-[#6DA994]/35 hover:bg-[#FAF5EC]"
              >
                再抽一轮
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Shop Tray */}
        <div className="mt-5 rounded-2xl border border-[#C69B4B]/28 bg-[#F3EBDD]/85 p-3.5 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide text-[#5E5046]">
                模拟商店（点击卡片即可购买）
              </span>
            </div>
            <button
              type="button"
              onClick={handleRefreshShop}
              className="gold-foil-bg inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[#FFFDF9] shadow-xs transition-transform active:scale-95"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>刷新商店 · 2 金币</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {shop.map((slot, idx) => {
              const tpl = getUnitTemplate(slot.templateId);
              const ownedSame = board.filter(
                (u) => u.templateId === tpl.id && u.stars === 1
              ).length;
              return (
                <button
                  key={slot.slotId}
                  type="button"
                  disabled={slot.sold}
                  onClick={() => handleBuy(idx)}
                  className={`relative flex flex-col items-center rounded-2xl border p-3 text-center transition-all ${
                    slot.sold
                      ? 'cursor-default border-dashed border-[#C69B4B]/20 bg-[#EAE0CE]/45 opacity-45'
                      : ownedSame >= 1
                        ? 'cursor-pointer border-[#D4A74F] bg-[#FFFDF9] shadow-[0_6px_16px_-8px_rgba(198,155,75,0.45)] hover:-translate-y-0.5'
                        : 'cursor-pointer border-[#C69B4B]/25 bg-[#FFFDF9] hover:-translate-y-0.5 hover:border-[#C69B4B]/55'
                  }`}
                >
                  {!slot.sold && ownedSame >= 1 && (
                    <span className="absolute -top-2 right-2 rounded-full bg-[#DF867B] px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                      {ownedSame === 2 ? '差1升星!' : '已有1张'}
                    </span>
                  )}

                  <div
                    className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: tpl.palette.bg,
                      borderColor: `${tpl.palette.border}55`,
                    }}
                  >
                    <HeroTokenArt id={tpl.id} className="h-10 w-10" />
                  </div>

                  <span className="text-xs font-bold text-[#2B231D]">
                    {slot.sold ? '已购买' : tpl.name}
                  </span>

                  <div className="mt-1 flex flex-wrap justify-center gap-1">
                    {tpl.traits.map((tr) => (
                      <span
                        key={tr}
                        className="rounded bg-[#F6EFE2] px-1.5 py-0.5 text-[10px] text-[#7C6753]"
                      >
                        {MINI_TRAITS.find((t) => t.id === tr)?.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FBF4E4] px-2.5 py-0.5 text-[11px] font-bold text-[#9D7428] tabular-nums">
                    <Coins className="h-3 w-3" />
                    <span>{tpl.cost}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </JournalCard>
    </section>
  );
};
