import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/lib/constants";

export const alt = `${SITE.shortName} – ${SITE.claim}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const iconBuffer = await readFile(
    join(process.cwd(), "public/logo/nexora-icon-512-transparent.png")
  );
  const iconSrc = `data:image/png;base64,${iconBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "90px",
          background: "linear-gradient(135deg, #070a14 0%, #0b1226 55%, #0f172a 100%)",
        }}
      >
        <img src={iconSrc} width={110} height={110} alt="" />
        <div
          style={{
            marginTop: 48,
            fontSize: 64,
            fontWeight: 600,
            color: "#F7F9FC",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Nexora Systems
        </div>
        <div style={{ marginTop: 20, fontSize: 32, color: "#38BDF8" }}>
          {SITE.claim}
        </div>
      </div>
    ),
    { ...size }
  );
}
