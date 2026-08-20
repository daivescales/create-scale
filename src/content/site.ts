export type Cta = {
  label: string;
  href?: string;
};

export type InsideCard = {
  n: string;
  label: string;
  line1: string;
  line2: string;
  title: string;
  body: string;
  image: string;
  tex: "grid" | "diag" | "dots";
};

export type Site = {
  brand: { name: string; author: string; domain: string };
  nav: { links: readonly Cta[]; login: Cta; cta: Cta };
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
  whoAmI: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    photo: string;
    paragraphs: readonly string[];
    cta: Cta;
  };
  inside: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    sub: string;
    pill: string;
    cards: readonly InsideCard[];
  };
  steps: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    items: readonly { n: string; title: string; body: string }[];
  };
  offer: {
    eyebrow: string;
    headline: string;
    accentWord: string;
    price: number;
    currency: string;
    note: string;
    includes: readonly { lead: string; rest: string }[];
    cta: string;
    secure: string;
    refund: string;
    refundDetail: string;
    statutory: string;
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
  checkout: {
    title: string;
    sub: string;
    lineItems: readonly { name: string; detail: string }[];
    total: string;
    refundNotice: string;
    afterTitle: string;
    after: readonly string[];
    secure: string;
    terms: string;
  };
  footer: {
    blurb: string;
    socials: readonly { label: string; href: string }[];
    legal: readonly { label: string; href: string }[];
    headings: { follow: string; legal: string };
    copyright: string;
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
    whoAmI: string;
    backHome: string;
    lastUpdated: string;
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
  },

  nav: {
    links: [{ label: "Who am I", href: "/who-am-i" }],
    login: { label: "Log in", href: "/login" },
    cta: { label: "Get Access", href: "/checkout" },
  },

  hero: {
    eyebrow: "Create&Scale · by Daive",
    headline: "Everything I know. Plus direct access to me.",
    accentWord: "direct",
    sub: "A full course and 1:1 mentorship inside a private Discord. One payment, unlimited access, yours for good. Watch the video, then decide.",
    primaryCta: { label: "Get Access — $750", href: "/checkout" },
    secondaryCta: { label: "What's inside", href: "#inside" },
    videoBadge: "Watch this before anything else",
    micro: ["Unlimited access", "1:1 mentorship included", "All sales final"],
    video: { src: "/vsl.mp4", poster: "/vsl-poster.jpg", embedUrl: "", duration: "9:09" },
  },

  whoAmI: {
    eyebrow: "Who am I",
    headline: "I was a lazy Fortnite kid.",
    accentWord: "lazy",
    photo: "", // EDIT: a real photo of you (e.g. "/daive.jpg")
    paragraphs: [
      "For a long time my whole day was a game. I wasn't building anything and I was fine with that.",
      "Then I tried YouTube — not to be famous, just to see what happened. It opened my eyes to how much money was actually moving through online business, and how little of it reaches the people watching.",
      "So I stopped watching. I spent the next stretch of my life working out how to get on the other side of it, and I got there.",
      "Create&Scale is that, handed to you directly — the whole system plus me in a Discord, so you're not guessing at the parts I already got wrong for you.",
    ],
    cta: { label: "Get Access — $750", href: "/checkout" },
  },

  inside: {
    eyebrow: "What's inside",
    headline: "Everything, for one price.",
    accentWord: "one",
    sub: "Named, not explained. The video walks you through exactly what each one covers.",
    pill: "Included",
    cards: [
      { n: "01", label: "Module 1", line1: "Client", line2: "Selection", tex: "grid",
        title: "Client Selection",
        body: "Who is actually worth building for — and who will waste three weeks of your life.", image: "" },
      { n: "02", label: "Module 2", line1: "The", line2: "Approach", tex: "diag",
        title: "The Approach",
        body: "Getting a yes from people who ignore almost everyone. Word for word.", image: "" },
      { n: "03", label: "Module 3", line1: "Product", line2: "Build", tex: "dots",
        title: "The Product Build",
        body: "Turning a yes into a finished digital product their brand can actually sell.", image: "" },
      { n: "04", label: "Module 4", line1: "The", line2: "Payday", tex: "grid",
        title: "The Payday",
        body: "The part almost everyone gets wrong — and why it decides whether this is a job or an asset.", image: "" },
      { n: "05", label: "Mentorship", line1: "1:1", line2: "Mentorship", tex: "diag",
        title: "Direct Access To Me",
        body: "Inside Discord. Bring me the deal, the build, or the thing that isn't working.", image: "" },
      { n: "06", label: "Community", line1: "The", line2: "Room", tex: "dots",
        title: "The Room",
        body: "Everyone in there is chasing the exact same outcome you are. That's the point.", image: "" },
    ],
  },

  steps: {
    eyebrow: "Getting in",
    headline: "Three steps. Two minutes.",
    accentWord: "Three",
    items: [
      {
        n: "01",
        title: "Watch the video",
        body: "Nine minutes. It explains the model properly — what it is, who it works on, and what you'd actually be doing.",
      },
      {
        n: "02",
        title: "Pay through Whop",
        body: "One payment on the checkout page. Nothing to install, no key to enter, no waiting on an email.",
      },
      {
        n: "03",
        title: "Log in with Whop",
        body: "Come back here and hit log in. Your purchase is read automatically and the course unlocks.",
      },
    ],
  },

  offer: {
    eyebrow: "Get access",
    headline: "One payment. Everything above. Unlimited access.",
    accentWord: "Unlimited",
    price: 750,
    currency: "USD",
    note: "one time · unlimited access",
    includes: [
      { lead: "The full course.", rest: "How to find the right people to work with, and how to build the digital products their brand is missing." },
      { lead: "1:1 mentorship with me,", rest: "hosted in Discord. Direct access — you ask, I answer." },
      { lead: "The room.", rest: "Everyone in there is chasing the exact same outcome you are." },
      { lead: "Every update, free.", rest: "New lessons land in your account automatically." },
    ],
    cta: "Get Access — $750",
    secure: "Secure checkout via Whop",
    refund: "All sales are final. No refunds.",
    refundDetail: "You get the entire course and the Discord the moment you pay, so there's nothing to return. Watch the video twice if you're unsure.",
    statutory:
      "The one exception is the statutory 14-day right of withdrawal for buyers in the EU, EEA and UK, which I honour because the law requires it.",
  },

  faq: {
    eyebrow: "Questions",
    headline: "Before you ask.",
    accentWord: "ask.",
    items: [
      { q: "What is this, actually?", a: "Watch the video — that's the honest answer. It's not me being cagey for effect: the moment I write the whole thing out in public it stops being worth anything. Nine minutes and you'll know exactly what it is and whether you want it." },
      { q: "Do I need to know how to code?", a: "No. Everything is built by directing AI rather than typing code. If you can read English and follow a checklist, you can do this." },
      { q: "Do I need an audience of my own?", a: "No. If you had one you'd probably be doing something else with it already." },
      { q: "What does the mentorship actually look like?", a: "A private Discord. You get direct access to me — bring a deal you're working on, a build that's stuck, or a message you're about to send. Everyone else in there is working toward the same outcome, so you're not figuring it out alone." },
      { q: "How do I get in after I pay?", a: "You pay on Whop, then come back and log in with the same Whop account. Access is read automatically — no key to enter, nothing to wait for." },
      { q: "Do you offer refunds?", a: "No. All sales are final. You get the whole course and the Discord the second the payment clears, so there is nothing to give back. Watch the video again if you're on the fence — I would rather you skip it than buy it unsure. The one exception is the statutory 14-day right of withdrawal for buyers in the EU, EEA and UK, which I honour because the law requires it." },
    ],
  },

  final: {
    headline: "Watch the video. Decide after.",
    accentWord: "after.",
    sub: "Nine minutes is all it takes to know if this is for you.",
    cta: { label: "Get Access — $750", href: "/checkout" },
  },

  footer: {
    blurb: "A course and mentorship by Daive. The whole system, in one place.",
    socials: [
      { label: "YouTube", href: "" },
      { label: "Instagram", href: "" },
      { label: "TikTok", href: "" },
      { label: "X", href: "" },
    ],
    legal: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Earnings disclaimer", href: "/earnings-disclaimer" },
    ],
    headings: { follow: "Follow", legal: "Legal" },
    copyright: "All rights reserved.",
    disclaimer: "Educational content only. Results are not typical and are not a guarantee of earnings. What you get out of this depends on the work you put in.",
  },

  checkout: {
    title: "Create&Scale — Full Access",
    sub: "One payment. Everything, forever.",
    lineItems: [
      { name: "Course access", detail: "All modules, unlimited, including everything added later." },
      { name: "Paid Discord access", detail: "1:1 mentorship with me, plus the room of people working toward the same outcome." },
    ],
    total: "Total due today",
    refundNotice: "All sales are final. No refunds.",
    afterTitle: "What happens next",
    after: [
      "You pay through Whop's secure checkout.",
      "You come back and log in with the same Whop account.",
      "The course unlocks and your Discord invite is waiting inside.",
    ],
    secure: "Secure checkout via Whop",
    terms: "By purchasing you agree to the Terms of Service, including the no-refund policy.",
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
    whoAmI: "Who am I",
    backHome: "Back to the site",
    lastUpdated: "Last updated",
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
