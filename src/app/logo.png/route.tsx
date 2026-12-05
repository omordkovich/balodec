import { ImageResponse } from "next/og";
import { MarkTile } from "@/ui/brand/MarkTile";

// Fester Logo-Pfad (/logo.png, 512×512) für JSON-LD und das Web-App-Manifest.
// Google verlangt für das Organisations-Logo ein Rasterbild.
export function GET() {
  return new ImageResponse(<MarkTile size={512} rounded={false} />, { width: 512, height: 512 });
}
