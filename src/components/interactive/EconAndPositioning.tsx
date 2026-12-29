import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, Shield, Crosshair, Wand2, Zap } from 'lucide-react';
import {
  SectionHeader,
  JournalCard,
  CollapsibleDrawer,
} from '../ui/JournalPrimitives';

type RolePositionKey = 'tank' | 'marksman' | 'mage' | 'assassin';

interface RolePositionSpec {
  key: RolePositionKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  softBg: string;
  borderColor: string;
  headline: string;
  rule: string;
  /** [row, col] on 4x7 board where row 0 is frontline nearest enemy, row 3 is backline */
  recommendedCells: Array<[number, number]>;
  highlightCells: Array<[number, number]>;
}

const ROLE_POSITIONS: RolePositionSpec[] = [
  {
    key: 'tank',
    label: '前排肉盾',
    icon: Shield,
    color: '#48806D',
    softBg: '#EEF7F3',
    borderColor: '#6DA994',
    headline: '顶在最前面第 1 排',
    rule: '血厚、带护盾或肉装的英雄全部站第 1 排，帮后面的脆皮输出挡住第一波伤害。如果只带了一个超级主坦（比如穿石像鬼板甲），可以单独放第 1 排正中间。',
    recommendedCells: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
    ],
    highlightCells: [
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  },
  {
    key: 'marksman',
    label: '后排射手',
    icon: Crosshair,
    color: '#B85D52',
    softBg: '#FDF0EE',
    borderColor: '#DF867B',
    headline: '缩在最后第 4 排左右角落',
    rule: '远程物理输出攻击距离远但很脆，放在第 4 排最左或最右角落最安全，旁边放一个不太重要的工具人帮忙挡钩子或控制。',
    recommendedCells: [
      [3, 0],
      [3, 1],
      [3, 5],
      [3, 6],
    ],
    highlightCells: [
      [3, 0],
      [3, 6],
    ],
  },
  {
    key: 'mage',
    label: '法系输出',
    icon: Wand2,
    color: '#52749E',
    softBg: '#EFF4FA',
    borderColor: '#7A9CC6',
    headline: '稳居第 4 排中后段',
    rule: '法师同样缩在后排安全输出，避免一开场就被秒。带「救赎 / 增益光环」的辅助可以挨着主 C 站，一起吃到加成。',
    recommendedCells: [
      [3, 1],
      [3, 2],
      [3, 4],
      [3, 5],
      [2, 2],
      [2, 4],
    ],
    highlightCells: [
      [3, 1],
      [3, 5],
    ],
  },
  {
    key: 'assassin',
    label: '刺客战士',
    icon: Zap,
    color: '#9D7428',
    softBg: '#FBF4E4',
    borderColor: '#C69B4B',
    headline: '放第 1~2 排侧翼绕后',
    rule: '近战输出别放正中间直接吃全屏集火！摆在左右两侧（第 1 或第 2 排边路），开打后会顺着侧面绕进去切对面后排。',
    recommendedCells: [
      [0, 0],
      [0, 6],
      [1, 0],
      [1, 1],
      [1, 5],
      [1, 6],
    ],
    highlightCells: [
      [0, 0],
      [0, 6],
      [1, 6],
    ],
  },
];

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export const EconAndPositioning: React.FC = () => {
  const [gold, setGold] = useState<number>(30);
  const [roleKey, setRoleKey] = useState<RolePositionKey>('tank');

  const interest = Math.min(5, Math.floor(gold / 10));
  const baseIncome = 5;
  const totalNextIncome = baseIncome + interest;
  const activeRole = ROLE_POSITIONS.find((r) => r.key === roleKey)!;

  const isCellIn = (list: Array<[number, number]>, r: number, c: number) =>
    list.some(([lr, lc]) => lr === r && lc === c);

  const sliderPercent = Math.round((gold / 60) * 100);

  return (
    <section
      id="econ-pos"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-6 sm:px-6"
    >
      <SectionHeader
        chapter="Chapter 04 · 学会这两招就脱新"
        title="「吃利息」理财 & 一眼看懂怎么站位"
        subtitle="新手最容易把钱花光导致后期没钱抽卡，或者把脆皮放前排秒躺。拖一下金币条、点一下站位角色，30 秒搞定。"
        badgeColor="sage"
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Card: Econ / Interest Slider */}
        <JournalCard tape="sage" tapePosition="left" className="flex flex-col lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-[#48806D]">
                互动实验 A · 理财小课堂
              </span>
              <h3 className="font-editorial mt-0.5 text-xl font-bold text-[#2B231D]">
                为什么要存够 50 金币？
              </h3>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FBF4E4] text-[#C69B4B] border border-[#C69B4B]/30">
              <Coins className="h-5 w-5" />
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#6B5D52]">
            游戏里有个隐藏银行：手里每存满 <strong className="text-[#2B231D]">10 金币</strong>，每回合结束就会白送你 <strong className="text-[#9D7428]">+1 金币利息</strong>，最高存到 <strong className="text-[#2B231D]">50 金币</strong> 吃满 +5 块！
          </p>

          {/* Interactive Gold Slider Box */}
          <div className="mt-5 rounded-2xl border border-[#C69B4B]/25 bg-[#FAF5EC] p-4">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-xs font-semibold text-[#6B5D52]">
                拖动模拟当前存款
              </span>
              <div className="flex items-baseline gap-1 tabular-nums">
                <span className="font-editorial text-3xl font-bold text-[#9D7428]">
                  {gold}
                </span>
                <span className="text-xs font-semibold text-[#8D7F72]">金币</span>
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={60}
              step={1}
              value={gold}
              aria-label="模拟当前持有金币数量"
              onChange={(e) => setGold(Number(e.target.value))}
              className="gold-slider"
              style={{
                background: `linear-gradient(90deg, #C69B4B 0%, #D9B36C ${sliderPercent}%, #E5D9C3 ${sliderPercent}%, #E5D9C3 100%)`,
              }}
            />

            {/* Quick preset pills */}
            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {[0, 10, 30, 50, 60].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setGold(val)}
                  className={`cursor-pointer whitespace-nowrap rounded-full border px-1.5 py-1 text-center text-[11px] font-semibold tabular-nums transition-colors sm:text-xs ${
                    gold === val
                      ? 'border-[#C69B4B] bg-[#FBF4E4] text-[#8E651F]'
                      : 'border-[#C69B4B]/20 bg-[#FFFDF9] text-[#7C6D61] hover:border-[#C69B4B]/50'
                  }`}
                >
                  {val === 50 ? '50满息' : `${val}金`}
                </button>
              ))}
            </div>

            {/* 5 Visual Interest Coin Slots (just like side of board) */}
            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-[#FFFDF9] px-3.5 py-3 border border-[#C69B4B]/20">
              <span className="shrink-0 whitespace-nowrap text-xs font-medium text-[#6B5D52]">
                左侧利息金灯
              </span>
              <div className="flex items-center gap-1.5 sm:gap-2">
                {[1, 2, 3, 4, 5].map((slot) => {
                  const lit = slot <= interest;
                  return (
                    <motion.div
                      key={slot}
                      animate={{
                        scale: lit ? [1, 1.18, 1] : 1,
                      }}
                      transition={{ duration: 0.25 }}
                      className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition-colors ${
                        lit
                          ? 'border-[#C69B4B] bg-gradient-to-br from-[#F3DFB1] to-[#C69B4B] text-[#FFFDF9] shadow-xs'
                          : 'border-[#D9CEBC] bg-[#F3EBDD] text-[#B5A796]'
                      }`}
                    >
                      {slot}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Live Income Breakdown */}
            <div className="mt-3 grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="rounded-xl bg-[#FFFDF9] p-2.5 border border-[#C69B4B]/18">
                <div className="text-[11px] text-[#8D7F72]">每回合低保</div>
                <div className="mt-0.5 text-base font-bold text-[#2B231D]">
                  +{baseIncome}
                </div>
              </div>
              <div className="rounded-xl bg-[#FBF4E4] p-2.5 border border-[#C69B4B]/35">
                <div className="text-[11px] text-[#9D7428]">白嫖利息</div>
                <div className="mt-0.5 text-base font-bold text-[#9D7428]">
                  +{interest}
                </div>
              </div>
              <div className="rounded-xl bg-[#EEF7F3] p-2.5 border border-[#6DA994]/35">
                <div className="text-[11px] text-[#48806D]">下回合共拿</div>
                <div className="mt-0.5 text-base font-bold text-[#356655]">
                  +{totalNextIncome}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-[#EEF7F3]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#386857]">
            {gold >= 50 ? (
              <span>
                ✦ <strong>达到 50 金满息黄金线！</strong> 超过 50 块不再多给利息，多出来的钱可以放心拿去升级人口或 D 牌抽卡。
              </span>
            ) : (
              <span>
                ✦ 口诀：前期尽量别把钱刷新光，优先攒到 <strong>50 金币</strong>，之后每回合只花超出 50 块的部分，钱多到花不完！
              </span>
            )}
          </div>
        </JournalCard>

        {/* Right Card: 4x7 Hex Positioning Classroom */}
        <JournalCard tape="sky" tapePosition="right" className="flex flex-col lg:col-span-6">
          <div className="mb-4">
            <span className="text-xs font-semibold text-[#52749E]">
              互动实验 B · 站位小教室
            </span>
            <h3 className="font-editorial mt-0.5 text-xl font-bold text-[#2B231D]">
              不同小人该往哪排摆？
            </h3>
          </div>

          {/* Role Switcher Tabs */}
          <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ROLE_POSITIONS.map((item) => {
              const Icon = item.icon;
              const active = item.key === roleKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setRoleKey(item.key)}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'shadow-xs'
                      : 'border-[#C69B4B]/22 bg-[#FAF5EC] text-[#6B5D52] hover:bg-[#FFFDF9]'
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: item.softBg,
                          borderColor: item.borderColor,
                          color: item.color,
                        }
                      : undefined
                  }
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* 4x7 Hex Grid SVG */}
          <div className="journal-dot-grid rounded-2xl border border-[#C69B4B]/25 px-3 py-3.5">
            <div className="mb-2 flex items-center justify-between px-2 text-[11px] font-semibold text-[#9B8D80]">
              <span>▲ 敌方棋盘方向</span>
              <span>我方 4 排 × 7 格</span>
            </div>

            <svg
              viewBox="0 0 382 184"
              className="mx-auto w-full max-w-[380px]"
              role="img"
              aria-label={`${activeRole.label}推荐站位示意棋盘`}
            >
              {[0, 1, 2, 3].map((row) =>
                [0, 1, 2, 3, 4, 5, 6].map((col) => {
                  const r = 22;
                  const hexW = Math.sqrt(3) * r; // ~38.1
                  const hexH = 2 * r; // 44
                  const cx = 34 + col * (hexW + 5) + (row % 2 === 1 ? (hexW + 5) / 2 : 0);
                  const cy = 28 + row * (hexH * 0.78 + 4);
                  const isRec = isCellIn(activeRole.recommendedCells, row, col);
                  const isBest = isCellIn(activeRole.highlightCells, row, col);

                  return (
                    <g key={`${row}-${col}`}>
                      <polygon
                        points={hexPoints(cx, cy, r)}
                        fill={
                          isBest
                            ? activeRole.borderColor
                            : isRec
                              ? activeRole.softBg
                              : '#FFFDF9'
                        }
                        fillOpacity={isBest ? 0.34 : 1}
                        stroke={
                          isBest || isRec
                            ? activeRole.borderColor
                            : 'rgba(198, 155, 75, 0.34)'
                        }
                        strokeWidth={isBest ? 2.2 : 1.2}
                      />
                      {isBest && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={7.5}
                          fill={activeRole.borderColor}
                        />
                      )}
                      {isBest && (
                        <circle cx={cx} cy={cy} r={3} fill="#FFFDF9" />
                      )}
                    </g>
                  );
                })
              )}
            </svg>

            <div className="mt-1.5 flex items-center justify-between gap-2 px-1 text-[11px] text-[#8D7F72]">
              <span className="whitespace-nowrap">第1排(扛伤)</span>
              <span className="whitespace-nowrap">实心=首选格</span>
              <span className="whitespace-nowrap">第4排(安全)</span>
            </div>
          </div>

          {/* Role Rule Box */}
          <div
            className="mt-4 flex-1 rounded-2xl border p-3.5"
            style={{
              backgroundColor: activeRole.softBg,
              borderColor: `${activeRole.borderColor}55`,
            }}
          >
            <div
              className="text-sm font-bold"
              style={{ color: activeRole.color }}
            >
              {activeRole.label}：{activeRole.headline}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4E4239]">
              {activeRole.rule}
            </p>
          </div>
        </JournalCard>
      </div>

      {/* Progressive Disclosure Advanced Accordion */}
      <div className="mt-6">
        <CollapsibleDrawer
          title="玩顺手以后再看：连胜连败、何时升人口、海克斯怎么选？"
          tag="想进阶再点开"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#C69B4B]/20 bg-[#FAF5EC] p-4">
              <div className="font-semibold text-[#2B231D]">
                1. 连胜和连败都有额外奖金
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B5D52]">
                连续赢（或连续输）2 场以上，每回合系统会额外发 1~3 金币补贴！所以开局打不过别焦虑，保持心态攒好 50 块，后面照样能翻盘。
              </p>
            </div>
            <div className="rounded-2xl border border-[#C69B4B]/20 bg-[#FAF5EC] p-4">
              <div className="font-semibold text-[#2B231D]">
                2. 什么时候点「升级人口」？
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B5D52]">
                最省心的傻瓜法则：攒够 50 金币后，每次用多出来的钱点左下角「购买经验」升到 7~8 人口，再开始集中 D 牌把高费核心抽到二星。
              </p>
            </div>
            <div className="rounded-2xl border border-[#C69B4B]/20 bg-[#FAF5EC] p-4">
              <div className="font-semibold text-[#2B231D]">
                3. 海克斯三选一怎么挑？
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B5D52]">
                新手看晕了就按这个优先级选：<strong>直接送装备 / 送金币 / 提升全队血量或攻击</strong> 的最稳；需要复杂条件触发的先跳过！
              </p>
            </div>
          </div>
        </CollapsibleDrawer>
      </div>
    </section>
  );
};
