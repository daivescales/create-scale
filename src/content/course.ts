import type { InsideCard } from "@/content/site";
import { site } from "@/content/site";

export type Lesson = {
  slug: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
};

export type CourseModule = {
  slug: string;
  n: string;
  title: string;
  summary: string;
  card: InsideCard;
  lessons: Lesson[];
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function lessons(items: Array<[string, string, string]>): Lesson[] {
  return items.map(([title, description, duration]) => ({
    slug: slugify(title),
    title,
    description,
    videoUrl: "",
    duration,
  }));
}

const [card1, card2, card3, card4] = site.inside.cards;

const seeded: CourseModule[] = [
  {
    slug: "client-selection",
    n: "01",
    title: card1.title,
    summary: card1.body,
    card: card1,
    lessons: lessons([
      ["Who is worth the time", "How to tell a real buyer from someone who will burn three weeks.", "11:20"],
      ["The filter", "A short list of checks before you write a single message.", "09:14"],
      ["Where they already are", "Reading a market without guessing or copying the loudest person in it.", "13:02"],
      ["Pick one lane", "Why splitting attention across five names is how this dies in week two.", "08:40"],
      ["Selection worksheet", "Fill this in before you send anything.", "10:18"],
    ]),
  },
  {
    slug: "the-approach",
    n: "02",
    title: card2.title,
    summary: card2.body,
    card: card2,
    lessons: lessons([
      ["The first message", "Word for word: how the first note is structured and why.", "12:44"],
      ["Follow-ups that do not beg", "The cadence that gets a yes without sounding like a chase.", "09:18"],
      ["Handling silence", "What to do when nothing comes back, without spinning a new offer.", "08:05"],
      ["The call", "How to run the conversation so they leave knowing what happens next.", "15:21"],
      ["Objections", "The four that show up every time, and the answers that close them.", "11:36"],
    ]),
  },
  {
    slug: "the-product-build",
    n: "03",
    title: card3.title,
    summary: card3.body,
    card: card3,
    lessons: lessons([
      ["Scope it to days", "What belongs in v1 and what you are not allowed to add yet.", "09:50"],
      ["Directing the build", "How to brief AI so you get a finished thing instead of a pile of files.", "16:08"],
      ["Ship checklist", "Domain, payments, page, and access — in that order.", "12:27"],
      ["QA pass", "The short list that catches the stuff that makes people bounce.", "08:33"],
      ["Go live", "The actual sequence from private to paid.", "10:55"],
    ]),
  },
  {
    slug: "the-payday",
    n: "04",
    title: card4.title,
    summary: card4.body,
    card: card4,
    lessons: lessons([
      ["Price without flinching", "How to set the number so you are not working for a wage in disguise.", "11:14"],
      ["Collecting", "Checkout, access, and what to send the moment they pay.", "09:02"],
      ["Delivery that sticks", "How to hand over the work so it does not come back as unpaid revisions.", "10:40"],
      ["Keep the relationship", "What happens after payday so this is not a one-off.", "08:58"],
      ["Payday mistakes", "The part almost everyone gets wrong, with examples.", "13:19"],
    ]),
  },
];

export const modules = seeded;

export function getModule(slug: string) {
  return modules.find((mod) => mod.slug === slug) ?? null;
}

export function getLesson(moduleSlug: string, lessonSlug: string) {
  const mod = getModule(moduleSlug);
  if (!mod) return null;
  const lesson = mod.lessons.find((item) => item.slug === lessonSlug) ?? null;
  if (!lesson) return null;
  return { module: mod, lesson };
}

export function lessonId(moduleSlug: string, lessonSlug: string) {
  return `${moduleSlug}/${lessonSlug}`;
}

export function allLessons() {
  return modules.flatMap((mod) =>
    mod.lessons.map((lesson, index) => ({
      module: mod,
      lesson,
      index,
      id: lessonId(mod.slug, lesson.slug),
    })),
  );
}

export function getAdjacent(moduleSlug: string, lessonSlug: string) {
  const list = allLessons();
  const index = list.findIndex(
    (item) => item.module.slug === moduleSlug && item.lesson.slug === lessonSlug,
  );
  if (index < 0) return { prev: null, next: null };
  return {
    prev: list[index - 1] ?? null,
    next: list[index + 1] ?? null,
  };
}
