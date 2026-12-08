/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { ProofWork } from './components/ProofWork';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { TransformationSlider } from './components/TransformationSlider';
import { HowIWorkSection } from './components/HowIWorkSection';
import { ContentSection } from './components/ContentSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { PROJECTS } from './data/projects';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [servicePreset, setServicePreset] = useState<string | undefined>(undefined);

  const scrollTo = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleServiceInquire = (serviceTitle?: string) => {
    if (serviceTitle) {
      setServicePreset(serviceTitle);
    }
    scrollTo('contact-form');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#171717] flex flex-col font-sans selection:bg-[#B43A32] selection:text-white">
      {/* Navigation Bar */}
      <Navbar onNavigate={scrollTo} />

      {/* Main Flow: HERO → INTRO → WORK → TRANSFORMATION → HOW I WORK → CONTENT → SERVICES → ABOUT → CONTACT */}
      <main className="flex-grow">
        {/* 1. HERO */}
        <Hero
          onSeeWork={() => scrollTo('work')}
          onWorkWithMe={() => scrollTo('contact')}
        />

        {/* 2. INTRO: "YOU’RE POSTING. BUT IS IT WORKING?" */}
        <IntroSection onSeeWork={() => scrollTo('work')} />

        {/* 3. SELECTED WORK: "HERE’S WHAT I CAN DO FOR A BRAND." */}
        <ProofWork
          projects={PROJECTS}
          onOpenProject={(proj) => setSelectedProject(proj)}
        />

        {/* 4. TRANSFORMATION: "YOUR PAGE DOESN’T NEED MORE POSTS. IT NEEDS MORE DIRECTION." */}
        <TransformationSlider />

        {/* 5. HOW I WORK: "SO, HOW DO WE DO THIS?" */}
        <HowIWorkSection />

        {/* 6. CONTENT: "NOT EVERY POST HAS TO SELL." */}
        <ContentSection />

        {/* 7. SERVICES: "WHAT CAN I HELP YOU WITH?" */}
        <ServicesSection onInquire={handleServiceInquire} />

        {/* 8. ABOUT: "HI, I’M AMARA." */}
        <AboutSection onWorkWithMe={() => scrollTo('contact')} />

        {/* 9. FINAL CTA & CONTACT: "DOES YOUR SOCIAL MEDIA NEED HELP?" + "TELL ME ABOUT YOUR BUSINESS." */}
        <InquirySection selectedServicePreset={servicePreset} />
      </main>

      {/* Footer */}
      <Footer onNavigate={scrollTo} />

      {/* Deep-Dive Project Inspection Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        allProjects={PROJECTS}
      />
    </div>
  );
}
