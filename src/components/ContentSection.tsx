import React, { useState } from 'react';
import { StrategyCategory } from '../types';

export const ContentSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<StrategyCategory['id']>('get-noticed');

  const pillars: StrategyCategory[] = [
    {
      id: 'get-noticed',
      title: 'GET NOTICED',
      shortDescription: 'Help new people discover the business.',
      whyItMatters:
        'Speaks directly to things people care about or deal with every day so new customers stop scrolling and pay attention.',
      nigerianExamples: [
        {
          businessType: 'Lagos Restaurant',
          format: 'Short Video / Reel',
          hook: '“Your Friday night plans just got sorted.”',
          captionSnippet:
            'Showing hot grilled prawns and smoky jollof right off the flame so hungry Lagosians share it with friends.'
        },
        {
          businessType: 'Nigerian Business Consultant',
          format: 'Carousel Post',
          hook: '“3 mistakes that make business owners struggle with content.”',
          captionSnippet:
            'Calling out everyday frustrations that small business owners in Nigeria recognise immediately.'
        }
      ]
    },
    {
      id: 'build-trust',
      title: 'BUILD TRUST',
      shortDescription:
        'Show people who you are, what you do and why they can trust your business.',
      whyItMatters:
        'Removes doubt by showing the real people, care, and standards behind your product or service.',
      nigerianExamples: [
        {
          businessType: 'Lagos Catering or Fashion Brand',
          format: 'Behind-the-Scenes Story',
          hook: '“Here is what goes into preparing an order before dispatch.”',
          captionSnippet:
            'Showing clean preparation, careful packaging, and how customer orders are checked before riders leave.'
        },
        {
          businessType: 'Lagos Service Business',
          format: 'Process Breakdown Post',
          hook: '“What happens during our first 30-minute call.”',
          captionSnippet:
            'Walking potential clients through how you work so reaching out feels safe and straightforward.'
        }
      ]
    },
    {
      id: 'teach',
      title: 'TEACH',
      shortDescription:
        'Share useful information that helps your audience understand a problem or solution.',
      whyItMatters:
        'When customers understand why a problem happens and how to solve it, buying from you becomes the natural next step.',
      nigerianExamples: [
        {
          businessType: 'Nigerian Skincare Brand',
          format: 'Educational Carousel',
          hook: '“3 reasons your sunscreen leaves a white cast.”',
          captionSnippet:
            'Explaining simple everyday reasons in plain English — without confusing scientific jargon — before introducing a lighter option.'
        },
        {
          businessType: 'Lagos Commercial Space Advisor',
          format: 'Checklist Post',
          hook: '“4 checks before signing an office or shop lease in Lagos.”',
          captionSnippet:
            'Sharing practical checks on service charges and renewal terms that save business owners costly mistakes.'
        }
      ]
    },
    {
      id: 'get-more-enquiries',
      title: 'GET MORE ENQUIRIES',
      shortDescription:
        'Give interested people a clear reason and an easy way to contact you.',
      whyItMatters:
        'People who already like your business still need a clear prompt telling them what you offer and how to reach out.',
      nigerianExamples: [
        {
          businessType: 'Lagos Food Brand',
          format: 'Menu & Ordering Post',
          hook: '“Not sure what to order? Start here.”',
          captionSnippet:
            'Highlighting three popular dishes, opening hours in Victoria Island, and a direct link to order or book.'
        },
        {
          businessType: 'Consultancy or Service Brand',
          format: 'Direct Offer Post',
          hook: '“Need help sorting out your page for next month? Send a message.”',
          captionSnippet:
            'Stating clearly who the service is for, what is included, and where to click to start a conversation.'
        }
      ]
    }
  ];

  const currentPillar = pillars.find((p) => p.id === activeTab) || pillars[0];

  return (
    <section id="content" className="scroll-mt-20 py-16 sm:py-20 lg:py-28 bg-[#171717] text-[#FAF7F2] border-t border-[#FAF7F2]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading & Copy */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#B43A32]">
            <span>CONTENT STRATEGY</span>
            <span className="text-[#FAF7F2]/30">·</span>
            <span className="text-[#FAF7F2]/65">THE 4 TYPES OF CONTENT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#FAF7F2] mb-6">
            NOT EVERY POST HAS TO SELL.
          </h2>

          <div className="space-y-1.5 text-base sm:text-lg text-[#FAF7F2]/85 font-medium leading-relaxed">
            <p>Some posts help people find you.</p>
            <p>Some help them trust you.</p>
            <p>Some help them learn from you.</p>
            <p>And some give them a reason to contact you.</p>
          </div>

          <p className="text-sm font-bold uppercase tracking-wider text-[#B43A32] mt-5">
            A good social media strategy needs all four.
          </p>
        </div>

        {/* 4 Interactive Categories: Stacked on Mobile, 2 cols on Tablet, 4 cols on Desktop — ZERO truncation */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
          role="tablist"
          aria-label="Content strategy categories"
        >
          {pillars.map((pillar, index) => {
            const isSelected = pillar.id === activeTab;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(pillar.id)}
                className={`text-left p-5 transition-colors border cursor-pointer flex flex-col justify-start ${
                  isSelected
                    ? 'bg-[#B43A32] text-white border-[#B43A32] shadow-md'
                    : 'bg-[#222222] text-[#FAF7F2] border-[#FAF7F2]/15 hover:border-[#FAF7F2]/45'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isSelected ? 'text-white/90' : 'text-[#FAF7F2]/65'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  {isSelected && <span className="w-2 h-2 bg-white" aria-hidden="true" />}
                </div>
                <h3 className="text-base sm:text-lg font-extrabold tracking-tight mb-2">
                  {pillar.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed font-normal ${
                    isSelected ? 'text-white/95' : 'text-[#FAF7F2]/80'
                  }`}
                >
                  {pillar.shortDescription}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Category Panel (White Card on Charcoal) */}
        <div className="bg-white text-[#171717] border border-[#171717]/15 p-5 sm:p-8 lg:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left 5 cols: Simple Explanation */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B43A32] block mb-2">
                  {currentPillar.title}
                </span>
                <p className="text-xl sm:text-2xl font-extrabold text-[#171717] leading-snug">
                  {currentPillar.shortDescription}
                </p>
              </div>

              <div className="p-4 bg-[#FAF7F2] border border-[#171717]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#171717]/65 block mb-1.5">
                  Why this helps your business
                </span>
                <p className="text-sm text-[#171717]/90 leading-relaxed">
                  {currentPillar.whyItMatters}
                </p>
              </div>
            </div>

            {/* Right 7 cols: Real Nigerian Business Content Examples */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B43A32]">
                  NIGERIAN BUSINESS CONTENT EXAMPLES
                </span>
                <span className="text-xs text-[#171717]/60 font-medium">
                  {currentPillar.title}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentPillar.nigerianExamples.map((example, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 bg-[#FAF7F2] border border-[#171717]/15 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold uppercase tracking-wider">
                        <span className="text-[#B43A32]">{example.businessType}</span>
                        <span className="text-[#171717]/55">{example.format}</span>
                      </div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#171717] leading-snug">
                        {example.hook}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-[#171717]/80 leading-relaxed">
                      {example.captionSnippet}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
