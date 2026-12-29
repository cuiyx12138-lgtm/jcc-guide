import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Send, ShieldAlert, Sparkles } from 'lucide-react';
import { SectionHeader, JournalCard } from '../ui/JournalPrimitives';

const DUO_HIGHLIGHTS = [
  {
    icon: ShieldAlert,
    badge: '容错超高',
    title: '共享血条 + 锁 1 血翻盘金牌',
    desc: '两人共用 100 点团队生命值。哪怕前期没摸清门路掉到 0 血，系统还会触发一次「保命锁 1 血」免死机会，给足时间翻盘！',
    tone: 'bg-[#FDF0EE] text-[#B85D52] border-[#DF867B]/35',
  },
  {
    icon: HeartHandshake,
    badge: '超爽救场',
    title: '打赢立刻派兵去队友棋盘支援',
    desc: '谁先把自己面前的对手解决掉，场上活着的棋子几秒后就会乘着光束传送到队友那边一起群殴，经常能极限反杀救场。',
    tone: 'bg-[#EFF4FA] text-[#52749E] border-[#7A9CC6]/35',
  },
  {
    icon: Send,
    badge: '凑三星外挂',
    title: '队友帮你留牌 + 免费互送礼物',
    desc: '双人模式自带「队伍加农炮 / 传送器」，你缺的关键牌可以让队友在商店帮你顺手买下来传过去，两个人找牌凑三星比单排轻松一倍！',
    tone: 'bg-[#EEF7F3] text-[#48806D] border-[#6DA994]/35',
  },
];

export const DuoModeSection: React.FC = () => {
  return (
    <section
      id="duo-slang"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-6 sm:px-6"
    >
      <SectionHeader
        chapter="Chapter 06 · 最推荐的入坑模式"
        title="双人作战：两个人玩快乐直接翻倍"
        subtitle="刚上手完全不用自己一个人紧张单排！直接开「双人作战」组队，既有并肩配合的爽感，又有人随时支援兜底。"
        badgeColor="sky"
      />

      {/* Double-Ticket Aesthetic Container */}
      <JournalCard
        tape="sky"
        tapePosition="left"
        className="overflow-hidden bg-gradient-to-br from-[#FFFDF9] via-[#FDFBF7] to-[#F3F7FC]"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#7A9CC6]/35 pb-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#EFF4FA] px-3 py-1 text-xs font-bold text-[#52749E] border border-[#7A9CC6]/35">
              DUO MODE · 双人联票
            </span>
            <span className="text-xs text-[#6B5D52]">
              2 vs 2 vs 2 vs 2 轻松组队赛
            </span>
          </div>
          <span className="text-xs font-semibold text-[#9D7428]">
            ✦ 新手前 3 局强烈首选
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {DUO_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="flex flex-col rounded-2xl border border-[#C69B4B]/22 bg-[#FFFDF9] p-4 shadow-xs"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${item.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-[#FAF5EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#7C6753]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-editorial text-base font-bold text-[#2B231D]">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#6B5D52]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Beginner Duo Division Strip */}
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#7A9CC6]/30 bg-[#EFF4FA]/75 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#52749E]" />
            <div className="text-xs leading-relaxed text-[#3E5673]">
              <strong className="text-[#2B231D]">双人开黑黄金分工：</strong>
              萌新只管照着高亮买牌、体验三合一升星和放技能的快乐；熟手队友负责看装备合成、顺手帮忙留关键牌并传过来，打完还能过去救场！
            </div>
          </div>
        </div>
      </JournalCard>
    </section>
  );
};
