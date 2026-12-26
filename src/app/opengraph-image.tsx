import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const alt = "Secret Alley: Hear what people really think.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgCard({
    headlineLines: ["Hear what people", "really think."],
    subtitle: "Secret Alley · One private link for anonymous messages.",
    headlineSize: 88,
  });
}
