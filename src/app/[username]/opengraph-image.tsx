import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const alt = "Send an anonymous message on Secret Alley";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function ProfileOpenGraphImage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const safeUsername = decodeURIComponent(username).slice(0, 20);
  const headlineSize = safeUsername.length > 12 ? 70 : 84;

  return renderOgCard({
    headlineLines: ["Send a message", `to @${safeUsername}.`],
    subtitle: "Completely anonymous on Secret Alley. No account needed.",
    headlineSize,
  });
}
