import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  BookOpen,
  Sparkles,
  Wrench,
  ScrollText,
  Users,
} from 'lucide-react';
import { SpatulaSealIcon } from '../icons/GameIcons';

export interface NavSection {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'core-loop', label: '3分钟入门', shortLabel: '入门', icon: BookOpen },
  { id: 'mini-board', label: '升星棋盘', shortLabel: '棋盘', icon: Sparkles },
  { id: 'item-craft', label: '装备&站位', shortLabel: '装备', icon: Wrench },
  { id: 'copy-comps', label: '抄作业', shortLabel: '阵容', icon: ScrollText },
  { id: 'duo-slang', label: '双人&黑话', shortLabel: '双人', icon: Users },
];

export const BookmarkNav: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('core-loop');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionToNav: Record<string, string> = {
      'core-loop': 'core-loop',
      'mini-board': 'mini-board',
      'item-craft': 'item-craft',
      'econ-pos': 'item-craft',
      'copy-comps': 'copy-comps',
      'duo-slang': 'duo-slang',
      'slang-cards': 'duo-slang',
    };
    const observers: IntersectionObserver[] = [];

    Object.entries(sectionToNav).forEach(([sectionId, navId]) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(navId);
            }
          });
        },
        { rootMargin: '-28% 0px -55% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Champagne Gold Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#DF867B] via-[#C69B4B] to-[#6DA994]"
      />

      {/* Desktop Top Floating Frosted Pill Nav */}
      <header className="pointer-events-none fixed top-4 right-0 left-0 z-40 hidden justify-center px-4 md:flex">
        <nav
          aria-label="手账章节导航"
          className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#C69B4B]/30 bg-[#FFFDF9]/88 px-2.5 py-1.5 shadow-[0_12px_32px_-12px_rgba(92,70,42,0.18)] backdrop-blur-md"
        >
          <a
            href="#top"
            className="mr-1.5 flex items-center gap-2 rounded-full pl-1 pr-2.5 py-1 transition-opacity hover:opacity-85"
          >
            <SpatulaSealIcon className="h-7 w-7" />
            <span className="font-editorial text-sm font-bold text-[#2B231D]">
              金铲铲手账
            </span>
          </a>

          <span className="h-4 w-px bg-[#C69B4B]/25" aria-hidden="true" />

          {NAV_SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpTo(sec.id)}
                className={`relative flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-[#7C591A]'
                    : 'text-[#6B5D52] hover:text-[#2B231D]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#C69B4B]/35 bg-[#FBF4E4]"
                  />
                )}
                <Icon className="h-3.5 w-3.5" />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Mobile Bottom Floating Frosted Bookmark Pill */}
      <nav
        aria-label="移动端手账书签"
        className="fixed right-3 bottom-3 left-3 z-40 md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="mx-auto flex max-w-md items-center justify-between rounded-2xl border border-[#C69B4B]/32 bg-[#FFFDF9]/92 px-2 py-1.5 shadow-[0_14px_34px_-10px_rgba(92,70,42,0.24)] backdrop-blur-md">
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpTo(sec.id)}
                className={`relative flex flex-1 cursor-pointer flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-[#8E651F]' : 'text-[#7C6D61]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-[#FBF4E4] border border-[#C69B4B]/30"
                  />
                )}
                <Icon className="h-4 w-4" />
                <span>{sec.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
