import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Bookmark, Heart, MessageCircle, Send } from 'lucide-react';
import { Project } from '../types';

interface ProjectMockupsProps {
  project: Project;
  onInspectFull: () => void;
}

export const ProjectMockups: React.FC<ProjectMockupsProps> = ({ project, onInspectFull }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const { brandIdentity, execution } = project;
  const slides = execution.carouselConcept.slides;
  const activeSlide = slides[slideIdx] || slides[0];

  // Make each project visually distinctive and matched to its industry
  const isPersonalBrand = project.id === 'personal-brand';
  const isBeautyBrand = project.id === 'nigerian-beauty-brand';
  const isServiceBrand = project.id === 'lagos-service-business';

  const feedCard = (
    <div className="bg-white border border-[#171717]/15 flex flex-col justify-between shadow-xs overflow-hidden">
      <div>
        <div className="px-4 py-3 border-b border-[#171717]/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0"
              style={{
                backgroundColor: brandIdentity.primaryBg,
                color: brandIdentity.textOnPrimary
              }}
            >
              {brandIdentity.monogram}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#171717] truncate">{brandIdentity.handle}</p>
              <p className="text-[10px] text-[#171717]/60 truncate">{brandIdentity.location}</p>
            </div>
          </div>
          <span
            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 shrink-0"
            style={{
              backgroundColor: brandIdentity.secondaryBg,
              color: brandIdentity.primaryBg
            }}
          >
            {execution.feedPost.tag}
          </span>
        </div>

        <div
          onClick={onInspectFull}
          className={`relative overflow-hidden bg-[#EDE6DC] cursor-pointer group ${
            isBeautyBrand ? 'aspect-[1/1]' : 'aspect-[4/3]'
          }`}
        >
          <img
            src={project.image}
            alt={execution.feedPost.imageAlt}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="px-4 pt-3 pb-1 flex items-center justify-between text-[#171717]/70">
          <div className="flex items-center gap-3.5" aria-hidden="true">
            <Heart className="w-4 h-4" />
            <MessageCircle className="w-4 h-4" />
            <Send className="w-4 h-4" />
          </div>
          <Bookmark className="w-4 h-4" aria-hidden="true" />
        </div>

        <div className="px-4 pb-4 pt-1.5 space-y-1.5">
          <h4 className="text-sm font-extrabold text-[#171717] leading-snug">
            {execution.feedPost.headline}
          </h4>
          <p className="text-xs text-[#171717]/80 leading-relaxed">
            {execution.feedPost.caption}
          </p>
        </div>
      </div>

      <div
        className="px-4 py-2.5 border-t border-[#171717]/10 text-xs font-bold"
        style={{
          backgroundColor: brandIdentity.secondaryBg,
          color: brandIdentity.primaryBg
        }}
      >
        CTA: {execution.feedPost.cta}
      </div>
    </div>
  );

  const carouselCard = (
    <div className="bg-white border border-[#171717]/15 flex flex-col justify-between shadow-xs overflow-hidden">
      <div>
        <div className="px-4 py-3 border-b border-[#171717]/10 flex items-center justify-between gap-2">
          <span
            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5"
            style={{
              backgroundColor: brandIdentity.secondaryBg,
              color: brandIdentity.primaryBg
            }}
          >
            {execution.carouselConcept.tag}
          </span>
          <span className="text-xs font-bold text-[#171717]/65 tabular-nums">
            Slide {slideIdx + 1} / {slides.length}
          </span>
        </div>

        {/* Distinct slide canvas style per industry */}
        <div
          className="p-6 sm:p-7 min-h-[240px] flex flex-col justify-between transition-colors"
          style={
            isBeautyBrand
              ? {
                  backgroundColor: brandIdentity.secondaryBg,
                  color: '#171717',
                  borderBottom: `3px solid ${brandIdentity.accentColor}`
                }
              : isServiceBrand
              ? {
                  backgroundColor: '#FFFFFF',
                  color: '#171717',
                  borderTop: `4px solid ${brandIdentity.primaryBg}`,
                  borderBottom: '1px solid rgba(23,23,23,0.1)'
                }
              : {
                  backgroundColor: brandIdentity.primaryBg,
                  color: brandIdentity.textOnPrimary
                }
          }
        >
          <div
            className={`flex items-center justify-between text-[11px] pb-2.5 border-b ${
              isBeautyBrand || isServiceBrand
                ? 'border-[#171717]/15 text-[#171717]/70'
                : 'border-white/15 opacity-80'
            }`}
          >
            <span className="font-bold tracking-wider uppercase">{brandIdentity.brandName}</span>
            <span className="font-mono font-bold">0{activeSlide.slideNumber}</span>
          </div>

          <div className="my-auto py-5 space-y-2.5">
            <h4 className="text-lg sm:text-xl font-extrabold leading-snug">
              {activeSlide.heading}
            </h4>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                isBeautyBrand || isServiceBrand ? 'text-[#171717]/80' : 'opacity-90'
              }`}
            >
              {activeSlide.subtext}
            </p>
          </div>

          <div
            className={`flex items-center justify-between gap-2 pt-2.5 border-t text-[11px] ${
              isBeautyBrand || isServiceBrand
                ? 'border-[#171717]/15 text-[#171717]/65'
                : 'border-white/15'
            }`}
          >
            <span>{brandIdentity.handle}</span>
            <div className="flex items-center gap-1">
              {slides.map((s, i) => (
                <button
                  key={s.slideNumber}
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  aria-label={`View slide ${i + 1}`}
                  className="p-1 cursor-pointer"
                >
                  <span
                    className="block h-1.5 transition-all"
                    style={{
                      width: i === slideIdx ? '16px' : '6px',
                      backgroundColor:
                        i === slideIdx
                          ? brandIdentity.accentColor
                          : isBeautyBrand || isServiceBrand
                          ? 'rgba(23,23,23,0.2)'
                          : 'rgba(255,255,255,0.35)'
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 bg-[#FAF7F2] border-t border-[#171717]/10 flex items-center justify-between gap-3">
        <p className="text-xs text-[#171717]/75 leading-snug">
          {execution.carouselConcept.captionNote}
        </p>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setSlideIdx((prev) => Math.max(0, prev - 1))}
            disabled={slideIdx === 0}
            aria-label="Previous carousel slide"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center border border-[#171717]/20 bg-white text-[#171717] disabled:opacity-35 hover:bg-[#EDE6DC] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIdx((prev) => Math.min(slides.length - 1, prev + 1))}
            disabled={slideIdx === slides.length - 1}
            aria-label="Next carousel slide"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center border border-[#171717]/20 bg-white text-[#171717] disabled:opacity-35 hover:bg-[#EDE6DC] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  const reelCard = (
    <div className="bg-white border border-[#171717]/15 flex flex-col justify-between shadow-xs overflow-hidden">
      <div className="px-4 py-3 border-b border-[#171717]/10 flex items-center justify-between gap-2">
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5"
          style={{
            backgroundColor: brandIdentity.secondaryBg,
            color: brandIdentity.primaryBg
          }}
        >
          {execution.reelMockup.tag}
        </span>
        <span className="text-xs font-mono font-semibold text-[#171717]/65">
          Reel · {execution.reelMockup.duration}
        </span>
      </div>

      <div className="relative aspect-[16/11] overflow-hidden bg-[#171717]">
        <img
          src={project.image}
          alt={`${brandIdentity.brandName} Reel cover`}
          className="w-full h-full object-cover object-top opacity-60"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/95 via-[#171717]/55 to-[#171717]/30 p-5 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-black/50 px-2 py-1">
              {brandIdentity.handle}
            </span>
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center text-white"
              style={{ backgroundColor: brandIdentity.accentColor }}
              aria-hidden="true"
            >
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-extrabold leading-snug">
              “{execution.reelMockup.coverTitle}”
            </h4>
            <p className="text-xs text-white/85 leading-snug">
              {execution.reelMockup.coverSubtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-2 bg-white">
        <p className="text-xs text-[#171717]/80 leading-relaxed">
          <strong className="text-[#171717]">Concept:</strong> {execution.reelMockup.visualAction}
        </p>
        <p className="text-xs font-bold" style={{ color: brandIdentity.accentColor }}>
          CTA: {execution.reelMockup.cta}
        </p>
      </div>
    </div>
  );

  const storyAndActionCards = (
    <div className="flex flex-col gap-4 justify-between">
      <div
        className="p-5 border border-[#171717]/15 flex flex-col justify-between gap-4 flex-1"
        style={{
          backgroundColor: brandIdentity.secondaryBg,
          color: '#171717'
        }}
      >
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
            <span className="h-1" style={{ backgroundColor: brandIdentity.accentColor }} />
            <span className="h-1" style={{ backgroundColor: brandIdentity.accentColor }} />
            <span className="h-1 bg-[#171717]/20" />
            <span className="h-1 bg-[#171717]/20" />
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#171717]/75">
              {execution.storyMockup.tag}
            </span>
            <span className="text-[11px] font-semibold text-[#171717]/65">
              {brandIdentity.handle}
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-extrabold text-[#171717] leading-snug">
            {execution.storyMockup.headline}
          </h4>
          <p className="text-xs sm:text-sm text-[#171717]/85 leading-relaxed">
            {execution.storyMockup.body}
          </p>
        </div>

        <div
          className="py-2.5 px-4 text-center text-xs font-extrabold uppercase tracking-wider"
          style={{
            backgroundColor: brandIdentity.primaryBg,
            color: brandIdentity.textOnPrimary
          }}
        >
          {execution.storyMockup.stickerLabel}
        </div>
      </div>

      <div className="p-4 bg-white border border-[#171717]/15 space-y-2">
        <span
          className="text-[10px] font-bold uppercase tracking-wider block"
          style={{ color: brandIdentity.accentColor }}
        >
          {execution.howToActPost.tag}
        </span>
        <h4 className="text-sm font-extrabold text-[#171717]">
          {execution.howToActPost.headline}
        </h4>
        <ul className="space-y-1 text-xs text-[#171717]/85">
          {execution.howToActPost.points.map((pt, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="font-bold" style={{ color: brandIdentity.accentColor }}>›</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs font-bold text-[#171717] pt-1 border-t border-[#171717]/10">
          {execution.howToActPost.cta}
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Brand Identity Bar */}
      <div
        className="p-4 border border-[#171717]/15 flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: brandIdentity.secondaryBg }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-xs tracking-wider shrink-0"
            style={{
              backgroundColor: brandIdentity.primaryBg,
              color: brandIdentity.textOnPrimary,
              border: `2px solid ${brandIdentity.accentColor}`
            }}
          >
            {brandIdentity.monogram}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="font-extrabold text-sm text-[#171717] truncate">
                {brandIdentity.brandName}
              </span>
              <span className="text-xs font-semibold text-[#171717]/65">
                {brandIdentity.handle}
              </span>
            </div>
            <p className="text-xs text-[#171717]/70">
              {brandIdentity.businessType} · {brandIdentity.location}
            </p>
          </div>
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#171717]/70">
          CONCEPT PROJECT
        </span>
      </div>

      {/* Industry-tailored ordering of visual mockups */}
      {isPersonalBrand ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {reelCard}
            {carouselCard}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {feedCard}
            {storyAndActionCards}
          </div>
        </>
      ) : isServiceBrand ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {carouselCard}
            {feedCard}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {storyAndActionCards}
            {reelCard}
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {feedCard}
            {carouselCard}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {reelCard}
            {storyAndActionCards}
          </div>
        </>
      )}

      {project.creativeGallery && (
        <div className="bg-white border border-[#171717]/15 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/10 pb-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B43A32] block">
                {project.creativeGallery.heading}
              </span>
              <p className="text-xs text-[#171717]/75 mt-0.5">
                {project.creativeGallery.subtitle}
              </p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-[#FAF7F2] border border-[#171717]/15 text-[#171717]/75 shrink-0">
              CONCEPT BRAND · {brandIdentity.handle}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.creativeGallery.items.map((item) => (
              <figure
                key={item.id}
                className="bg-[#FAF7F2] border border-[#171717]/15 overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#EDE6DC]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="p-3.5 bg-white border-t border-[#171717]/10 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#171717] tracking-tight">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B43A32] shrink-0">
                      {item.format}
                    </span>
                  </div>
                  <p className="text-xs text-[#171717]/75 leading-snug">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
