import { isPromptCategory, pickPrompts, type PromptCategory } from "@/data/prompts";

export async function POST(req: Request) {
  let category: PromptCategory = "all";
  let exclude: string[] = [];

  try {
    const body = await req.json();
    if (isPromptCategory(body?.category)) {
      category = body.category;
    }
    if (Array.isArray(body?.exclude)) {
      exclude = body.exclude.filter((item: unknown): item is string => typeof item === "string");
    }
  } catch {
    // Allow empty POST body with default parameters.
  }

  const prompts = pickPrompts(category, 3, exclude);
  return Response.json({ success: true, prompts, category });
}
