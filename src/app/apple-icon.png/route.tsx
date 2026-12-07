import { ImageResponse } from "next/og";
import { MarkTile } from "@/ui/brand/MarkTile";

// Apple-Touch-Icon (180×180). iOS rundet die Ecken selbst ab - daher eine volle Kachel.
export function GET() {
  return new ImageResponse(<MarkTile size={180} rounded={false} />, { width: 180, height: 180 });
}
