export type PromptCategory = "all" | "casual" | "feedback" | "fun" | "thoughtful";

export interface PromptCategoryOption {
  id: PromptCategory;
  label: string;
}

export const PROMPT_CATEGORIES: PromptCategoryOption[] = [
  { id: "all", label: "All" },
  { id: "casual", label: "Casual" },
  { id: "feedback", label: "Feedback" },
  { id: "fun", label: "Fun" },
  { id: "thoughtful", label: "Thoughtful" },
];

export const PROMPT_BANK: Record<Exclude<PromptCategory, "all">, string[]> = {
  casual: [
    "What is something small that made your week better?",
    "Any good song, album, or playlist you have on repeat lately?",
    "What is a book, show, or movie you always end up recommending?",
    "Are you more of a morning person or a late-night person?",
    "What is a hobby you want to try when you have a free weekend?",
    "What is your go-to comfort food after a long day?",
    "What is the best place you have visited recently?",
    "How do you usually unwind when you want to switch off?",
    "What is one app or tool you actually enjoy using every day?",
    "Coffee, tea, or something else entirely?",
    "What is something new you picked up in the last few months?",
    "Do you have a favorite way to spend a slow Sunday?",
    "What kind of weather puts you in the best mood?",
    "What is a podcast or video channel worth catching up on?",
    "What is the last thing that made you genuinely laugh?",
    "Do you prefer planning things out or keeping plans loose?",
    "What is one habit you are quietly glad you started?",
    "What is a meal you could happily cook every week?",
    "What is the best recommendation a friend has given you lately?",
    "Are you reading or watching anything good right now?",
    "What is a simple daily routine you never skip?",
    "What is one skill you wish you had more time to practice?",
    "What is a city or neighborhood you would love to spend a month in?",
    "What is something you are looking forward to soon?",
  ],
  feedback: [
    "What is one thing I did well recently that I should keep doing?",
    "If you could suggest one small improvement to my work, what would it be?",
    "What part of my latest project or post felt unclear?",
    "What would you love to see me share or write about next?",
    "Was there a moment recently where I explained something really well?",
    "What is one thing you wish I spent more time on?",
    "What is a detail about my work that stood out to you?",
    "If we worked together again, what would make it go even smoother?",
    "Is there a topic you think I should dive deeper into?",
    "What felt most helpful about our last conversation or meeting?",
    "What is one honest piece of advice you think I could use right now?",
    "What impression did my work give you the first time you saw it?",
    "What question do you wish I had answered more clearly?",
    "What is one thing I tend to overcomplicate?",
    "Which of my recent ideas felt the most useful to you?",
    "What could I shorten or simplify to make things easier to follow?",
    "What is a strength of mine you think I might underestimate?",
    "If you were in my shoes this month, what would you focus on first?",
    "What made it easy or hard to follow along with what I shared?",
    "What is one thing I should try doing differently next time?",
    "What kind of updates or posts do you enjoy getting from me most?",
    "Where do you think I could be a little bolder?",
    "What is something I handled better than I might realize?",
    "If you could leave me one quick note for my next project, what would it say?",
  ],
  fun: [
    "If you could skip the commute forever and teleport anywhere, where first?",
    "What is a harmless unpopular opinion you stand by?",
    "Which fictional world would you actually want to live in?",
    "If you had to eat one cuisine for a year, which one wins?",
    "What song belongs on the soundtrack of your week?",
    "If you could learn one skill overnight with zero effort, what is it?",
    "What is the best movie to rewatch when you cannot pick something new?",
    "Would you rather explore deep space or the bottom of the ocean?",
    "What is a random fun fact that still surprises you?",
    "If you opened a tiny cafe, what would be the signature item?",
    "What childhood game or show holds up way better than expected?",
    "Which superpower would be the most useful in ordinary everyday life?",
    "If tomorrow had no alarms and no plans, what is your first move?",
    "What is the most oddly specific thing that makes you happy?",
    "Cats, dogs, or admiring both from a comfortable distance?",
    "If you could pause time for one hour every day, how would you use it?",
    "What is a trend you secretly hope makes a comeback?",
    "What is the funniest mistake you have made while learning something new?",
    "If you could sit in on any historical event, which one?",
    "Sweet breakfast or savory breakfast?",
    "What is a tiny luxury that feels completely worth it?",
    "If you wrote a book about your year, what would the title be?",
    "What is the weirdest compliment you have ever received?",
    "What board game or party game always gets competitive?",
  ],
  thoughtful: [
    "What is a piece of advice that stuck with you longer than you expected?",
    "What belief or mind-set have you changed your mind about over time?",
    "What is something you are proud of that most people never notice?",
    "What usually helps you reset when you feel stuck?",
    "What quality do you appreciate most in a good friend?",
    "What is a lesson you learned the hard way that turned out to be useful?",
    "What does a really good day actually look like for you?",
    "Who is someone who quietly influenced how you think?",
    "What is something you wish more people talked about honestly?",
    "How do you tell the difference between being busy and making progress?",
    "What is a small compliment you still remember from years ago?",
    "What part of your routine brings you the most calm?",
    "What is a goal you are working toward slowly right now?",
    "When do you feel most like yourself?",
    "What is one thing you used to worry about that matters much less now?",
    "What kind of conversation always leaves you energized?",
    "What is something kind someone did for you that you never forgot?",
    "What helps you stay curious when life gets repetitive?",
    "What is a book or story that genuinely changed how you see things?",
    "What boundary has made your life noticeably better?",
    "What is something you would tell your younger self from five years ago?",
    "What gives you the most confidence when starting something new?",
    "What do you value more right now: novelty or consistency?",
    "What is one question you think more people should ask themselves?",
  ],
};

const ALL_PROMPTS: string[] = [
  ...PROMPT_BANK.casual,
  ...PROMPT_BANK.feedback,
  ...PROMPT_BANK.fun,
  ...PROMPT_BANK.thoughtful,
];

function getPool(category: PromptCategory): string[] {
  return category === "all" ? ALL_PROMPTS : PROMPT_BANK[category];
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function isPromptCategory(value: string | null | undefined): value is PromptCategory {
  return (
    value === "all" ||
    value === "casual" ||
    value === "feedback" ||
    value === "fun" ||
    value === "thoughtful"
  );
}

/**
 * Picks `count` random prompts from a category while avoiding recently seen
 * items. If fewer than `count` unseen items remain, it wraps around cleanly
 * so the returned set is always full and distinct.
 */
export function pickPrompts(
  category: PromptCategory = "all",
  count = 3,
  seen: string[] = []
): string[] {
  const pool = getPool(category);
  const seenSet = new Set(seen);
  const unseen = pool.filter((item) => !seenSet.has(item));

  if (unseen.length >= count) {
    return shuffle(unseen).slice(0, count);
  }

  const picked = shuffle(unseen);
  const pickedSet = new Set(picked);
  const remainder = shuffle(pool.filter((item) => !pickedSet.has(item)));
  return [...picked, ...remainder].slice(0, count);
}

/** Stable initial prompts for SSR so hydration always matches cleanly. */
export const INITIAL_PROMPTS: string[] = [
  PROMPT_BANK.feedback[0],
  PROMPT_BANK.casual[2],
  PROMPT_BANK.thoughtful[0],
];
