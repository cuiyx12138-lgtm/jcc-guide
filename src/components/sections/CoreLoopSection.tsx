import React from 'react';
import { motion } from 'framer-motion';
import { Coins, Sparkles, ShieldCheck } from 'lucide-react';
import {
  SectionHeader,
  JournalCard,
  CollapsibleDrawer,
} from '../ui/JournalPrimitives';

const THREE_STEPS = [
  {
    num: '01',
    title: '花金币买小人',
    badge: '像摸牌 / 抽盲盒',
    accent: 'gold' as const,
    icon: Coins,
    iconBg: 'bg-[#FBF4E4] text-[#9D7428] border-[#C69B4B]/30',
    desc: '每回合系统都会白送金币并自动刷新一排 5 张棋子卡片，看到喜欢的、或者和场上一样的就点一下买进备战席，再拖上棋盘。',
    miniNote: '买错也没关系，拖回商店就能原价或折价卖掉。',
  },
  {
    num: '02',
    title: '三个合一个大的',
    badge: '核心升星爽点',
    accent: 'coral' as const,
    icon: Sparkles,
    iconBg: 'bg-[#FDF0EE] text-[#B85D52] border-[#DF867B]/30',
    desc: '凑齐 3 张一模一样的 1★ 棋子，它们会自动叮咚合并成超强 2★ 银/金卡；3 个 2★ 还能继续合出全屏碾压的 3★ 大哥！',
    miniNote: '完全自动合成，不需要任何手速操作。',
  },
  {
    num: '03',
    title: '凑同标签自动打架',
    badge: '像打麻将凑清一色',
    accent: 'sage' as const,
    icon: ShieldCheck,
    iconBg: 'bg-[#EEF7F3] text-[#48806D] border-[#6DA994]/30',
    desc: '每个小人身上都贴着「阵营/职业」标签（叫羁绊）。把同标签的小人一起放上场，就能点亮左侧强力 Buff，倒计时结束它们会自动开打！',
    miniNote: '你只负责排兵布阵，战斗过程全自动观看。',
  },
];

const ROUND_TIMELINE = [
  {
    phase: '开局选秀',
    tag: '免费挑起点',
    detail: '大家围在中间大转盘跑一圈，撞到哪个小人，就能把它和它身上带的散件装备一起领回家。',
  },
  {
    phase: '打野怪回合',
    tag: '白捡金币与装备',
    detail: '前 3 回合都是温柔小兵，肯定打得过！地上会掉蓝色/金色法球，控制小小英雄走过去碰一下就捡起来了。',
  },
  {
    phase: '玩家对战回合',
    tag: '8 人循环比拼',
    detail: '每回合备战 30 秒：买牌 → 升星 → 给装备 → 调站位，之后自动对战。活到前 4 名就算赢（吃分），第 1 名叫吃鸡！',
  },
];

export const CoreLoopSection: React.FC = () => {
  return (
    <section
      id="core-loop"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-6 sm:px-6"
    >
      <SectionHeader
        chapter="Chapter 01 · 3 分钟入门"
        title="其实就三件事，比想象中简单十倍"
        subtitle="新手最容易懵是因为屏幕信息看着多。第一把把其他都忽略，只记住下面这三步就够上桌啦。"
        badgeColor="gold"
      />

      <div className="grid gap-5 md:grid-cols-3">
        {THREE_STEPS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <JournalCard
                tape={item.accent}
                tapePosition={idx === 1 ? 'center' : idx === 0 ? 'left' : 'right'}
                className="flex h-full flex-col"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${item.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-editorial text-2xl font-bold text-[#C69B4B]/40">
                    {item.num}
                  </span>
                </div>

                <span className="mb-1.5 text-xs font-semibold text-[#9D7428]">
                  {item.badge}
                </span>
                <h3 className="font-editorial text-xl font-bold text-[#2B231D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5E5046]">
                  {item.desc}
                </p>

                <div className="mt-4 rounded-xl bg-[#F7F1E5] px-3 py-2 text-xs text-[#7C6753]">
                  ✦ {item.miniNote}
                </div>
              </JournalCard>
            </motion.div>
          );
        })}
      </div>

      {/* Progressive Disclosure: Round Flow */}
      <div className="mt-6">
        <CollapsibleDrawer
          title="一局游戏是怎么推进的？（30 秒看懂选秀 → 野怪 → 对战）"
          tag="展开看看"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            {ROUND_TIMELINE.map((step, i) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-[#C69B4B]/22 bg-[#FAF5EC] p-4"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C69B4B] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="font-semibold text-[#2B231D]">
                    {step.phase}
                  </span>
                </div>
                <span className="mb-1.5 inline-block rounded-full bg-[#FFFDF9] px-2.5 py-0.5 text-[11px] font-medium text-[#9D7428] border border-[#C69B4B]/25">
                  {step.tag}
                </span>
                <p className="text-xs leading-relaxed text-[#6B5D52]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </CollapsibleDrawer>
      </div>
    </section>
  );
};
