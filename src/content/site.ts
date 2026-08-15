import type { Site } from "./types";

export const site = {
  brand: {
    name: "Daive",
    product: "Creator Product Scaling",
    tagline: "Creators have the audience. You build what they sell.",
    domain: "https://daive.com", // EDIT: your real domain
  },

  nav: {
    links: [
      { label: "The Model", href: "#model" },
      { label: "Curriculum", href: "#curriculum" },
      { label: "Results", href: "#results" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: { label: "Get Access", href: "/join" },
  },

  hero: {
    eyebrow: "CREATOR PRODUCT SCALING",
    headline: "Creators Have The Audience. You Build What They Sell.",
    headlineAccentWord: "You",
    sub: "The system I use to land creators and brands with real followings, vibecode the product they've been missing, and get paid two ways — a monthly retainer on physical brands through Shopify, or a permanent cut of every sale on digital products through Whop.",
    primaryCta: { label: "Get Instant Access", href: "/join" },
    secondaryCta: { label: "See the curriculum", href: "#curriculum" },
    videoBadge: "WATCH THIS FIRST",
    soundHint: "TURN YOUR SOUND ON",
    underVideo: "Free breakdown. No email required. Watch it before you decide anything.",
    video: {
      src: "/vsl.mp4",
      poster: "/vsl-poster.jpg",
      embedUrl: "",
    },
  },

  trustBar: [
    "BUILT WITH CURSOR",
    "PAID THROUGH WHOP",
    "STORES ON SHOPIFY",
    "SHIPPED ON VERCEL",
    "NO CODE WRITTEN BY HAND",
  ],

  problem: {
    eyebrow: "THE REAL PROBLEM",
    headline: "You don't have an audience problem. You have a leverage problem.",
    body: "Everyone starting out tries to build an audience first. It takes a year, it might not work, and you're broke the whole time. Meanwhile there are millions of creators who already did that part — who already have thirty thousand people watching every post — and their link in bio goes to absolutely nothing. That gap is the entire business.",
    points: [
      {
        title: "Freelancing caps you",
        body: "One site, one payment, then you're back to zero and hunting for the next client. You're renting your hours out and calling it a business.",
      },
      {
        title: "Building your own audience is slow",
        body: "A year of posting before your first dollar, and no guarantee at the end of it. Borrow an audience that already exists instead.",
      },
      {
        title: "Creators are leaving money on the floor",
        body: "They have the attention and no product. Most of them have never even been pitched one. You're not competing — you're first.",
      },
    ],
  },

  model: {
    eyebrow: "THE MODEL",
    headline: "Creator Product Scaling, in three moves.",
    sub: "It's the same three moves whether the creator sells hoodies or a $97 course. Only the payment rail and the deal structure change.",
    steps: [
      {
        number: "01",
        title: "Find the gap",
        body: "Go looking for creators and brands with a real following and nothing to sell — or something to sell that's being sold badly. You're not judging them on follower count. You're judging them on the distance between their attention and their checkout page.",
      },
      {
        number: "02",
        title: "Build it by vibecoding",
        body: "You open Cursor and you ship. A branded store, a digital product page, a members area, a full VSL funnel. What used to take an agency six weeks takes you a couple of days, because you're directing the code instead of typing it.",
      },
      {
        number: "03",
        title: "Get paid on the rail that fits",
        body: "Physical goods go on Shopify and you charge a monthly retainer. Digital goods go on Whop and you take a permanent revenue split. Pick the wrong rail and you either cap your upside or eat someone else's inventory costs.",
      },
    ],
  },

  paths: {
    eyebrow: "THE FORK IN THE ROAD",
    headline: "Two products. Two rails. Two ways you get paid.",
    sub: "This is the part nobody teaches. Getting this decision right is the difference between a one-off invoice and income that shows up every month whether you open your laptop or not.",
    physical: {
      tag: "PATH A",
      title: "Physical brands",
      subtitle: "Clothing. Streetwear. Supplements. Anything with inventory.",
      rail: "Shopify",
      deal: "Monthly retainer",
      dealDetail: "EDIT: your retainer range, e.g. $1,500–$5,000/mo", // NEEDS REAL PROOF
      why: "Physical products cost real money to make, store, and ship. You did not create that margin and you should not be taking a cut of it. What you created is a store that has to keep evolving — new drops, new product pages, new launch campaigns, seasonal refreshes. That's ongoing work, so it's ongoing pay.",
      deliverables: [
        "Full Shopify storefront build",
        "Product page conversion optimisation",
        "Drop pages with launch countdowns",
        "Email and SMS capture flows",
        "Monthly design and campaign refreshes",
      ],
    },
    digital: {
      tag: "PATH B",
      title: "Digital products",
      subtitle: "Courses. Info products. Paid communities. Branded members areas.",
      rail: "Whop",
      deal: "Revenue split",
      dealDetail: "EDIT: your split range, e.g. 20–40% of gross", // NEEDS REAL PROOF
      why: "There is no cost of goods. Every sale is close to pure margin, and the thing generating those sales is the funnel you built. Charging a flat fee for that caps you at your invoice while the creator compounds forever. You take a permanent cut of the machine instead — one build, paid every month it runs.",
      deliverables: [
        "Sales page and VSL funnel",
        "Whop checkout and pricing tiers",
        "Gated members area and course platform",
        "Community structure and onboarding",
        "Upsells, order bumps, and email follow-up",
      ],
    },
    footnote: "One creator can be both. A clothing brand that also launches a course means a retainer and a revenue split off a single relationship you already have.",
  },

  curriculum: {
    eyebrow: "WHAT'S INSIDE",
    headline: "The whole system, start to finish.",
    sub: "Nothing held back for an upsell. Every module is the actual process, in the order you'll run it.",
    modules: [
      {
        number: "00",
        title: "The Setup",
        summary: "Get the map in your head and your tools ready before you touch anything else.",
        lessons: [
          "Welcome, and how to actually use this",
          "The Creator Product Scaling map on one page",
          "The two rails: when to use Shopify vs Whop",
          "Tool stack setup: Cursor, Vercel, Whop, Shopify, Supabase",
          "Getting set up to receive money on day one",
        ],
      },
      {
        number: "01",
        title: "Finding Creators Worth Building For",
        summary: "Where they are, how to spot a payday, and which ones to run from.",
        lessons: [
          "The Green Light Checklist",
          "Why follower count is a trap",
          "Hunting grounds: TikTok, Instagram, YouTube, Whop, live Shopify stores",
          "Building your first list of 100 targets",
          "Reading a creator's monetisation gap in 60 seconds",
          "Red flags that will cost you three weeks",
        ],
      },
      {
        number: "02",
        title: "Outreach That Gets Replies",
        summary: "The exact messages, why they work, and how to follow up without being a pest.",
        lessons: [
          "Why 'I'm a web developer' gets ignored every time",
          "The free-value-first offer",
          "DM scripts for Instagram, TikTok and X",
          "Cold email scripts and deliverability setup",
          "The follow-up sequence",
          "Booking the call and framing price before it's asked",
          "Handling 'I already have a guy'",
        ],
      },
      {
        number: "03",
        title: "The Call And The Close",
        summary: "Twenty minutes from hello to deposit.",
        lessons: [
          "The 20-minute close framework",
          "Diagnosing their path live on the call",
          "Pricing a Shopify retainer",
          "Pricing a Whop revenue split — and making them want it",
          "Contracts, deposits, and getting paid before you build",
          "Objections: price, timeline, trust",
          "What to do when they ghost",
        ],
      },
      {
        number: "04",
        title: "Vibecoding The Build",
        summary: "How I ship a full site in a day without writing code by hand.",
        lessons: [
          "The Cursor workflow end to end",
          "My prompt system — steal it",
          "Design that looks expensive without a designer",
          "Building a Shopify storefront that converts",
          "Building a digital product site: page, VSL, checkout",
          "Wiring Whop checkout and member access",
          "Wiring Shopify payments and product sync",
          "Domains, hosting, and clean handoff",
          "The QA checklist before you send it",
        ],
      },
      {
        number: "05",
        title: "Getting Paid, And Staying Paid",
        summary: "Turning one build into income that keeps arriving.",
        lessons: [
          "Setting up Whop for a revenue split",
          "Setting up Shopify and your retainer invoice",
          "The monthly deliverable schedule that justifies a retainer",
          "Turning one build into three revenue streams",
          "The upsell ladder: site, funnel, community, ads",
          "When and how to raise your price",
        ],
      },
      {
        number: "06",
        title: "Scaling Past Yourself",
        summary: "Systems, referrals, and getting creators to come to you.",
        lessons: [
          "Templates, components, and reusable blocks",
          "Hiring your first builder",
          "Getting referred inside creator circles",
          "Building your own brand so inbound replaces outreach",
          "The portfolio page that closes while you sleep",
        ],
      },
      {
        number: "07",
        title: "The Vault",
        summary: "Every script, template and file, ready to copy.",
        lessons: [
          "Every outreach script in one place",
          "The contract template",
          "The pricing calculator",
          "The full Cursor prompt library",
          "Shopify and Whop setup walkthroughs",
        ],
      },
    ],
  },

  forWho: {
    eyebrow: "HONEST FILTER",
    headline: "This is not for everybody.",
    for: {
      title: "This is for you if",
      items: [
        "You'd rather borrow an audience than spend a year building one",
        "You can send messages to strangers without falling apart",
        "You want income that repeats, not one-off invoices",
        "You're willing to learn Cursor properly instead of half-using it",
        "You'd rather ship something ugly today than plan something perfect for a month",
      ],
    },
    notFor: {
      title: "This is not for you if",
      items: [
        "You want money without talking to anyone",
        "You're looking for a button that prints cash while you sleep in week one",
        "You'll quit after 40 unanswered DMs",
        "You need someone to hand you clients",
        "You want to argue about tech stacks instead of shipping",
      ],
    },
  },

  results: {
    eyebrow: "PROOF",
    headline: "Receipts.",
    sub: "EDIT: replace everything in this section with your real numbers and real student results before launch.",
    // NEEDS REAL PROOF — do not publish placeholder numbers
    stats: [
      { value: 0, suffix: "+", label: "Students" },
      { value: 0, prefix: "$", suffix: "k", label: "Student revenue tracked" },
      { value: 0, suffix: "+", label: "Creator products shipped" },
      { value: 0, suffix: "%", label: "Would recommend" },
    ],
    testimonials: [
      // NEEDS REAL PROOF — replace with real, permissioned testimonials
      { quote: "EDIT: real testimonial", name: "EDIT: name", handle: "@handle", avatar: "/avatars/1.jpg" },
      { quote: "EDIT: real testimonial", name: "EDIT: name", handle: "@handle", avatar: "/avatars/2.jpg" },
      { quote: "EDIT: real testimonial", name: "EDIT: name", handle: "@handle", avatar: "/avatars/3.jpg" },
    ],
  },

  pricing: {
    eyebrow: "GET ACCESS",
    headline: "One payment. Everything above. Forever.",
    sub: "You get the full system, every script and template, and the community — for less than one retainer payment from a single client.",
    price: 497,
    compareAt: 997,
    currency: "USD",
    billingNote: "One-time payment. Lifetime access, including every future update.",
    includes: [
      "All 8 modules, start to finish",
      "The complete Cursor prompt library",
      "Every outreach script and the contract template",
      "Shopify retainer and Whop rev-split playbooks",
      "The private community",
      "Every future update, free",
    ],
    cta: { label: "Get Instant Access", href: "/join" },
    guarantee: "EDIT: your refund policy, in plain words. Delete this line if you don't offer one.",
    urgency: "EDIT: real scarcity only — a real price increase date or a real seat cap. Delete if neither is true.",
  },

  faq: {
    eyebrow: "QUESTIONS",
    headline: "Before you ask.",
    items: [
      {
        q: "Do I need to know how to code?",
        a: "No. Every build in this course is done in Cursor with prompts. You're learning to direct code, not write it. If you can read English and follow a checklist, you can ship a site that looks like it cost five figures.",
      },
      {
        q: "How long until I land my first client?",
        a: "That depends almost entirely on how much outreach you send. People who send thirty-plus messages a day tend to book a call inside the first week or two. People who send five and then wait usually don't. The system works — the volume is on you.",
      },
      {
        q: "What if a creator won't give up a revenue split?",
        a: "Then you take a retainer instead, or you restructure. Module 3 covers the exact reframe that makes the split the option they'd rather have, and what to fall back on when it isn't.",
      },
      {
        q: "Do I need money to start?",
        a: "A domain and a Cursor subscription. Hosting is free until you have traffic, and Whop and Shopify only start costing anything once money is moving through them.",
      },
      {
        q: "Isn't this saturated?",
        a: "Open TikTok and count how many accounts with fifty thousand followers have a link in bio that goes nowhere, or to a Linktree with three dead links. There are millions of them. You will run out of hours long before you run out of creators.",
      },
      {
        q: "I've never spoken to a creator before. Will I get eaten alive?",
        a: "You're not improvising. Module 2 gives you the messages word for word and Module 3 gives you the call framework. You'll be reading from a script the first ten times, and that's fine.",
      },
      {
        q: "Do I get support?",
        a: "EDIT: describe your community and support, and be specific about what you actually respond to.",
      },
      {
        q: "Refunds?",
        a: "EDIT: your actual refund policy. Be direct and don't promise anything you won't honour.",
      },
    ],
  },

  finalCta: {
    headline: "The creators are already there. Somebody's going to build it.",
    sub: "Might as well be you.",
    cta: { label: "Get Instant Access", href: "/join" },
  },

  footer: {
    blurb: "Daive teaches Creator Product Scaling — building and monetising products for creators who already have the audience.",
    socials: [
      { label: "YouTube", href: "EDIT" },
      { label: "Instagram", href: "EDIT" },
      { label: "TikTok", href: "EDIT" },
      { label: "X", href: "EDIT" },
    ],
    legal: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Earnings Disclaimer", href: "/earnings-disclaimer" },
    ],
    disclaimer: "Results are not typical and not guaranteed. Nothing here is a promise of income. What you get out of this depends entirely on the work you put in.",
  },
} as const satisfies Site;
