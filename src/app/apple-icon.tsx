import { ImageResponse } from "next/og";
import { MarkTile } from "@/ui/brand/MarkTile";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rundet die Ecken selbst ab – daher eine volle Kachel.
export default function AppleIcon() {
  return new ImageResponse(<MarkTile size={180} rounded={false} />, size);
}
