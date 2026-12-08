import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import amaraPortrait from '../assets/images/amara_cole_portrait_1793658911221.jpg';

interface HeroProps {
  onSeeWork: () => void;
  onWorkWithMe: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSeeWork, onWorkWithMe }) => {
  return (
    <section id="hero" className="relative pt-24 sm:pt-32 lg:pt-36 pb-14 sm:pb-18 lg:pb-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Name, Role, Headline, Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center min-w-0">
            {/* Name & Professional Title */}
            <div className="mb-5 sm:mb-6">
              <p className="text-sm sm:text-base font-extrabold uppercase tracking-[0.08em] text-[#171717]">
                AMARA COLE
              </p>
              <div className="flex items-center gap-2.5 mt-1.5">
                <span className="w-5 h-[2px] bg-[#B43A32] shrink-0" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#B43A32]">
                  SOCIAL MEDIA MANAGER &amp; CONTENT STRATEGIST
                </p>
              </div>
            </div>

            {/* Dominant Headline with clean underline neatly below */}
            <div className="mb-6 sm:mb-7">
              <h1 className="text-[1.95rem] sm:text-5xl md:text-[3.25rem] xl:text-[3.85rem] font-extrabold tracking-tight text-[#171717] leading-[1.12]">
                YOUR BUSINESS IS GOOD.
                <br />
                YOUR SOCIAL MEDIA SHOULD SHOW IT.
              </h1>
              <div className="w-24 sm:w-32 h-[3px] bg-[#B43A32] mt-4" aria-hidden="true" />
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg lg:text-xl text-[#171717]/85 leading-relaxed max-w-2xl mb-8 sm:mb-9 font-normal">
              I help businesses plan what to post, create better content and stay consistent online — so the right people can notice you, trust you and reach out.
            </p>

            {/* CTA Buttons (Mobile-friendly tap targets) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <button
                onClick={onSeeWork}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 bg-[#B43A32] hover:bg-[#9B2F28] active:bg-[#9B2F28] text-white font-bold text-sm sm:text-base tracking-wide uppercase transition-colors shadow-sm cursor-pointer"
              >
                <span>SEE MY WORK</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>

              <button
                onClick={onWorkWithMe}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 bg-transparent hover:bg-[#171717] text-[#171717] hover:text-white border-2 border-[#171717] font-bold text-sm sm:text-base tracking-wide uppercase transition-colors cursor-pointer"
              >
                <span>WORK WITH ME</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Column: Clean Editorial Portrait */}
          <div className="lg:col-span-5 relative mt-2 lg:mt-0">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              <div className="bg-white p-3 sm:p-4 shadow-[0_16px_48px_rgba(0,0,0,0.06)] border border-[#171717]/10">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE6DC]">
                  <img
                    src={amaraPortrait}
                    alt="Amara Cole, Nigerian Social Media Manager and Content Strategist"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#B43A32] pointer-events-none" />
                </div>

                <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#171717]/80 font-bold">
                  <span>AMARA COLE</span>
                  <span className="text-[#171717]/55 font-medium">LAGOS &amp; REMOTE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
