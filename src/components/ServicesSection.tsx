import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onInquire: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onInquire }) => {
  const services: ServiceItem[] = [
    {
      id: 'social-media-management',
      number: '01',
      title: 'SOCIAL MEDIA MANAGEMENT',
      formValue: 'Social Media Management',
      description:
        'Too busy running your business to keep up with social media? I’ll help plan, create and manage your content so your page doesn’t go quiet.',
      focusLabel: 'Consistent planning & execution'
    },
    {
      id: 'content-strategy',
      number: '02',
      title: 'CONTENT STRATEGY',
      formValue: 'Content Strategy',
      description:
        'Don’t know what to post anymore? I’ll help you find content ideas that make sense for your business and the people you want to reach.',
      focusLabel: 'Clear post ideas & direction'
    },
    {
      id: 'social-media-strategy',
      number: '03',
      title: 'SOCIAL MEDIA STRATEGY',
      formValue: 'Social Media Strategy',
      description:
        'Does your page feel scattered? I’ll help you work out what needs to change and how your social media can better support your business.',
      focusLabel: 'Business-aligned page structure'
    },
    {
      id: 'social-media-audit',
      number: '04',
      title: 'SOCIAL MEDIA AUDIT',
      formValue: 'Social Media Audit',
      description:
        'Not sure what’s wrong with your page? I’ll review it, show you what’s missing and recommend what you should improve.',
      focusLabel: 'Honest page review & fixes'
    }
  ];

  return (
    <section id="services" className="scroll-mt-20 py-16 sm:py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#171717]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#B43A32]">
            <span>SERVICES</span>
            <span className="text-[#171717]/30">·</span>
            <span className="text-[#171717]/65">HOW I CAN HELP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#171717]">
            WHAT CAN I HELP YOU WITH?
          </h2>
        </div>

        {/* 4 Focused Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-[#171717]/15 hover:border-[#171717] transition-all duration-200 p-6 sm:p-8 flex flex-col justify-between group shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider mb-5 border-b border-[#171717]/10 pb-3">
                  <span className="text-[#B43A32]">SERVICE {service.number}</span>
                  <span className="text-[#171717]/45">AMARA COLE</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#171717] mb-3 group-hover:text-[#B43A32] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-[#171717]/85 leading-relaxed font-normal">
                  {service.description}
                </p>
              </div>

              <div className="pt-5 mt-7 border-t border-[#171717]/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#171717]/65">
                  {service.focusLabel}
                </span>
                <button
                  onClick={() => onInquire(service.formValue)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 bg-[#171717] text-white hover:bg-[#B43A32] transition-colors text-xs font-bold whitespace-nowrap uppercase tracking-wide cursor-pointer"
                >
                  <span>INQUIRE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
