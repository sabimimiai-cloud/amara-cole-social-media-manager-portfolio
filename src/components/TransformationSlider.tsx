import React, { useState, useRef, useCallback } from 'react';
import { ArrowLeftRight, Check } from 'lucide-react';

import iluBeforeJollofImg from '../assets/images/ilu_before_jollof_basic_1796714094945.jpg';
import iluBeforeNewMonthImg from '../assets/images/ilu_before_new_month_generic_1796714093702.jpg';
import iluBeforeChickenImg from '../assets/images/ilu_before_chicken_random_1796714095381.jpg';

import iluAfterJollofImg from '../assets/images/ilu_jollof_chicken_1796690383028.jpg';
import iluAfterNewMonthImg from '../assets/images/ilu_happy_new_month_1796690382224.jpg';
import iluAfterWeekendImg from '../assets/images/ilu_weekend_special_1796690383826.jpg';
import iluAfterOrderImg from '../assets/images/ilu_order_enjoy_1796690383999.jpg';

const BEFORE_CREATIVES = [
  {
    id: 'before-jollof',
    tag: 'BASIC FOOD POST',
    title: 'Jollof & Chicken',
    image: iluBeforeJollofImg,
    alt: 'Casual photo of Nigerian jollof rice and chicken on a white plate with plain overlay text Jollof & Chicken Available',
    note: 'Everyday snapshot with plain overlay text and no brand identity.',
    cardStyle: 'bg-[#FFFDF5] border-[#D8CEA8]',
    tagStyle: 'text-[#6B5B28] bg-[#F3EBD0]'
  },
  {
    id: 'before-new-month',
    tag: 'GENERIC FLYER',
    title: 'Happy New Month',
    image: iluBeforeNewMonthImg,
    alt: 'Generic blue and gold Happy New Month template graphic with no restaurant branding or food photo',
    note: 'Off-brand stock greeting template unrelated to food or dining.',
    cardStyle: 'bg-[#F4F7FB] border-[#C1CEDF]',
    tagStyle: 'text-[#2B4C7E] bg-[#E2EAF5]'
  },
  {
    id: 'before-chicken',
    tag: 'RANDOM PHOTO',
    title: 'Unlabelled Kitchen Photo',
    image: iluBeforeChickenImg,
    alt: 'Unstyled kitchen snapshot of grilled chicken in a foil tray with no text or promotional message',
    note: 'Uncaptioned tray photo with no context, headline, or call to action.',
    cardStyle: 'bg-[#F6F6F6] border-[#CCCCCC]',
    tagStyle: 'text-[#555555] bg-[#E5E5E5]'
  }
];

const AFTER_CREATIVES = [
  {
    id: 'after-jollof',
    tag: 'SIGNATURE DISH',
    title: 'JOLLOF & CHICKEN',
    image: iluAfterJollofImg,
    alt: 'Ilu Kitchen promotional food post featuring smoky Nigerian jollof rice, grilled chicken, and fried plantain with headline JOLLOF & CHICKEN',
    note: 'Appetising close-up food photography with clean promotional layout.'
  },
  {
    id: 'after-new-month',
    tag: 'BRAND GRAPHIC',
    title: 'HAPPY NEW MONTH',
    image: iluAfterNewMonthImg,
    alt: 'Ilu Kitchen premium deep burgundy and warm cream Happy New Month graphic with subtle gold frame',
    note: 'Deep burgundy and warm cream restaurant graphic with clean typography.'
  },
  {
    id: 'after-weekend',
    tag: 'WEEKEND PROMO',
    title: 'WEEKEND SPECIAL',
    image: iluAfterWeekendImg,
    alt: 'Ilu Kitchen Weekend Special plated Nigerian rice, grilled chicken, suya prawns, and plantain promotion',
    note: 'Plated weekend meal promotion with clear headline and zero clutter.'
  },
  {
    id: 'after-order',
    tag: 'DELIVERY & TAKEAWAY',
    title: 'ORDER & ENJOY',
    image: iluAfterOrderImg,
    alt: 'Ilu Kitchen branded kraft carrier bag and takeaway food containers with headline ORDER & ENJOY',
    note: 'Branded Ilu Kitchen paper bag and meal boxes built to drive orders.'
  }
];

export const TransformationSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(0);
  const [mobileView, setMobileView] = useState<'before' | 'after'>('after');
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartXRef = useRef<number | null>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clamped = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartXRef.current === null) return;
    if (Math.abs(e.clientX - dragStartXRef.current) > 6) {
      handleMove(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    dragStartXRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const renderAfterCard = () => (
    <div className="p-5 sm:p-8 lg:p-10 bg-white flex flex-col justify-between h-full">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#B43A32] shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#B43A32]">
              AFTER: COORDINATED BRAND &amp; CLEAR DIRECTION
            </span>
          </div>
          <span className="text-xs text-[#171717]/65 font-semibold">
            Concept Project · Improved Presentation
          </span>
        </div>

        {/* Same Fictional Business Identity: Ilu Kitchen */}
        <div className="bg-[#FAF7F2] border border-[#171717]/15 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-[#2C1D18] text-[#FAF3EA] flex items-center justify-center font-extrabold text-base tracking-wider border-2 border-[#B43A32] shrink-0">
                IK
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-[#171717] text-base sm:text-lg">
                    Ilu Kitchen
                  </span>
                  <span className="text-xs font-bold text-[#B43A32]">
                    @ilukitchen.vi
                  </span>
                </div>
                <p className="text-xs text-[#171717]/75 font-medium mt-0.5">
                  Nigerian Restaurant · Victoria Island, Lagos
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 bg-[#B43A32] text-white text-xs font-bold">
                ORDER / BOOK TABLE
              </span>
              <span className="px-3 py-1.5 border border-[#171717]/20 text-[#171717] text-xs font-semibold bg-white">
                VIEW MENU
              </span>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-[#171717]/90 space-y-1 font-medium bg-white p-3.5 border border-[#171717]/10">
            <p>Woodfire Nigerian dishes, weekend dining &amp; Lagos Island delivery.</p>
            <p>Open Tue–Sun, 12 PM – 10 PM · Victoria Island, Lagos.</p>
            <p className="text-[#B43A32] font-bold underline pt-1">
              order.ilukitchen.ng (Example link)
            </p>
          </div>
        </div>

        {/* AFTER Creative Gallery: 4 Cohesive Branded Creatives */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#B43A32]">
              COORDINATED SOCIAL MEDIA CREATIVES (4 POSTS)
            </span>
            <span className="text-[11px] font-semibold text-[#171717]/65">
              Consistent typography, food styling &amp; brand colours
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {AFTER_CREATIVES.map((item) => (
              <figure
                key={item.id}
                className="bg-[#FAF7F2] border border-[#171717]/15 overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#2C1D18]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="p-2.5 sm:p-3 bg-white border-t border-[#171717]/10 space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B43A32] block">
                      {item.tag}
                    </span>
                    <p className="text-xs font-extrabold text-[#171717] leading-snug mt-0.5">
                      {item.title}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#171717]/75 leading-snug">
                    {item.note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Clear Outcomes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-[#FAF7F2] border border-[#171717]/10">
            <div className="text-[10px] font-bold text-[#B43A32] uppercase mb-0.5">CLEAR BIO</div>
            <p className="font-bold text-[#171717]">Immediate clarity.</p>
            <p className="text-[11px] text-[#171717]/75">Location, hours &amp; food style upfront</p>
          </div>
          <div className="p-3 bg-[#FAF7F2] border border-[#171717]/10">
            <div className="text-[10px] font-bold text-[#B43A32] uppercase mb-0.5">VISUAL LOOK</div>
            <p className="font-bold text-[#171717]">Consistent identity.</p>
            <p className="text-[11px] text-[#171717]/75">Cohesive warm colours &amp; clean typography</p>
          </div>
          <div className="p-3 bg-[#FAF7F2] border border-[#171717]/10">
            <div className="text-[10px] font-bold text-[#B43A32] uppercase mb-0.5">CONTENT MIX</div>
            <p className="font-bold text-[#171717]">Purposeful posts.</p>
            <p className="text-[11px] text-[#171717]/75">Signature dishes, specials &amp; takeaway</p>
          </div>
          <div className="p-3 bg-[#FAF7F2] border border-[#171717]/10">
            <div className="text-[10px] font-bold text-[#B43A32] uppercase mb-0.5">NEXT STEP</div>
            <p className="font-bold text-[#171717]">Easy to order.</p>
            <p className="text-[11px] text-[#171717]/75">Direct menu &amp; table reservation action</p>
          </div>
        </div>
      </div>

      <div className="pt-4 mt-5 border-t border-[#171717]/10 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs font-bold text-[#171717]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="flex items-center gap-1.5 text-[#B43A32]">
            <Check className="w-3.5 h-3.5 shrink-0" /> Clear message
          </span>
          <span className="flex items-center gap-1.5 text-[#B43A32]">
            <Check className="w-3.5 h-3.5 shrink-0" /> Consistent visual style
          </span>
          <span className="flex items-center gap-1.5 text-[#B43A32]">
            <Check className="w-3.5 h-3.5 shrink-0" /> Branded food creatives
          </span>
          <span className="flex items-center gap-1.5 text-[#B43A32]">
            <Check className="w-3.5 h-3.5 shrink-0" /> Clear way to order
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#171717]/60">
          Fictional concept demonstration
        </span>
      </div>
    </div>
  );

  const renderBeforeCard = () => (
    <div className="p-5 sm:p-8 lg:p-10 bg-[#EAE6E0] flex flex-col justify-between h-full">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/15 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#666666] shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#555555]">
              BEFORE: NO CLEAR VISUAL DIRECTION
            </span>
          </div>
          <span className="text-xs text-[#555555] font-semibold">
            Concept Project · Original Presentation
          </span>
        </div>

        {/* Same Fictional Business Identity: Ilu Kitchen */}
        <div className="bg-white border border-[#BDB8B0] p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-[#2C1D18] text-[#FAF3EA] flex items-center justify-center font-extrabold text-base tracking-wider border-2 border-[#999999] shrink-0">
                IK
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-[#171717] text-base sm:text-lg">
                    Ilu Kitchen
                  </span>
                  <span className="text-xs font-semibold text-[#666666]">
                    @ilukitchen.vi
                  </span>
                </div>
                <p className="text-xs text-[#666666] font-medium mt-0.5">
                  Nigerian Restaurant · Victoria Island, Lagos
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 bg-[#888888] text-white text-xs font-medium">
                FOLLOW
              </span>
              <span className="px-3 py-1.5 border border-[#CCCCCC] text-xs text-[#666666]">
                MESSAGE
              </span>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-[#444444] space-y-1 bg-[#F7F7F7] p-3.5 border border-[#DCDCDC]">
            <p>Best food in Lagos!! Good food, woodfire dishes &amp; delivery.</p>
            <p>DM FOR PRICES, MENU AND LOCATION 📩</p>
            <p className="text-[#777777] pt-1">
              (No opening hours, no menu guide, no direct order link)
            </p>
          </div>
        </div>

        {/* BEFORE Creative Gallery: 3 Uncoordinated Posts */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#555555]">
              INCONSISTENT SOCIAL FEED (3 SAMPLE POSTS)
            </span>
            <span className="text-[11px] font-medium text-[#666666]">
              Mismatched fonts, off-brand flyer &amp; unstyled snapshots
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {BEFORE_CREATIVES.map((item) => (
              <figure
                key={item.id}
                className={`border overflow-hidden flex flex-col justify-between ${item.cardStyle}`}
              >
                <div className="aspect-square w-full overflow-hidden bg-[#DCDCDC]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="p-2.5 sm:p-3 bg-white border-t border-[#D5D5D5] space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <span
                      className={`inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 mb-1 ${item.tagStyle}`}
                    >
                      {item.tag}
                    </span>
                    <p className="text-xs font-bold text-[#333333] leading-snug">
                      {item.title}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#666666] leading-snug">
                    {item.note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Before Problems */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-[#555555]">
          <div className="p-3 bg-white border border-[#D5D5D5]">
            <div className="text-[10px] font-mono text-[#777777] mb-0.5">ISSUE 01</div>
            <p className="font-bold text-[#333333]">Unclear bio.</p>
            <p className="text-[11px] text-[#666666]">Visitors still have to ask hours &amp; menu</p>
          </div>
          <div className="p-3 bg-white border border-[#D5D5D5]">
            <div className="text-[10px] font-mono text-[#777777] mb-0.5">ISSUE 02</div>
            <p className="font-bold text-[#333333]">Weak visual look.</p>
            <p className="text-[11px] text-[#666666]">Clashing templates &amp; inconsistent grid</p>
          </div>
          <div className="p-3 bg-white border border-[#D5D5D5]">
            <div className="text-[10px] font-mono text-[#777777] mb-0.5">ISSUE 03</div>
            <p className="font-bold text-[#333333]">No direction.</p>
            <p className="text-[11px] text-[#666666]">Random posts without a clear goal</p>
          </div>
          <div className="p-3 bg-white border border-[#D5D5D5]">
            <div className="text-[10px] font-mono text-[#777777] mb-0.5">ISSUE 04</div>
            <p className="font-bold text-[#333333]">Weak CTA.</p>
            <p className="text-[11px] text-[#666666]">"DM for price" slows down hungry buyers</p>
          </div>
        </div>
      </div>

      <div className="pt-4 mt-5 border-t border-[#CCCCCC] flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs font-semibold text-[#555555]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>✕ Unclear bio</span>
          <span>✕ Inconsistent visuals</span>
          <span>✕ Random topics</span>
          <span>✕ Hard to order</span>
        </div>
        <span className="text-[11px] font-medium text-[#666666]">
          Fictional concept demonstration
        </span>
      </div>
    </div>
  );

  const showDivider = sliderPosition > 2 && sliderPosition < 98;

  return (
    <section id="transformation" className="scroll-mt-20 py-16 sm:py-20 lg:py-28 bg-[#E6D2CE] border-t border-[#171717]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#B43A32]">
            <span>BEFORE &amp; AFTER</span>
            <span className="text-[#171717]/30">·</span>
            <span className="text-[#171717]/65">SAME BUSINESS, BETTER STRATEGY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#171717] mb-4">
            YOUR PAGE DOESN’T NEED MORE POSTS. <br />
            IT NEEDS MORE DIRECTION.
          </h2>
          <p className="text-base sm:text-lg text-[#171717]/85 leading-relaxed font-normal">
            Compare how the exact same fictional restaurant — <strong>Ilu Kitchen (@ilukitchen.vi)</strong> — looks before and after cleaning up its bio, visuals, and content direction.
          </p>
        </div>

        {/* MOBILE VIEW (< md): Clean Full-Width Switcher */}
        <div className="md:hidden space-y-4">
          <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Before and after comparison">
            <button
              type="button"
              role="tab"
              aria-selected={mobileView === 'before'}
              onClick={() => setMobileView('before')}
              className={`min-h-[48px] px-4 py-3 text-xs font-extrabold uppercase tracking-wider border transition-colors cursor-pointer ${
                mobileView === 'before'
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'bg-white text-[#171717] border-[#171717]/20'
              }`}
            >
              BEFORE
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileView === 'after'}
              onClick={() => setMobileView('after')}
              className={`min-h-[48px] px-4 py-3 text-xs font-extrabold uppercase tracking-wider border transition-colors cursor-pointer ${
                mobileView === 'after'
                  ? 'bg-[#B43A32] text-white border-[#B43A32]'
                  : 'bg-white text-[#171717] border-[#171717]/20'
              }`}
            >
              AFTER
            </button>
          </div>

          <div className="border border-[#171717]/15 shadow-lg overflow-hidden">
            {mobileView === 'before' ? renderBeforeCard() : renderAfterCard()}
          </div>
        </div>

        {/* DESKTOP / TABLET VIEW (>= md): Interactive Comparison Controls + Split Slider */}
        <div className="hidden md:block">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Desktop before and after comparison">
              <span className="text-xs font-bold text-[#171717]/70 mr-2 uppercase tracking-wide">
                View comparison:
              </span>
              <button
                type="button"
                role="tab"
                aria-selected={sliderPosition > 75}
                onClick={() => setSliderPosition(100)}
                className={`min-h-[40px] px-4 py-2 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                  sliderPosition > 75
                    ? 'bg-[#171717] text-white'
                    : 'bg-white/85 text-[#171717]/80 hover:bg-white'
                }`}
              >
                BEFORE
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={sliderPosition < 25}
                onClick={() => setSliderPosition(0)}
                className={`min-h-[40px] px-4 py-2 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                  sliderPosition < 25
                    ? 'bg-[#B43A32] text-white'
                    : 'bg-white/85 text-[#171717]/80 hover:bg-white'
                }`}
              >
                AFTER
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={sliderPosition >= 25 && sliderPosition <= 75}
                onClick={() => setSliderPosition(50)}
                className={`min-h-[40px] px-4 py-2 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                  sliderPosition >= 25 && sliderPosition <= 75
                    ? 'bg-[#171717] text-white'
                    : 'bg-white/85 text-[#171717]/80 hover:bg-white'
                }`}
              >
                SPLIT 50/50
              </button>
            </div>
            <span className="text-xs font-semibold text-[#171717]/70">
              Click BEFORE or AFTER to inspect each full page, or drag in Split view
            </span>
          </div>

          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative grid grid-cols-1 select-none overflow-hidden border border-[#171717]/15 shadow-xl bg-white touch-none ${
              showDivider ? 'cursor-ew-resize' : ''
            }`}
          >
            {/* AFTER LAYER */}
            <div className="col-start-1 row-start-1">
              {renderAfterCard()}
            </div>

            {/* BEFORE LAYER (Clipped horizontally on top) */}
            <div
              className={`col-start-1 row-start-1 ${
                isDragging ? '' : 'transition-[clip-path] duration-300 ease-out'
              }`}
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              {renderBeforeCard()}
            </div>

            {/* Draggable Divider Handle (only shown in split comparison mode) */}
            {showDivider && (
              <div
                className="absolute top-0 bottom-0 w-1 bg-[#171717] -translate-x-1/2 cursor-ew-resize flex items-center justify-center shadow-2xl z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-9 h-9 bg-[#B43A32] text-white flex items-center justify-center shadow-lg border border-white">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
