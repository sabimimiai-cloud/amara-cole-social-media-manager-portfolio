import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#171717] text-[#FAF7F2] py-14 sm:py-16 border-t border-[#FAF7F2]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#FAF7F2]/10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#FAF7F2]">
              AMARA COLE
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF7F2]/75 tracking-wider font-semibold mt-1.5 uppercase">
              SOCIAL MEDIA MANAGER &amp; CONTENT STRATEGIST
            </p>
            <p className="text-sm sm:text-base text-[#B43A32] font-bold tracking-wide mt-3 uppercase">
              MAKE YOUR BUSINESS EASIER TO NOTICE.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-bold tracking-wider text-[#FAF7F2]/85 uppercase">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="min-h-[44px] flex items-center hover:text-[#B43A32] transition-colors cursor-pointer"
              >
                WORK
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="min-h-[44px] flex items-center hover:text-[#B43A32] transition-colors cursor-pointer"
              >
                SERVICES
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="min-h-[44px] flex items-center hover:text-[#B43A32] transition-colors cursor-pointer"
              >
                ABOUT
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="min-h-[44px] flex items-center hover:text-[#B43A32] transition-colors cursor-pointer"
              >
                CONTACT
              </button>
            </nav>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#B43A32] hover:bg-[#9B2F28] text-white text-xs font-bold uppercase tracking-wide transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>WORK WITH ME</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FAF7F2]/60">
          <p>© Amara Cole. All rights reserved.</p>
          <p className="text-[11px] text-[#FAF7F2]/70 font-medium">
            Concept portfolio created as a demonstration project — fictional brands only.
          </p>
        </div>
      </div>
    </footer>
  );
};
