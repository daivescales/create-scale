export type NavLink = {
  label: string;
  href: string;
};

export type Cta = {
  label: string;
  href: string;
};

export type VideoConfig = {
  src: string;
  poster: string;
  embedUrl: string;
};

export type ProblemPoint = {
  title: string;
  body: string;
};

export type ModelStep = {
  number: string;
  title: string;
  body: string;
};

export type PathContent = {
  tag: string;
  title: string;
  subtitle: string;
  rail: string;
  deal: string;
  dealDetail: string;
  why: string;
  deliverables: readonly string[];
};

export type CurriculumModule = {
  number: string;
  title: string;
  summary: string;
  lessons: readonly string[];
};

export type FilterList = {
  title: string;
  items: readonly string[];
};

export type ResultStat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  handle: string;
  avatar: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Site = {
  brand: {
    name: string;
    product: string;
    tagline: string;
    domain: string;
  };
  nav: {
    links: readonly NavLink[];
    cta: Cta;
  };
  hero: {
    eyebrow: string;
    headline: string;
    headlineAccentWord: string;
    sub: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    videoBadge: string;
    soundHint: string;
    underVideo: string;
    video: VideoConfig;
  };
  trustBar: readonly string[];
  problem: {
    eyebrow: string;
    headline: string;
    body: string;
    points: readonly ProblemPoint[];
  };
  model: {
    eyebrow: string;
    headline: string;
    sub: string;
    steps: readonly ModelStep[];
  };
  paths: {
    eyebrow: string;
    headline: string;
    sub: string;
    physical: PathContent;
    digital: PathContent;
    footnote: string;
  };
  curriculum: {
    eyebrow: string;
    headline: string;
    sub: string;
    modules: readonly CurriculumModule[];
  };
  forWho: {
    eyebrow: string;
    headline: string;
    for: FilterList;
    notFor: FilterList;
  };
  results: {
    eyebrow: string;
    headline: string;
    sub: string;
    stats: readonly ResultStat[];
    testimonials: readonly Testimonial[];
  };
  pricing: {
    eyebrow: string;
    headline: string;
    sub: string;
    price: number;
    compareAt: number;
    currency: string;
    billingNote: string;
    includes: readonly string[];
    cta: Cta;
    guarantee: string;
    urgency: string;
  };
  faq: {
    eyebrow: string;
    headline: string;
    items: readonly FaqItem[];
  };
  finalCta: {
    headline: string;
    sub: string;
    cta: Cta;
  };
  footer: {
    blurb: string;
    socials: readonly SocialLink[];
    legal: readonly NavLink[];
    disclaimer: string;
  };
};
