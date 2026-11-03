import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Skillora Academy";

export default function Image() {
  return ogCard({ glyph: "</>", label: "Learn to code · in Egyptian Arabic", meta: ["C++", "·", "Python", "·", "JavaScript", "·", "DSA"] });
}
