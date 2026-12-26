import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/siteUrl";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const handle = decodeURIComponent(username);
  const title = `Send a message to @${handle}`;
  const description = `Send an anonymous note to @${handle} on Secret Alley. No account, name, or email is needed.`;
  const pageUrl = `${getSiteUrl()}/${encodeURIComponent(handle)}`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} · Secret Alley`,
      description,
      type: "profile",
      url: pageUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Secret Alley`,
      description,
    },
  };
}

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}
