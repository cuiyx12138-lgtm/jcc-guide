import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BookmarkNav } from './components/layout/BookmarkNav';
import { HeroCover } from './components/sections/HeroCover';
import { CoreLoopSection } from './components/sections/CoreLoopSection';
import { MiniBoardPlayground } from './components/interactive/MiniBoardPlayground';
import { ItemCraftStudio } from './components/interactive/ItemCraftStudio';
import { EconAndPositioning } from './components/interactive/EconAndPositioning';
import { CompCopySection } from './components/sections/CompCopySection';
import { DuoModeSection } from './components/sections/DuoModeSection';
import { SlangFlipCards } from './components/interactive/SlangFlipCards';
import { GoldDivider } from './components/ui/JournalPrimitives';
import { SpatulaSealIcon } from './components/icons/GameIcons';

export const App: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="paper-grain relative min-h-screen pb-24 md:pb-16">
      <BookmarkNav />

      <main className="relative z-10">
        <HeroCover />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <GoldDivider />
        </div>
        <CoreLoopSection />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <GoldDivider />
        </div>
        <MiniBoardPlayground />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <GoldDivider />
        </div>
        <ItemCraftStudio />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <GoldDivider />
        </div>
        <EconAndPositioning />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <GoldDivider />
        </div>
        <CompCopySection />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <GoldDivider />
        </div>
        <DuoModeSection />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <GoldDivider />
        </div>
        <SlangFlipCards />
      </main>

      {/* Clean Neutral Editorial Footer */}
      <footer className="relative z-10 mx-auto mt-14 max-w-5xl px-4 sm:px-6">
        <div className="journal-card flex flex-col items-center justify-between gap-4 rounded-[26px] px-6 py-7 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <SpatulaSealIcon className="h-11 w-11 shrink-0" />
            <div>
              <div className="font-editorial text-lg font-bold text-[#2B231D]">
                准备好了，去棋盘上大显身手吧
              </div>
              <p className="mt-0.5 text-xs text-[#7C6753]">
                第一局不用记住所有规则，打开「阵容推荐」跟着高亮买牌，祝早日追出第一张三星金卡 ✦
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#C69B4B]/40 bg-[#FBF4E4] px-4 py-2 text-xs font-semibold text-[#8E651F] transition-colors hover:bg-[#F5E6C3]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>回到封面</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
