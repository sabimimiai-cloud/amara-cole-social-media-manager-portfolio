import React from 'react';
import { ArrowDown } from 'lucide-react';

interface IntroSectionProps {
  onSeeWork: () => void;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ onSeeWork }) => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF7F2] border-t border-[#171717]/10">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#B43A32]">
            <span>THE REALITY CHECK</span>
            <span className="text-[#171717]/30">·</span>
            <span className="text-[#171717]/60">SOUND FAMILIAR?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#171717] leading-tight">
            YOU’RE POSTING. <br className="hidden sm:inline" />
            BUT IS IT WORKING?
          </h2>
        </div>

        {/* The 4 Pain Points in Clean Editorial Sequence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="p-5 bg-white border border-[#171717]/10 flex items-start gap-3.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#B43A32] mt-2 shrink-0" />
            <p className="text-base text-[#171717]/90 font-medium leading-relaxed">
              Maybe you post when you have an idea.
            </p>
          </div>

          <div className="p-5 bg-white border border-[#171717]/10 flex items-start gap-3.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#B43A32] mt-2 shrink-0" />
            <p className="text-base text-[#171717]/90 font-medium leading-relaxed">
              Maybe your page looks different every week.
            </p>
          </div>

          <div className="p-5 bg-white border border-[#171717]/10 flex items-start gap-3.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#B43A32] mt-2 shrink-0" />
            <p className="text-base text-[#171717]/90 font-medium leading-relaxed">
              Maybe people like your posts but hardly ask about your product or service.
            </p>
          </div>

          <div className="p-5 bg-white border border-[#171717]/10 flex items-start gap-3.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#B43A32] mt-2 shrink-0" />
            <p className="text-base text-[#171717]/90 font-medium leading-relaxed">
              Or maybe you simply don’t know what to post anymore.
            </p>
          </div>
        </div>

        {/* The Solution & Turnaround Statement */}
        <div className="bg-[#171717] text-white p-8 sm:p-10 border-l-4 border-[#B43A32] shadow-md text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-bold tracking-wider uppercase text-[#B43A32]">
              That’s where I come in.
            </p>
            <p className="text-lg sm:text-xl font-bold text-white leading-snug">
              I help you make sense of your social media and turn it into something that actually supports your business.
            </p>
          </div>
          <button
            onClick={onSeeWork}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 bg-[#B43A32] hover:bg-[#9B2F28] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
          >
            <span>EXPLORE THE WORK</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
