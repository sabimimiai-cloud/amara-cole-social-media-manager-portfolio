export interface BrandIdentity {
  brandName: string;
  handle: string;
  monogram: string;
  location: string;
  businessType: string;
  primaryBg: string;
  secondaryBg: string;
  accentColor: string;
  textOnPrimary: string;
}

export interface CreativeSample {
  id: string;
  title: string;
  format: string;
  image: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  headline: string;
  category: string;
  tagline: string;
  image: string;
  brandIdentity: BrandIdentity;
  creativeGallery?: {
    heading: string;
    subtitle: string;
    items: CreativeSample[];
  };
  theBusiness: string;
  problem: string;
  whatIWouldDo: string[];
  whyItWorks: string[];
  contentSystem: {
    pillars: string[];
    cadence: string;
    keyFormats: string[];
    strategicJob: string;
  };
  execution: {
    heroQuote: string;
    feedPost: {
      tag: string;
      headline: string;
      caption: string;
      cta: string;
      imageAlt: string;
    };
    reelMockup: {
      tag: string;
      coverTitle: string;
      coverSubtitle: string;
      duration: string;
      hook: string;
      visualAction: string;
      captionNote: string;
      cta: string;
    };
    carouselConcept: {
      title: string;
      tag: string;
      slides: {
        slideNumber: number;
        heading: string;
        subtext: string;
      }[];
      captionNote: string;
    };
    storyMockup: {
      tag: string;
      headline: string;
      body: string;
      stickerLabel: string;
      sequenceSteps: string[];
    };
    howToActPost: {
      tag: string;
      headline: string;
      points: string[];
      cta: string;
    };
    heroCaption: {
      headline: string;
      body: string;
      callToAction: string;
      hashtags: string[];
    };
  };
  outcome: string;
}

export interface StrategyCategory {
  id: 'get-noticed' | 'build-trust' | 'teach' | 'get-more-enquiries';
  title: string;
  shortDescription: string;
  whyItMatters: string;
  nigerianExamples: {
    businessType: string;
    format: string;
    hook: string;
    captionSnippet: string;
  }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  formValue: string;
  description: string;
  focusLabel: string;
}
