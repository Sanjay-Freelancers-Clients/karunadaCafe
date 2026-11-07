import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Karunaada Cafe: tea and coffee franchise from ₹1.49 Lakh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const src = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", gap: 64, padding: 96, background: "#2b1609", color: "#fff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={280} height={280} style={{ borderRadius: 999 }} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700 }}>Karunaada Cafe</div>
          <div style={{ fontSize: 36, color: "#c8962e", marginTop: 16 }}>Tea & filter coffee franchise</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.75)", marginTop: 40 }}>Chai from ₹12. Franchise from ₹1.49 Lakh.</div>
        </div>
      </div>
    ),
    size,
  );
}
