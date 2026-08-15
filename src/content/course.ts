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
  lessons: Lesson[];
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function lessons(
  items: Array<[string, string, string]>,
): Lesson[] {
  return items.map(([title, description, duration]) => ({
    slug: slugify(title),
    title,
    description,
    videoUrl: "",
    duration,
  }));
}

const seeded: CourseModule[] = [
  {
    slug: "the-reset",
    n: site.inside.modules[0].n,
    title: site.inside.modules[0].title,
    summary: site.inside.modules[0].body,
    lessons: lessons([
      ["Why you are stuck", "The habits and offers that keep people on the watching side of the screen.", "08:20"],
      ["Kill the wrong work", "A checklist of what to stop this week so the rest of the course can land.", "11:04"],
      ["The only scoreboard", "What to measure instead of views, followers, or hours worked.", "09:41"],
      ["Set the week up", "How to block time and tools so module two is not another saved tab.", "07:18"],
      ["Reset audit", "Walk through your current setup and mark what stays.", "12:02"],
    ]),
  },
  {
    slug: "the-signal",
    n: site.inside.modules[1].n,
    title: site.inside.modules[1].title,
    summary: site.inside.modules[1].body,
    lessons: lessons([
      ["Where the opening lives", "How to read a market without guessing or copying the loudest person in it.", "13:10"],
      ["Filter noise", "The three checks that separate a real opening from a trend.", "10:22"],
      ["Pick one lane", "Why splitting attention across five ideas is how this dies in week two.", "08:47"],
      ["Proof before you build", "What to collect so you are not building into a void.", "14:05"],
      ["Signal worksheet", "Fill this in before you write a single line of copy.", "09:30"],
    ]),
  },
  {
    slug: "the-approach",
    n: site.inside.modules[2].n,
    title: site.inside.modules[2].title,
    summary: site.inside.modules[2].body,
    lessons: lessons([
      ["The first message", "Word for word: how the first note is structured and why.", "12:44"],
      ["Follow-ups that do not beg", "The cadence that gets a yes without sounding like a chase.", "09:18"],
      ["Handling silence", "What to do when nothing comes back, without spinning a new offer.", "08:05"],
      ["The call", "How to run the conversation so they leave knowing what happens next.", "15:21"],
      ["Objections", "The four that show up every time, and the answers that close them.", "11:36"],
      ["Approach library", "Worked examples you can adapt, not copy blindly.", "10:12"],
    ]),
  },
  {
    slug: "the-build",
    n: site.inside.modules[3].n,
    title: site.inside.modules[3].title,
    summary: site.inside.modules[3].body,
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
    n: site.inside.modules[4].n,
    title: site.inside.modules[4].title,
    summary: site.inside.modules[4].body,
    lessons: lessons([
      ["Price without flinching", "How to set the number so you are not working for a wage in disguise.", "11:14"],
      ["Collecting", "Checkout, access, and what to send the moment they pay.", "09:02"],
      ["Delivery that sticks", "How to hand over the work so it does not come back as unpaid revisions.", "10:40"],
      ["Keep the relationship", "What happens after payday so this is not a one-off.", "08:58"],
      ["Payday mistakes", "The part almost everyone gets wrong, with examples.", "13:19"],
    ]),
  },
  {
    slug: "the-compound",
    n: site.inside.modules[5].n,
    title: site.inside.modules[5].title,
    summary: site.inside.modules[5].body,
    lessons: lessons([
      ["Stop doing one at a time", "What changes when the second and third sit on the first.", "12:31"],
      ["Systems, not heroics", "The weekly loop that keeps this moving without a 14-hour day.", "10:16"],
      ["Hiring the next piece", "What to hand off first, and what you still have to do yourself.", "09:44"],
      ["Protect the asset", "How to keep the thing from turning back into a job.", "08:22"],
      ["Compound plan", "A 90-day map you fill in with your actual numbers.", "14:07"],
    ]),
  },
  {
    slug: "the-vault",
    n: "Bonus",
    title: site.inside.bonus.title,
    summary: site.inside.bonus.body,
    lessons: lessons([
      ["Scripts", "Every script from the approach, ready to copy and rewrite in your voice.", "06:40"],
      ["Templates", "Pages, checklists, and briefs used in the build.", "07:12"],
      ["Prompts", "The prompts that actually produce usable output, with the settings attached.", "08:05"],
      ["Swipe file", "Worked examples with the names removed.", "05:50"],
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
