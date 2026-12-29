import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface SectionHeaderProps {
  chapter: string;
  title: string;
  subtitle: string;
  badgeColor?: 'gold' | 'coral' | 'sage' | 'sky';
}

const badgeToneMap = {
  gold: 'bg-[#FBF4E4] text-[#9D7428] border-[#C69B4B]/35',
  coral: 'bg-[#FDF0EE] text-[#B85D52] border-[#DF867B]/35',
  sage: 'bg-[#EEF7F3] text-[#48806D] border-[#6DA994]/35',
  sky: 'bg-[#EFF4FA] text-[#52749E] border-[#7A9CC6]/35',
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  chapter,
  title,
  subtitle,
  badgeColor = 'gold',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    className="mb-7 sm:mb-9"
  >
    <div className="mb-3 inline-flex items-center gap-2">
      <span
        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wider uppercase ${badgeToneMap[badgeColor]}`}
      >
        {chapter}
      </span>
      <span className="h-px w-8 bg-[#C69B4B]/35" />
    </div>
    <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#2B231D] sm:text-3xl">
      {title}
    </h2>
    <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#6B5D52] sm:text-base">
      {subtitle}
    </p>
  </motion.div>
);

interface JournalCardProps {
  children: React.ReactNode;
  className?: string;
  tape?: 'none' | 'gold' | 'coral' | 'sage' | 'sky';
  tapePosition?: 'center' | 'left' | 'right';
}

const tapeColors = {
  gold: 'bg-[#E8D09B]/75',
  coral: 'bg-[#DF867B]/45',
  sage: 'bg-[#8CC3AF]/55',
  sky: 'bg-[#9CB8DA]/55',
};

const tapePosClasses = {
  center: 'left-1/2 -translate-x-1/2 -top-2.5 -rotate-1',
  left: 'left-6 -top-2.5 -rotate-3',
  right: 'right-6 -top-2.5 rotate-2',
};

export const JournalCard: React.FC<JournalCardProps> = ({
  children,
  className = '',
  tape = 'none',
  tapePosition = 'center',
}) => (
  <div
    className={`journal-card relative rounded-[24px] p-5 sm:p-7 ${className}`}
  >
    {tape !== 'none' && (
      <span
        aria-hidden="true"
        className={`washi-tape ${tapeColors[tape]} ${tapePosClasses[tapePosition]}`}
      />
    )}
    {children}
  </div>
);

export const GoldDivider: React.FC = () => (
  <div
    className="my-12 flex items-center justify-center gap-3 sm:my-16"
    aria-hidden="true"
  >
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C69B4B]/30 to-[#C69B4B]/40" />
    <span className="h-2 w-2 rotate-45 rounded-[2px] border border-[#C69B4B]/60 bg-[#FAF5EC]" />
    <span className="h-1.5 w-1.5 rotate-45 bg-[#C69B4B]/55" />
    <span className="h-2 w-2 rotate-45 rounded-[2px] border border-[#C69B4B]/60 bg-[#FAF5EC]" />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C69B4B]/30 to-[#C69B4B]/40" />
  </div>
);

interface CollapsibleDrawerProps {
  title: string;
  tag?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export const CollapsibleDrawer: React.FC<CollapsibleDrawerProps> = ({
  title,
  tag = '想进阶再点开',
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-[20px] border border-[#C69B4B]/28 bg-[#FFFDF9]/90 shadow-[0_6px_20px_-10px_rgba(92,70,42,0.1)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-[#FAF4E8]/70"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-[#FBF4E4] px-2.5 py-0.5 text-xs font-medium text-[#9D7428] border border-[#C69B4B]/30">
            {tag}
          </span>
          <span className="text-[15px] font-semibold text-[#2B231D]">
            {title}
          </span>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3EBDD] text-[#8E6A2C]"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#C69B4B]/20 px-5 py-4 text-sm leading-relaxed text-[#6B5D52]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
