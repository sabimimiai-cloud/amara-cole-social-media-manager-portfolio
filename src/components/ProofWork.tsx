import React from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { Project } from '../types';
import { ProjectMockups } from './ProjectMockups';

interface ProofWorkProps {
  projects: Project[];
  onOpenProject: (project: Project) => void;
}

export const ProofWork: React.FC<ProofWorkProps> = ({ projects, onOpenProject }) => {
  return (
    <section id="work" className="scroll-mt-20 py-16 sm:py-20 lg:py-28 bg-[#EDE6DC] border-t border-[#171717]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 lg:mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#B43A32]">
              <span>SELECTED WORK</span>
              <span className="text-[#171717]/30">·</span>
              <span className="text-[#171717]/65">CONCEPT PROJECTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#171717] leading-tight">
              HERE’S WHAT I CAN DO <br className="hidden sm:inline" />
              FOR A BRAND.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#171717]/80 max-w-md leading-relaxed font-normal">
            These concept projects show how I help different Nigerian businesses turn everyday products and services into clear social media content.
          </p>
        </div>

        {/* 4 Concept Projects Showcases */}
        <div className="space-y-16 lg:space-y-24">
          {projects.map((project) => (
            <article
              key={project.id}
              className="border-t border-[#171717]/15 pt-10 lg:pt-14"
            >
              {/* Project Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                <div className="flex items-baseline gap-3.5 sm:gap-4">
                  <span className="text-3xl sm:text-5xl font-black font-mono text-[#B43A32] shrink-0">
                    {project.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#171717]">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#B43A32] mt-1">
                      {project.headline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] px-3 py-1.5 bg-[#FAF7F2] border border-[#171717]/15 text-[#171717] font-bold tracking-wider uppercase">
                    CONCEPT PROJECT
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#171717] text-white hover:bg-[#B43A32] transition-colors text-xs font-bold tracking-wide uppercase cursor-pointer"
                  >
                    <span>VIEW FULL BREAKDOWN</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Main 2-Column Layout: Concise Strategy Brief (4 cols) + Visual Mockups (8 cols) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
                {/* Left 4 cols: Consolidated Compact Strategy Brief */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="bg-white border border-[#171717]/15 divide-y divide-[#171717]/10">
                    <div className="p-4 sm:p-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B43A32] block mb-1">
                        THE BUSINESS
                      </span>
                      <p className="text-sm text-[#171717]/90 leading-relaxed">
                        {project.theBusiness}
                      </p>
                    </div>

                    <div className="p-4 sm:p-5 bg-[#FAF7F2]">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#171717] block mb-1">
                        THE PROBLEM
                      </span>
                      <p className="text-sm text-[#171717]/90 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-4 sm:p-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B43A32] block mb-2">
                        WHAT I WOULD DO
                      </span>
                      <ul className="space-y-1.5 text-sm text-[#171717]/90">
                        {project.whatIWouldDo.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#B43A32] font-bold shrink-0">›</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 sm:p-5 bg-[#FAF7F2]">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#171717] block mb-2">
                        WHY IT WORKS
                      </span>
                      <ul className="space-y-1.5 text-sm text-[#171717]/85">
                        {project.whyItWorks.map((reason, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-[#B43A32] mt-2 shrink-0" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="w-full min-h-[48px] py-3.5 px-4 bg-[#171717] text-white hover:bg-[#B43A32] transition-colors text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Layers className="w-4 h-4 text-[#B43A32]" />
                    <span>INSPECT STORY SEQUENCE &amp; CAPTION</span>
                  </button>
                </div>

                {/* Right 8 cols: Creative Work Mockups */}
                <div className="lg:col-span-8">
                  <ProjectMockups
                    project={project}
                    onInspectFull={() => onOpenProject(project)}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
