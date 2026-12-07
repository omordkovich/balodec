import { markDataUrl } from "./brand-svg";

// Bildmarke auf blauer Kachel - für generierte PNG-Icons (ImageResponse).
export function MarkTile({ size, rounded = true }: { size: number; rounded?: boolean }) {
  const markSize = Math.round(size * 0.72);
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1f3b64",
        borderRadius: rounded ? size * 0.22 : 0,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={markDataUrl("#9fd3f7")} width={markSize} height={markSize} alt="BALODEC-Bildmarke: O mit Taube" />
    </div>
  );
}
