import { Project } from '../types';
import foodBrandImg from '../assets/images/food_brand_editorial_1793658912267.jpg';
import beautyBrandImg from '../assets/images/beauty_brand_editorial_1793658912930.jpg';
import personalBrandImg from '../assets/images/personal_brand_editorial_1793658914138.jpg';
import serviceBrandImg from '../assets/images/service_brand_editorial_1793658914991.jpg';
import iluJollofImg from '../assets/images/ilu_jollof_chicken_1796690383028.jpg';
import iluHappyNewMonthImg from '../assets/images/ilu_happy_new_month_1796690382224.jpg';
import iluWeekendSpecialImg from '../assets/images/ilu_weekend_special_1796690383826.jpg';
import iluOrderEnjoyImg from '../assets/images/ilu_order_enjoy_1796690383999.jpg';

export const PROJECTS: Project[] = [
  {
    id: 'lagos-food-brand',
    number: '01',
    title: 'LAGOS FOOD BRAND',
    headline: 'GOOD FOOD DESERVES GOOD CONTENT.',
    category: 'Restaurant & Dining',
    tagline: 'Turning everyday dish photos into clear reasons to visit or order.',
    image: foodBrandImg,
    brandIdentity: {
      brandName: 'Ilu Kitchen',
      handle: '@ilukitchen.vi',
      monogram: 'IK',
      location: 'Victoria Island, Lagos',
      businessType: 'Nigerian Restaurant',
      primaryBg: '#2C1D18',
      secondaryBg: '#FAF3EA',
      accentColor: '#B84A2C',
      textOnPrimary: '#FAF3EA'
    },
    creativeGallery: {
      heading: 'SOCIAL MEDIA CREATIVE SAMPLES',
      subtitle:
        'Individual feed and promotional graphics designed for Ilu Kitchen (fictional concept project).',
      items: [
        {
          id: 'jollof-chicken',
          title: 'JOLLOF & CHICKEN',
          format: 'SIGNATURE DISH AD',
          image: iluJollofImg,
          alt: 'Ilu Kitchen promotional graphic featuring smoky Nigerian jollof rice, grilled chicken, and fried plantain with headline JOLLOF & CHICKEN',
          caption: 'Hero dish creative putting smoky jollof rice and grilled chicken front and centre.'
        },
        {
          id: 'happy-new-month',
          title: 'HAPPY NEW MONTH',
          format: 'MONTHLY BRAND POST',
          image: iluHappyNewMonthImg,
          alt: 'Ilu Kitchen Happy New Month restaurant graphic in deep burgundy, warm cream, and subtle gold',
          caption: 'Clean seasonal hospitality graphic in deep burgundy, warm cream, and muted gold.'
        },
        {
          id: 'weekend-special',
          title: 'WEEKEND SPECIAL',
          format: 'WEEKEND PROMOTION',
          image: iluWeekendSpecialImg,
          alt: 'Ilu Kitchen Weekend Special plated Nigerian rice, grilled chicken, suya prawns, and plantain graphic',
          caption: 'Weekend dining creative showcasing a complete plated meal ready for group tables.'
        },
        {
          id: 'order-enjoy',
          title: 'ORDER & ENJOY',
          format: 'TAKEAWAY & DELIVERY',
          image: iluOrderEnjoyImg,
          alt: 'Ilu Kitchen branded kraft takeaway bag and meal containers with headline ORDER & ENJOY',
          caption: 'Branded packaging post showing takeaway containers and carrier bag for delivery orders.'
        }
      ]
    },
    theBusiness:
      'Ilu Kitchen is a fictional Lagos restaurant serving woodfire Nigerian meals for dine-in and weekend delivery.',
    problem:
      'The page posts random plate photos without showing what is on the menu, where to find them, or how to order.',
    whatIWouldDo: [
      'Highlight bestselling dishes up close with Reels and crisp meal photos.',
      'Create simple menu guides so first-time guests know what to pick.',
      'Share weekend offers, hours, and ordering links clearly on Stories and posts.'
    ],
    whyItWorks: [
      'Customers do not have to DM to ask what is available or where the restaurant is.',
      'Mouth-watering visuals paired with clear booking prompts turn weekend scrolling into orders.'
    ],
    contentSystem: {
      pillars: [
        'Popular Meals: Close-up videos and photos of signature plates',
        'Menu Guides: Simple "what to order first" recommendations',
        'Weekend Dining: Sharing platters and table reservation reminders',
        'Order & Visit Info: Location, opening hours, and booking links'
      ],
      cadence: '4 feed posts per week + daily Stories',
      keyFormats: ['Food Reels', 'Menu carousels', 'Weekend offer Stories'],
      strategicJob: 'Make the food look inviting and make ordering straightforward.'
    },
    execution: {
      heroQuote: 'Your Friday night plans just got sorted.',
      feedPost: {
        tag: 'INSTAGRAM FEED POST',
        headline: 'Your Friday night plans just got sorted.',
        caption:
          'Woodfire grilled prawns over spiced rice, fresh pepper sauce on the side, and a table waiting in Victoria Island. Dine in with friends or order straight to your door.',
        cta: 'Tap the link in bio to book a table or order.',
        imageAlt: 'Plate of grilled spicy prawns over spiced yellow rice at Ilu Kitchen'
      },
      reelMockup: {
        tag: 'FOOD REEL',
        coverTitle: 'POV: You said you weren’t hungry.',
        coverSubtitle: 'Watch our grilled prawns and smoky jollof come straight off the flame.',
        duration: '0:18',
        hook: 'POV: You said you weren’t hungry.',
        visualAction:
          'Quick cuts of prawns sizzling on the grill, pepper sauce poured over rice, and friends sharing a table.',
        captionNote:
          'Open Tue–Sun, 12 PM – 10 PM in Victoria Island. Tag who you are sharing this with.',
        cta: 'Save for weekend plans'
      },
      carouselConcept: {
        tag: 'MENU CAROUSEL',
        title: 'Not sure what to order? Start here.',
        slides: [
          {
            slideNumber: 1,
            heading: 'Not sure what to order? Start here.',
            subtext: '3 plates first-time guests love most at Ilu Kitchen.'
          },
          {
            slideNumber: 2,
            heading: '01. Woodfire Jollof & Prawns',
            subtext: 'Smoky party-style rice with spiced grilled prawns and house pepper sauce.'
          },
          {
            slideNumber: 3,
            heading: '02. Slow-Braised Beef & Plantain',
            subtext: 'Tender beef paired with sweet fried dodo — great for lunch or dinner.'
          },
          {
            slideNumber: 4,
            heading: 'How to Visit or Order',
            subtext: 'Victoria Island · Open Tue–Sun (12 PM – 10 PM) · Tap link in bio.'
          }
        ],
        captionNote: 'A quick guide so new customers know what to order right away.'
      },
      storyMockup: {
        tag: 'WEEKEND STORY OFFER',
        headline: 'Good food, great company. We’ve got your weekend covered.',
        body: 'Friday & Saturday Sharing Platter for two — available for dine-in or Lagos Island delivery.',
        stickerLabel: 'TAP TO RESERVE OR ORDER',
        sequenceSteps: [
          'Morning kitchen prep clip',
          'Menu poll: "Smoky Jollof or Pepper Soup tonight?"',
          'Weekend Sharing Platter spotlight (illustrative offer)',
          'Direct link sticker to table booking & WhatsApp ordering'
        ]
      },
      howToActPost: {
        tag: 'HOW TO VISIT OR ORDER',
        headline: 'Hungry? Here is how to get your plate:',
        points: [
          'Dine in: Victoria Island, Lagos (Tue–Sun, 12 PM – 10 PM)',
          'Delivery: Order via link in bio before 8 PM for same-evening dispatch'
        ],
        cta: 'Link in bio for menu & table booking.'
      },
      heroCaption: {
        headline: 'Your Friday night plans just got sorted.',
        body: 'Good food, great company. We’ve got your weekend covered. Stop by our Victoria Island dining room or order hot woodfire jollof and grilled prawns straight to your door.',
        callToAction: 'Tap the link in bio to view the menu, reserve a table, or order.',
        hashtags: ['#LagosFood', '#VictoriaIslandDining', '#IluKitchen', '#LagosWeekend']
      }
    },
    outcome:
      'Makes the menu easy to understand and gives hungry visitors a simple way to visit or order.'
  },
  {
    id: 'nigerian-beauty-brand',
    number: '02',
    title: 'NIGERIAN BEAUTY BRAND',
    headline: 'DON’T JUST SHOW THE PRODUCT. HELP PEOPLE CHOOSE IT.',
    category: 'Skincare & Body Care',
    tagline: 'Answering customer questions honestly and showing products clearly.',
    image: beautyBrandImg,
    brandIdentity: {
      brandName: 'Aura Botanicals',
      handle: '@aurabotanicals.ng',
      monogram: 'AB',
      location: 'Lekki, Lagos',
      businessType: 'Skincare & Body Care',
      primaryBg: '#362E28',
      secondaryBg: '#F6F1EA',
      accentColor: '#6E7353',
      textOnPrimary: '#F6F1EA'
    },
    theBusiness:
      'Aura Botanicals is a fictional Nigerian skincare brand offering daily serums and body care products.',
    problem:
      'Shoppers want to buy, but they are unsure which product fits their routine or how it feels in warm weather.',
    whatIWouldDo: [
      'Answer common everyday skincare questions in plain, honest English.',
      'Pair clean product photography with simple guidance on who each item is for.',
      'Share quick routine tips and bundle offers without exaggerated claims.'
    ],
    whyItWorks: [
      'Useful, honest advice builds trust before asking anyone to buy.',
      'Clear routine examples help shoppers pick the right item without guessing.'
    ],
    contentSystem: {
      pillars: [
        'Product Education: Plain-English guides on everyday skincare',
        'Customer Questions: Honest answers about texture and daily use',
        'Product Showcase: Crisp photos of bottles and packaging',
        'Starter Bundles: Easy entry options for first-time buyers'
      ],
      cadence: '3 educational posts + 2 Stories per week',
      keyFormats: ['Educational carousels', 'Product posts', 'Q&A Stories'],
      strategicJob: 'Help shoppers understand what fits their routine so they buy with confidence.'
    },
    execution: {
      heroQuote: 'Simple skincare advice that helps people choose with confidence.',
      feedPost: {
        tag: 'PRODUCT POST',
        headline: 'A simple daily routine — without ten complicated steps.',
        caption:
          'Illustrative product note: Our Hydrating Serum and Shea & Sandalwood Body Butter are made for simple everyday routines. Apply a small amount on damp skin and keep your routine easy to stick to.',
        cta: 'DM us your skin routine questions or tap link in bio to shop.',
        imageAlt: 'Aura Botanicals Renovating Serum, Hydrating Serum, and Body Butter bottles on stone'
      },
      reelMockup: {
        tag: 'SKINCARE TIP REEL',
        coverTitle: 'Does your moisturiser feel too heavy in Lagos heat?',
        coverSubtitle: 'Illustrative tip: Try using a smaller amount on slightly damp skin.',
        duration: '0:22',
        hook: 'Does your moisturiser feel too heavy by midday?',
        visualAction:
          'Close-up hand application in natural daylight showing light layering on clean skin.',
        captionNote:
          'Illustrative tip: Lighter layers on damp skin often feel more comfortable in warm weather.',
        cta: 'Save for your morning routine'
      },
      carouselConcept: {
        tag: 'EDUCATIONAL CAROUSEL',
        title: '3 reasons your sunscreen leaves a white cast',
        slides: [
          {
            slideNumber: 1,
            heading: '3 reasons your sunscreen leaves a white cast',
            subtext: 'Simple things to look out for before buying your next bottle.'
          },
          {
            slideNumber: 2,
            heading: '01. Thick, chalky paste formulas',
            subtext: 'Some heavy creams sit noticeably on top of deeper skin tones instead of blending in.'
          },
          {
            slideNumber: 3,
            heading: '02. Applying straight onto dry skin',
            subtext: 'Rushing over dry skin can leave streaks. Letting moisturiser settle first helps.'
          },
          {
            slideNumber: 4,
            heading: '03. Choosing lighter fluid textures',
            subtext: 'Illustrative guide: Ask to see how a product blends on natural skin before ordering.'
          }
        ],
        captionNote: 'Simple tips to help shoppers pick products with less guesswork.'
      },
      storyMockup: {
        tag: 'CUSTOMER Q&A STORY',
        headline: 'Customer Question: Which bottle should I start with?',
        body: 'Illustrative guide: Pick one simple hydrating step you can use daily before adding extra products.',
        stickerLabel: 'DM "ROUTINE" FOR HELP',
        sequenceSteps: [
          'Poll: "What is your biggest skincare confusion right now?"',
          'Simple, honest reply without exaggerated promises',
          'Illustrative product spotlight showing bottle sizes',
          'Link sticker for the starter 2-step routine set'
        ]
      },
      howToActPost: {
        tag: 'STARTER OFFER',
        headline: 'New to the brand? Start with our 2-step basics.',
        points: [
          'Illustrative bundle: Hydrating Serum + Shea Body Butter',
          'Nationwide delivery from Lagos · Message us for routine help'
        ],
        cta: 'Tap link in bio to view product notes and order.'
      },
      heroCaption: {
        headline: '3 reasons your sunscreen leaves a white cast.',
        body: 'Buying skincare should not feel confusing. When you understand why certain textures sit awkwardly on deeper skin tones, it is much easier to choose products that fit your everyday routine.',
        callToAction: 'Save this post or send us a DM if you want help picking from our range.',
        hashtags: ['#NigerianSkincare', '#SkincareTips', '#AuraBotanicals', '#SimpleRoutine']
      }
    },
    outcome:
      'Builds genuine trust through clear, honest product education without exaggerated claims.'
  },
  {
    id: 'personal-brand',
    number: '03',
    title: 'PERSONAL BRAND',
    headline: 'YOU KNOW YOUR WORK. DOES YOUR CONTENT SHOW IT?',
    category: 'Business Consultant',
    tagline: 'Turning everyday professional expertise into posts that build trust and enquiries.',
    image: personalBrandImg,
    brandIdentity: {
      brandName: 'Tunde Adeyemi',
      handle: '@tundeadeyemi.ng',
      monogram: 'TA',
      location: 'Lagos, Nigeria',
      businessType: 'Business Consultant & SME Advisor',
      primaryBg: '#1F2937',
      secondaryBg: '#F4F1EB',
      accentColor: '#9A6B2F',
      textOnPrimary: '#F4F1EB'
    },
    theBusiness:
      'Tunde Adeyemi is a fictional Lagos business consultant helping small and growing companies organise their operations.',
    problem:
      'He has deep real-world experience, but his page only posts occasional event photos without showing how he thinks or how to hire him.',
    whatIWouldDo: [
      'Turn common client mistakes into short, direct talking-head Reels.',
      'Share practical lesson carousels and founder reflections business owners relate to.',
      'Add behind-the-scenes prep posts and clear invitations to book a consultation.'
    ],
    whyItWorks: [
      'Sharing useful lessons demonstrates real competence better than boasting.',
      'Hearing him speak directly to camera builds familiarity before a prospect reaches out.'
    ],
    contentSystem: {
      pillars: [
        'Talking-Head Advice: Short, practical business lessons on video',
        'Mistake Breakdowns: Common content and business habits to fix',
        'Founder Reflections: Honest lessons from running a business',
        'Consultation Invites: Simple next steps to book a call'
      ],
      cadence: '2 carousels + 2 talking-head Reels per week',
      keyFormats: ['Talking-head Reels', 'Advice carousels', 'Behind-the-scenes Stories'],
      strategicJob: 'Turn personal knowledge into visible authority and consultation enquiries.'
    },
    execution: {
      heroQuote: 'People hire people whose thinking they already trust.',
      feedPost: {
        tag: 'PERSONAL INSIGHT POST',
        headline: 'Here’s what I wish I knew before starting my business.',
        caption:
          'Being good at your work is only part of growing a business. If people cannot quickly understand what problem you solve and who you help, you end up explaining yourself one person at a time.',
        cta: 'Send "CLARITY" in my DM if you want to book a consultation.',
        imageAlt: 'Tunde Adeyemi speaking with a microphone at a Lagos business event'
      },
      reelMockup: {
        tag: 'TALKING-HEAD REEL',
        coverTitle: 'Before you spend more money on Instagram ads, check this first.',
        coverSubtitle: 'Make sure your page message is clear before paying to promote it.',
        duration: '0:35',
        hook: 'Before you spend more money on Instagram ads, check this first.',
        visualAction:
          'Founder speaking directly to camera from his desk, walking through 3 quick checks on screen.',
        captionNote:
          'Paid ads only help when visitors immediately understand what you sell and how to reach you.',
        cta: 'Save before boosting your next post'
      },
      carouselConcept: {
        tag: 'AUTHORITY CAROUSEL',
        title: '3 mistakes that make business owners struggle with content',
        slides: [
          {
            slideNumber: 1,
            heading: '3 mistakes that make business owners struggle with content',
            subtext: 'Common habits that make good businesses hard to understand online.'
          },
          {
            slideNumber: 2,
            heading: '01. Only posting when sales slow down',
            subtext: 'Disappearing for weeks makes customers wonder if the business is still active.'
          },
          {
            slideNumber: 3,
            heading: '02. Copying trends with no clear message',
            subtext: 'Trending audio means very little if visitors still cannot tell what you offer.'
          },
          {
            slideNumber: 4,
            heading: '03. Making people hunt to contact you',
            subtext: 'Every key post should show the easiest next step — DM, link, or call.'
          }
        ],
        captionNote: 'Which of these three is slowing down your page right now?'
      },
      storyMockup: {
        tag: 'BEHIND-THE-SCENES STORY',
        headline: 'Prepping notes for today’s founder review session.',
        body: 'Helping a small business simplify its offers before next quarter.',
        stickerLabel: 'BOOK A 1-ON-1 SESSION',
        sequenceSteps: [
          'Desk snapshot with workshop notes',
          'Short voice clip sharing one key question for founders',
          'Room setup before speaking at an SME session',
          'Direct link sticker to request a consultation'
        ]
      },
      howToActPost: {
        tag: 'SERVICE INVITATION',
        headline: 'Need clear structure for your business growth?',
        points: [
          '1-on-1 business review sessions for Nigerian SME founders',
          'Practical next steps — no corporate jargon'
        ],
        cta: 'Tap link in bio or send a DM to book.'
      },
      heroCaption: {
        headline: 'Before you spend more money on Instagram ads, check this first.',
        body: 'Many business owners boost posts the moment enquiries drop. But if someone lands on your page and still cannot tell what you offer or how to contact you, ads only bring more confused visitors.',
        callToAction: 'Send me a DM with "SESSION" to book an introductory call.',
        hashtags: ['#NigerianBusiness', '#FounderTips', '#BusinessAdvisory', '#TundeAdeyemi']
      }
    },
    outcome:
      'Turns years of practical know-how into clear content that invites serious enquiries.'
  },
  {
    id: 'lagos-service-business',
    number: '04',
    title: 'LAGOS SERVICE BUSINESS',
    headline: 'PEOPLE NEED TO UNDERSTAND YOUR BUSINESS BEFORE THEY CAN HIRE YOU.',
    category: 'Office & Commercial Advisory',
    tagline: 'Explaining a professional service simply so business owners know why and how to hire you.',
    image: serviceBrandImg,
    brandIdentity: {
      brandName: 'Adebayo Workspace & Advisory',
      handle: '@adebayoadvisory.ng',
      monogram: 'AW',
      location: 'Ikeja & VI, Lagos',
      businessType: 'Office & Lease Advisory',
      primaryBg: '#23272A',
      secondaryBg: '#F1EFEA',
      accentColor: '#365852',
      textOnPrimary: '#F1EFEA'
    },
    theBusiness:
      'Adebayo Workspace & Advisory is a fictional Lagos firm helping businesses find, review, and set up office spaces.',
    problem:
      'Visitors cannot quickly tell what the firm handles, who it serves, or what happens when they send an enquiry.',
    whatIWouldDo: [
      'Write plain-English posts explaining what the service covers and who it helps.',
      'Share practical Lagos commercial lease checklists that prove expertise.',
      'Show what happens on the first consultation call so reaching out feels easy.'
    ],
    whyItWorks: [
      'People do not enquire about services they cannot understand in a few seconds.',
      'Clear process steps and practical tips remove hesitation before a client messages.'
    ],
    contentSystem: {
      pillars: [
        'Offer Clarity: What we do and who we help',
        'Lease Checklists: Practical checks before signing in Lagos',
        'Process Walkthrough: What happens after you send an enquiry',
        'Consultation CTA: Direct ways to schedule a call'
      ],
      cadence: '3 practical posts + 1 process Reel per week',
      keyFormats: ['Service explainers', 'Checklist carousels', 'Process Stories'],
      strategicJob: 'Make a professional service simple to understand and easy to enquire about.'
    },
    execution: {
      heroQuote: 'Make what you do so clear that clients don’t have to guess.',
      feedPost: {
        tag: 'SERVICE EXPLAINER',
        headline: 'Moving offices in Lagos? Here is how we take the stress off your team.',
        caption:
          'We help growing companies in Ikeja and Victoria Island compare office spaces, spot hidden lease clauses, and plan functional workspaces — so you avoid costly surprises after moving in.',
        cta: 'Planning an office move? Tap link in bio to book an advisory call.',
        imageAlt: 'Advisory team reviewing office floor plans and charts around a wooden table'
      },
      reelMockup: {
        tag: 'PROCESS REEL',
        coverTitle: 'What happens during our first 30-minute client call?',
        coverSubtitle: 'No pressure — just a clear look at your space needs and budget.',
        duration: '0:26',
        hook: 'Thinking of hiring us for an office move? Here is how it starts.',
        visualAction:
          'Advisor walking through floor plans and lease checklist points on a meeting table with clean captions.',
        captionNote:
          'Tell us your team size, preferred Lagos area, and timeline. We walk through the checks before you sign.',
        cta: 'DM "OFFICE" to book a call'
      },
      carouselConcept: {
        tag: 'CLIENT CHECKLIST CAROUSEL',
        title: '4 checks before signing an office or shop lease in Lagos',
        slides: [
          {
            slideNumber: 1,
            heading: '4 checks before signing an office or shop lease in Lagos',
            subtext: 'Practical checks every business owner should confirm before paying.'
          },
          {
            slideNumber: 2,
            heading: '01. Confirm service charge & power terms',
            subtext: 'Know exactly what utilities, diesel, and maintenance fees cover monthly.'
          },
          {
            slideNumber: 3,
            heading: '02. Check renewal & rent review clauses',
            subtext: 'Ensure future rent changes and notice periods are written clearly.'
          },
          {
            slideNumber: 4,
            heading: '03. Verify parking and daily access',
            subtext: 'Make sure staff and visiting clients can enter and park easily.'
          },
          {
            slideNumber: 5,
            heading: '04. Need a second pair of eyes?',
            subtext: 'Message us before signing — we help Lagos businesses get it right.'
          }
        ],
        captionNote: 'Save this checklist before inspecting your next commercial space.'
      },
      storyMockup: {
        tag: 'ENQUIRY STORY',
        headline: 'Opening a new office or shop in Lagos soon?',
        body: 'Don’t sign a commercial lease blindly. Message us for a quick space and lease review.',
        stickerLabel: 'SEND AN ENQUIRY',
        sequenceSteps: [
          'Poll: "Planning an office move or expansion this year?"',
          '2 hidden office move costs businesses often miss',
          'Team snapshot reviewing floor plans',
          'Direct button to message our advisory desk'
        ]
      },
      howToActPost: {
        tag: 'WHO WE SERVE & NEXT STEPS',
        headline: 'Clear answers before you reach out:',
        points: [
          'Who we help: Growing SMEs, clinics, studios, and offices in Lagos',
          'How to start: Send a DM or book a 30-minute intro call via bio'
        ],
        cta: 'Link in bio to schedule your introductory call.'
      },
      heroCaption: {
        headline: 'People need to understand your service before they can hire you.',
        body: 'When your social media clearly answers what you do, who you help, and what happens on the first call, serious business owners feel comfortable reaching out.',
        callToAction: 'Book an introductory workspace call via the link in bio.',
        hashtags: ['#LagosOffice', '#LagosBusiness', '#WorkspacePlanning', '#AdebayoAdvisory']
      }
    },
    outcome:
      'Turns a technical service into clear value so potential clients know how to hire the firm.'
  }
];
