export type Cta = {
  label: string;
  href?: string;
};

export type Site = {
  brand: {
    name: string;
    author: string;
    domain: string;
    tagline: string;
  };
  nav: {
    login: Cta;
    cta: Cta;
  };
  hero: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    sub: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    videoBadge: string;
    micro: readonly string[];
    video: { src: string; poster: string; embedUrl: string; duration: string };
  };
  strip: readonly string[];
  story: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    photo: string;
    paragraphs: readonly string[];
  };
  withheld: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    body: string;
    isntLabel: string;
    isnt: readonly string[];
    isLabel: string;
    is: string;
  };
  inside: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    sub: string;
    modules: readonly { n: string; title: string; body: string }[];
    bonus: { n: string; title: string; body: string };
  };
  proof: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    warning: string;
    items: readonly {
      quote: string;
      name: string;
      handle: string;
      avatar: string;
    }[];
  };
  steps: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    items: readonly { n: string; title: string; body: string }[];
  };
  pricing: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    price: number;
    compareAt: number;
    currency: string;
    hidePrice: boolean;
    note: string;
    includes: readonly string[];
    cta: { label: string };
    secure: string;
    guarantee: string;
  };
  faq: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    items: readonly { q: string; a: string }[];
  };
  final: {
    headline: string;
    accentWord: string;
    sub: string;
    cta: Cta;
  };
  footer: {
    blurb: string;
    socials: readonly { label: string; href: string }[];
    columnHeadings: { follow: string; legal: string };
    copyright: string;
    legal: readonly { label: string; href: string }[];
    disclaimer: string;
  };
  ui: {
    soundOn: string;
    photoPlaceholder: string;
    comingSoon: string;
    markComplete: string;
    completed: string;
    previousLesson: string;
    nextLesson: string;
    continueLabel: string;
    startHere: string;
    logOut: string;
    community: string;
    applicationOnly: string;
    login: {
      heading: string;
      sub: string;
      cta: string;
      noAccessTitle: string;
      noAccessBody: string;
      genericError: string;
      noAccessYet: string;
      getAccess: string;
    };
  };
};

export const site = {
  brand: {
    name: "Create&Scale",
    author: "Daive",
    domain: "https://createandscale.co", // EDIT
    tagline: "You're watching the wrong side of the screen.",
  },

  nav: {
    login: { label: "Log in", href: "/login" },
    cta: { label: "Get Access", href: "#pricing" },
  },

  hero: {
    eyebrow: "Create&Scale · by Daive",
    headline: "You're watching the wrong side of the screen.",
    accentWord: "wrong",
    sub: "I was a lazy Fortnite kid until YouTube opened my eyes to what people were really making online. What I do now isn't on this page. It's in the video.",
    primaryCta: { label: "Get Access", href: "#pricing" },
    secondaryCta: { label: "What's inside", href: "#inside" },
    videoBadge: "Watch this before anything else",
    micro: ["Instant access", "Log in with Whop", "No experience needed"],
    video: { src: "/vsl.mp4", poster: "/vsl-poster.jpg", embedUrl: "", duration: "12:41" }, // EDIT: your VSL
  },

  strip: [
    "Built with Cursor",
    "Payments on Whop",
    "Shipped on Vercel",
    "No code written by hand",
    "This page was built in a day", // EDIT: keep only if true
  ],

  story: {
    eyebrow: "Who's talking",
    headline: "I was a lazy Fortnite kid.",
    accentWord: "lazy",
    photo: "/daive.jpg", // EDIT: a real photo of you
    paragraphs: [
      "For a long time my whole day was a game. I wasn't building anything, I wasn't learning anything, and I was fine with that.",
      "Then I started messing with YouTube. Not to be famous — just to see what would happen. What I found instead was the thing nobody tells you at that age: there is an absurd amount of money moving through the internet, and almost none of it reaches the people watching.",
      "So I stopped watching. Everything inside Create&Scale came out of what happened next.",
    ],
  },

  withheld: {
    eyebrow: "Before you ask",
    headline: "I'm not going to explain it here.",
    accentWord: "not",
    body: "If I laid the whole thing out on a landing page there'd be nothing left to sell you, and it would be copied by Tuesday. So here's the honest version: the video tells you what it is. This page only tells you whether you're the right person for it.",
    isntLabel: "What it isn't",
    isnt: [
      "Dropshipping",
      "Print on demand",
      "Trading anything",
      "Affiliate spam",
      "Posting daily and hoping",
      "Anything that needs you on camera",
    ],
    isLabel: "What it is",
    is: "One skill, learned once, pointed at people who already have [[redacted]] everyone else spends years trying to build.",
  },

  inside: {
    eyebrow: "What's inside",
    headline: "Six modules. No filler.",
    accentWord: "No",
    sub: "Named, not explained. You'll understand exactly what each one is about ninety seconds into the video.",
    modules: [
      { n: "01", title: "The Reset", body: "What to stop doing immediately, and why most people stay stuck at the same starting line for years." },
      { n: "02", title: "The Signal", body: "How to spot the opening that everyone else scrolls straight past. This is the whole game." },
      { n: "03", title: "The Approach", body: "Getting a yes from people who ignore almost everyone. Word for word." },
      { n: "04", title: "The Build", body: "Turning a yes into something finished and live in days, not months." },
      { n: "05", title: "The Payday", body: "The part almost everyone gets wrong, and why it decides whether this is a job or an asset." },
      { n: "06", title: "The Compound", body: "What changes when you stop doing this one at a time." },
    ],
    bonus: { n: "Bonus", title: "The Vault", body: "Every script, template and prompt I use, ready to copy." },
  },

  proof: {
    eyebrow: "Proof",
    headline: "Receipts, not promises.",
    accentWord: "Receipts,",
    warning: "Placeholder — swap in real screenshots and permissioned testimonials before launch",
    // NEEDS REAL PROOF — every entry below must be replaced with something you can stand behind.
    items: [
      { quote: "EDIT: real testimonial", name: "EDIT: name", handle: "@handle", avatar: "" },
      { quote: "EDIT: real testimonial", name: "EDIT: name", handle: "@handle", avatar: "" },
      { quote: "EDIT: real testimonial", name: "EDIT: name", handle: "@handle", avatar: "" },
    ],
  },

  steps: {
    eyebrow: "Getting in",
    headline: "Three steps. Two minutes.",
    accentWord: "Three",
    items: [
      { n: "01", title: "Watch the video", body: "Twelve minutes. It explains the model properly — what it is, who it works on, and what you'd actually be doing." },
      { n: "02", title: "Pay through Whop", body: "One payment on Whop's checkout. Nothing to install, no key to enter, no waiting on an email." },
      { n: "03", title: "Log in with Whop", body: "Come back here and hit log in. Your purchase is read automatically and the course unlocks." },
    ],
  },

  pricing: {
    eyebrow: "Get access",
    headline: "One payment. Yours for good.",
    accentWord: "good.",
    price: 497, // EDIT
    compareAt: 997, // EDIT — set to 0 to hide the anchor and the discount chip
    currency: "USD",
    hidePrice: false,
    note: "One-time. Lifetime access, every future update included.",
    includes: [
      "All six modules",
      "The Vault — every template and script",
      "The private community",
      "Everything added later, free",
    ],
    cta: { label: "Get Access" },
    secure: "Secure checkout via Whop",
    guarantee: "", // EDIT: your refund policy, or leave empty to hide
  },

  faq: {
    eyebrow: "Questions",
    headline: "Before you ask.",
    accentWord: "ask.",
    items: [
      { q: "What is this, actually?", a: "Watch the video — that's the honest answer. It's not me being cagey for effect: the moment I write it out in public it stops being worth anything. Twelve minutes and you'll know exactly what it is and whether you want it." },
      { q: "Do I need an audience of my own?", a: "No. If you had one you'd probably be doing something else with it already." },
      { q: "Do I need to know how to code?", a: "No. Everything is built by directing AI rather than typing code. If you can read English and follow a checklist, you can do this." },
      { q: "How do I get in after I pay?", a: "You pay on Whop, then come back and log in with the same Whop account. Your purchase is read automatically — no key to enter, nothing to wait for." },
      { q: "How much time does this take?", a: "EDIT: answer honestly. Be specific about hours per week and don't promise a timeline you can't stand behind." },
      { q: "Do you offer refunds?", a: "EDIT: your actual policy in plain words. Delete this question entirely if you don't offer one." },
    ],
  },

  final: {
    headline: "The gap is still open. It won't be forever.",
    accentWord: "open.",
    sub: "Watch the video. Decide after.",
    cta: { label: "Get Access", href: "#pricing" },
  },

  footer: {
    blurb: "A course by Daive. The whole system, in one place.",
    socials: [
      { label: "YouTube", href: "" },
      { label: "Instagram", href: "" },
      { label: "TikTok", href: "" },
      { label: "X", href: "" },
    ],
    columnHeadings: { follow: "Follow", legal: "Legal" },
    copyright: "All rights reserved.",
    legal: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Earnings disclaimer", href: "/earnings-disclaimer" },
    ],
    disclaimer: "Educational content only. Results are not typical and are not a guarantee of earnings. What you get out of this depends on the work you put in.",
  },

  ui: {
    soundOn: "Sound on",
    photoPlaceholder: "Your photo here",
    comingSoon: "Coming soon",
    markComplete: "Mark as complete",
    completed: "Completed",
    previousLesson: "Previous",
    nextLesson: "Next lesson",
    continueLabel: "Continue",
    startHere: "Start here",
    logOut: "Log out",
    community: "Community",
    applicationOnly: "Access by application",
    login: {
      heading: "Welcome back.",
      sub: "Log in with the Whop account you bought with.",
      cta: "Continue with Whop",
      noAccessTitle: "We couldn't find a Create&Scale purchase on that Whop account.",
      noAccessBody: "If you bought with a different account, log in with that one instead.",
      genericError: "Something went wrong signing you in. Try again.",
      noAccessYet: "Don't have access yet?",
      getAccess: "Get access",
    },
  },
} as const satisfies Site;
