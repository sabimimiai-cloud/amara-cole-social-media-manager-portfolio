import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#171717]/10 py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]'
          : 'bg-[#FAF7F2] py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single element wordmark */}
        <button
          onClick={() => handleLinkClick('hero')}
          className="text-left font-extrabold tracking-tight text-lg sm:text-xl text-[#171717] hover:text-[#B43A32] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
        >
          AMARA COLE
        </button>

        {/* Zone 2: Navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-wider text-[#171717]/80 uppercase">
          <button
            onClick={() => handleLinkClick('work')}
            className="hover:text-[#B43A32] transition-colors whitespace-nowrap shrink-0 relative py-2 cursor-pointer"
          >
            WORK
          </button>
          <button
            onClick={() => handleLinkClick('services')}
            className="hover:text-[#B43A32] transition-colors whitespace-nowrap shrink-0 relative py-2 cursor-pointer"
          >
            SERVICES
          </button>
          <button
            onClick={() => handleLinkClick('about')}
            className="hover:text-[#B43A32] transition-colors whitespace-nowrap shrink-0 relative py-2 cursor-pointer"
          >
            ABOUT
          </button>
          <button
            onClick={() => handleLinkClick('contact')}
            className="hover:text-[#B43A32] transition-colors whitespace-nowrap shrink-0 relative py-2 cursor-pointer"
          >
            CONTACT
          </button>
        </nav>

        {/* Zone 3: Primary CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#B43A32] hover:bg-[#9B2F28] active:bg-[#9B2F28] uppercase tracking-wide transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
          >
            <span>WORK WITH ME</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-[#171717] hover:text-[#B43A32] focus:outline-none transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-b border-[#171717]/15 px-5 py-5 space-y-3 shadow-lg">
          <div className="flex flex-col font-bold text-sm tracking-wide uppercase text-[#171717]">
            <button
              onClick={() => handleLinkClick('work')}
              className="text-left min-h-[44px] flex items-center border-b border-[#EDE6DC] hover:text-[#B43A32] transition-colors cursor-pointer"
            >
              WORK
            </button>
            <button
              onClick={() => handleLinkClick('services')}
              className="text-left min-h-[44px] flex items-center border-b border-[#EDE6DC] hover:text-[#B43A32] transition-colors cursor-pointer"
            >
              SERVICES
            </button>
            <button
              onClick={() => handleLinkClick('about')}
              className="text-left min-h-[44px] flex items-center border-b border-[#EDE6DC] hover:text-[#B43A32] transition-colors cursor-pointer"
            >
              ABOUT
            </button>
            <button
              onClick={() => handleLinkClick('contact')}
              className="text-left min-h-[44px] flex items-center border-b border-[#EDE6DC] hover:text-[#B43A32] transition-colors cursor-pointer"
            >
              CONTACT
            </button>
          </div>
          <div className="pt-2">
            <button
              onClick={() => handleLinkClick('contact')}
              className="w-full min-h-[48px] py-3.5 text-center text-xs font-extrabold uppercase tracking-wider text-white bg-[#B43A32] hover:bg-[#9B2F28] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>WORK WITH ME</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
