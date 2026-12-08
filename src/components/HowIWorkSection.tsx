import React from 'react';
import { ArrowRight, MessageCircle, Calendar, Sparkles, RefreshCw } from 'lucide-react';

export const HowIWorkSection: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'WE TALK',
      description: 'I learn about your business, your audience and what you’re trying to achieve.'
    },
    {
      number: '2',
      title: 'WE MAKE A PLAN',
      description: 'We decide what your brand should be talking about and what type of content makes sense for you.'
    },
    {
      number: '3',
      title: 'WE CREATE',
      description: 'I turn the plan into content your audience can understand, enjoy and act on.'
    },
    {
      number: '4',
      title: 'WE KEEP IT GOING',
      description: 'Consistency matters. We keep your page active, relevant and aligned with your business.'
    }
  ];

  return (
    <section id="how-i-work" className="scroll-mt-20 py-20 lg:py-28 bg-[#171717] text-[#FAF7F2] border-t border-[#FAF7F2]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#B43A32]">
            <span>THE PROCESS</span>
            <span className="text-[#FAF7F2]/30">·</span>
            <span className="text-[#FAF7F2]/60">HOW I WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#FAF7F2] mb-4">
            SO, HOW DO WE DO THIS?
          </h2>
          <p className="text-base sm:text-lg text-[#FAF7F2]/80 leading-relaxed font-normal">
            Four straightforward steps to turn social media into something that reliably supports your business.
          </p>
        </div>

        {/* 4 Steps in Clean Editorial Sequence */}
        <div className="border-t border-b border-[#FAF7F2]/15 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {steps.map((item) => (
              <div key={item.number} className="space-y-3">
                <span className="text-2xl font-black font-mono text-[#B43A32] block">
                  0{item.number}
                </span>
                <h3 className="text-xl font-extrabold text-[#FAF7F2] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#FAF7F2]/80 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
