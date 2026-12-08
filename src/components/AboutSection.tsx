import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import amaraPortrait from '../assets/images/amara_cole_portrait_1793658911221.jpg';

interface AboutSectionProps {
  onWorkWithMe: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onWorkWithMe }) => {
  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-20 lg:py-28 bg-[#EDE6DC] border-t border-[#171717]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Portrait Column (5 cols on lg) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative max-w-sm sm:max-w-md mx-auto lg:max-w-none">
              <div className="bg-white p-3 sm:p-4 border border-[#171717]/15 shadow-xl">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF7F2]">
                  <img
                    src={amaraPortrait}
                    alt="Amara Cole"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#B43A32]" />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#171717]/80 font-bold">
                  <span>AMARA COLE</span>
                  <span className="text-[#171717]/60 font-medium">LAGOS &amp; REMOTE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text Column (7 cols on lg) */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B43A32]">
              <span>ABOUT</span>
              <span className="text-[#171717]/30">·</span>
              <span className="text-[#171717]/65">WHAT WORKING TOGETHER FEELS LIKE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#171717] leading-tight">
              HI, I’M AMARA.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#171717]/85 leading-relaxed font-normal">
              <p>
                Working with me feels calm and straightforward. We start with an honest conversation about your business — what you sell, who buys from you, and where your social media feels stuck.
              </p>

              <p>
                I don’t just collect photos and rush to post. I listen first, ask the questions your customers are already thinking, and help you plan what to say and show so you never feel like you are guessing online.
              </p>

              <div className="bg-[#FAF7F2] border border-[#171717]/15 p-5 sm:p-6 space-y-3">
                <p className="font-bold text-[#171717]">
                  You shouldn’t have to wake up every morning wondering what to post.
                </p>
                <p className="text-sm sm:text-base text-[#171717]/90">
                  Your content should have direction. Your page should make sense. And when someone discovers your business, they should quickly understand what you do and how to reach you.
                </p>
              </div>

              <p className="text-base sm:text-lg font-bold text-[#171717] pt-1">
                That’s the kind of social media I want to help you build.
              </p>
            </div>

            <div className="pt-2 flex items-center">
              <button
                type="button"
                onClick={onWorkWithMe}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-4 bg-[#171717] text-white hover:bg-[#B43A32] font-bold text-xs sm:text-sm uppercase tracking-wide transition-colors cursor-pointer"
              >
                <span>WORK WITH ME</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
