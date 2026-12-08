import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Film, Layers, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects
}) => {
  const [activeTab, setActiveTab] = useState<'strategy' | 'carousel' | 'reel' | 'caption'>('strategy');
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    setActiveTab('strategy');
    setCarouselIndex(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  const { brandIdentity, execution } = project;
  const activeSlide = execution.carouselConcept.slides[carouselIndex] || execution.carouselConcept.slides[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#171717]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white text-[#171717] shadow-2xl border border-[#171717]/20 my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-4 border-b border-[#171717]/10 bg-[#FAF7F2] shrink-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-[#B43A32]">
              PROJECT {project.number}
            </span>
            <span className="text-[#171717]/40">·</span>
            <span className="font-bold text-[#171717]">
              {brandIdentity.brandName}
            </span>
            <span className="text-[11px] px-2 py-0.5 bg-[#EDE6DC] text-[#171717] font-bold tracking-wider uppercase">
              CONCEPT PROJECT — FICTIONAL BRAND
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onSelectProject(prevProject)}
              title="Previous project"
              aria-label="Previous project"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#171717]/70 hover:text-[#171717] hover:bg-[#EDE6DC] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => onSelectProject(nextProject)}
              title="Next project"
              aria-label="Next project"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#171717]/70 hover:text-[#171717] hover:bg-[#EDE6DC] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              title="Close modal"
              aria-label="Close modal"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#171717]/70 hover:text-[#B43A32] hover:bg-[#EDE6DC] transition-colors ml-1 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-6 flex-1 bg-[#FAF7F2]">
          {/* Project Title & Tagline */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B43A32] mb-1">
              {brandIdentity.brandName} ({brandIdentity.handle}) · {brandIdentity.location}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] mb-2">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#171717]/80 font-medium">
              {project.tagline}
            </p>
          </div>

          {/* Project Featured Image Banner */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#EDE6DC] border border-[#171717]/10">
            <img
              src={project.image}
              alt={execution.feedPost.imageAlt}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-3 left-3 bg-[#171717]/90 text-white text-[11px] font-semibold px-2.5 py-1 tracking-wider uppercase">
              CONCEPT PROJECT — FICTIONAL BRAND
            </div>
          </div>

          {/* Interactive Inspection Navigation Tabs */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 border-b border-[#171717]/10 pb-3">
            <button
              onClick={() => setActiveTab('strategy')}
              className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center sm:justify-start gap-2 cursor-pointer ${
                activeTab === 'strategy'
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#EDE6DC] text-[#171717]/80 hover:text-[#171717]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-[#B43A32] shrink-0" />
              <span>STRATEGY &amp; STORIES</span>
            </button>
            <button
              onClick={() => setActiveTab('carousel')}
              className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center sm:justify-start gap-2 cursor-pointer ${
                activeTab === 'carousel'
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#EDE6DC] text-[#171717]/80 hover:text-[#171717]'
              }`}
            >
              <Layers className="w-4 h-4 text-[#B43A32] shrink-0" />
              <span>CAROUSEL ({execution.carouselConcept.slides.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('reel')}
              className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center sm:justify-start gap-2 cursor-pointer ${
                activeTab === 'reel'
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#EDE6DC] text-[#171717]/80 hover:text-[#171717]'
              }`}
            >
              <Film className="w-4 h-4 text-[#B43A32] shrink-0" />
              <span>REEL IDEA</span>
            </button>
            <button
              onClick={() => setActiveTab('caption')}
              className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center sm:justify-start gap-2 cursor-pointer ${
                activeTab === 'caption'
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#EDE6DC] text-[#171717]/80 hover:text-[#171717]'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-[#B43A32] shrink-0" />
              <span>SAMPLE CAPTION</span>
            </button>
          </div>

          {/* TAB 1: STRATEGY & STORY SEQUENCE */}
          {activeTab === 'strategy' && (
            <div className="space-y-5">
              <div className="p-5 bg-white border border-[#171717]/15">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#B43A32] mb-1.5">
                  THE BUSINESS
                </h4>
                <p className="text-sm leading-relaxed text-[#171717]/90">
                  {project.theBusiness}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 bg-[#EDE6DC] border border-[#171717]/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#B43A32] mb-2">
                    THE PROBLEM
                  </h4>
                  <p className="text-sm leading-relaxed text-[#171717]/90">
                    {project.problem}
                  </p>
                </div>
                <div className="p-5 bg-white border border-[#171717]/15">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                    WHAT I WOULD DO
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#171717]/90">
                    {project.whatIWouldDo.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#B43A32] font-bold">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-5 bg-[#E6D2CE]/45 border border-[#171717]/10">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#B43A32] mb-2">
                  WHY IT WORKS
                </h4>
                <ul className="space-y-1.5 text-sm font-medium text-[#171717]">
                  {project.whyItWorks.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[#B43A32] mt-2 shrink-0" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Content Plan */}
              <div className="border border-[#171717]/10 p-5 bg-white">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] mb-4">
                  CONTENT PLAN OVERVIEW
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs font-semibold text-[#171717]/60 block mb-2 uppercase">
                      Content Topics
                    </span>
                    <ul className="space-y-2">
                      {project.contentSystem.pillars.map((pillar, idx) => (
                        <li key={idx} className="text-xs text-[#171717] flex items-start gap-2">
                          <span className="text-[#B43A32] font-bold">›</span>
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-[#171717]/60 block mb-1 uppercase">
                        Posting Rhythm
                      </span>
                      <p className="text-xs font-medium text-[#171717]">
                        {project.contentSystem.cadence}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#171717]/60 block mb-1 uppercase">
                        Formats Used
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.contentSystem.keyFormats.map((fmt, i) => (
                          <span key={i} className="text-xs bg-[#EDE6DC] border border-[#171717]/15 px-2.5 py-1 text-[#171717] font-medium">
                            {fmt}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Story Sequence */}
              <div className="p-5 bg-white border border-[#171717]/10">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] mb-3">
                  STORY SEQUENCE EXAMPLE
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {execution.storyMockup.sequenceSteps.map((story, i) => (
                    <div key={i} className="p-3 bg-[#EDE6DC] border border-[#171717]/10 text-xs text-[#171717]">
                      <div className="text-[10px] font-bold text-[#B43A32] uppercase mb-1">
                        Story 0{i + 1}
                      </div>
                      <p className="leading-snug">{story}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Social Media Creative Samples (when available) */}
              {project.creativeGallery && (
                <div className="p-5 bg-white border border-[#171717]/15 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#B43A32]">
                        {project.creativeGallery.heading}
                      </h4>
                      <p className="text-xs text-[#171717]/75 mt-0.5">
                        {project.creativeGallery.subtitle}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#171717]/65">
                      CONCEPT PROJECT
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {project.creativeGallery.items.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#FAF7F2] border border-[#171717]/15 overflow-hidden flex flex-col"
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
                        <div className="p-2.5 bg-white border-t border-[#171717]/10">
                          <p className="text-[11px] font-extrabold text-[#171717] truncate">
                            {item.title}
                          </p>
                          <p className="text-[10px] font-semibold text-[#B43A32] uppercase tracking-wider">
                            {item.format}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: CAROUSEL SLIDES */}
          {activeTab === 'carousel' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-[#171717]">
                    {execution.carouselConcept.title}
                  </h4>
                  <p className="text-xs text-[#171717]/65">
                    Tap arrows to preview every slide for {brandIdentity.brandName}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCarouselIndex((prev) => Math.max(0, prev - 1))}
                    disabled={carouselIndex === 0}
                    aria-label="Previous slide"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#171717]/20 bg-white disabled:opacity-30 hover:bg-[#EDE6DC] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold text-[#171717] px-2 tabular-nums">
                    {carouselIndex + 1} / {execution.carouselConcept.slides.length}
                  </span>
                  <button
                    onClick={() =>
                      setCarouselIndex((prev) =>
                        Math.min(execution.carouselConcept.slides.length - 1, prev + 1)
                      )
                    }
                    disabled={carouselIndex === execution.carouselConcept.slides.length - 1}
                    aria-label="Next slide"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#171717]/20 bg-white disabled:opacity-30 hover:bg-[#EDE6DC] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Brand-styled Slide Display Container */}
              <div
                className="relative aspect-square max-w-md mx-auto p-7 sm:p-10 flex flex-col justify-between shadow-lg border border-[#171717]/20"
                style={{
                  backgroundColor: brandIdentity.primaryBg,
                  color: brandIdentity.textOnPrimary
                }}
              >
                <div className="flex items-center justify-between text-xs opacity-80 border-b border-white/15 pb-3">
                  <span className="font-bold tracking-wider uppercase">
                    {brandIdentity.brandName}
                  </span>
                  <span className="font-mono font-bold">
                    0{activeSlide.slideNumber}
                  </span>
                </div>

                <div className="my-auto py-6">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-4 leading-snug">
                    {activeSlide.heading}
                  </h3>
                  <p className="text-sm sm:text-base opacity-90 leading-relaxed">
                    {activeSlide.subtext}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] opacity-75 pt-3 border-t border-white/15">
                  <span>{brandIdentity.handle}</span>
                  <span>SWIPE TO CONTINUE</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: REEL CONCEPT */}
          {activeTab === 'reel' && (
            <div className="p-5 sm:p-6 bg-[#EDE6DC] border border-[#171717]/10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B43A32]">
                <Play className="w-4 h-4 fill-current" />
                <span>REEL CONCEPT — {brandIdentity.brandName.toUpperCase()}</span>
              </div>
              <div className="space-y-4 text-xs sm:text-sm text-[#171717]">
                <div className="p-4 bg-white border border-[#171717]/10">
                  <span className="font-bold uppercase tracking-wider text-[#171717]/60 block mb-1">
                    Opening Hook
                  </span>
                  <p className="font-bold text-[#171717] text-base">
                    "{execution.reelMockup.hook}"
                  </p>
                </div>
                <div className="p-4 bg-white border border-[#171717]/10">
                  <span className="font-bold uppercase tracking-wider text-[#171717]/60 block mb-1">
                    What Happens in the Video
                  </span>
                  <p>{execution.reelMockup.visualAction}</p>
                </div>
                <div className="p-4 bg-white border border-[#171717]/10">
                  <span className="font-bold uppercase tracking-wider text-[#171717]/60 block mb-1">
                    Caption &amp; Call to Action
                  </span>
                  <p className="mb-2">{execution.reelMockup.captionNote}</p>
                  <p className="font-bold text-[#B43A32]">CTA: {execution.reelMockup.cta}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SAMPLE CAPTION */}
          {activeTab === 'caption' && (
            <div className="p-5 sm:p-6 bg-white border border-[#171717]/15 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#171717]/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B43A32]">
                  SAMPLE POST CAPTION
                </span>
                <span className="text-xs text-[#171717]/60 font-medium">{brandIdentity.handle}</span>
              </div>
              <div>
                <h4 className="text-base font-bold text-[#171717] mb-3">
                  {execution.heroCaption.headline}
                </h4>
                <p className="text-sm text-[#171717]/85 leading-relaxed mb-4">
                  {execution.heroCaption.body}
                </p>
                <div className="p-3 bg-[#EDE6DC] text-xs font-semibold text-[#171717] mb-4">
                  Call to action: {execution.heroCaption.callToAction}
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-[#171717]/65 font-medium">
                  {execution.heroCaption.hashtags.map((h, i) => (
                    <span key={i}>{h}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CONCEPT OUTCOME */}
          <div className="border-t border-[#171717]/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-bold uppercase tracking-wider text-[#171717] block">
                GOAL OF THIS CONCEPT
              </span>
              <p className="text-[#171717]/80 mt-0.5">
                {project.outcome}
              </p>
            </div>
            <span className="text-[11px] text-[#171717]/55 self-start sm:self-auto">
              Fictional brand concept — no real client metrics claimed.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
