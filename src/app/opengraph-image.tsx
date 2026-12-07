import { ImageResponse } from "next/og";
import { content } from "@/content";
import { THEME, splitEmphasis } from "@/lib/client/site";

export const alt = "Dra. Vannia Maldonado — Otorrinolaringóloga en Mérida, Yucatán";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Best effort: fetch Fraunces italic from Google Fonts; fall back to the default font if offline.
async function loadFraunces(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@1,600&text=${encodeURIComponent(text)}`,
        { headers: { "User-Agent": "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1" } },
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image() {
  const parts = splitEmphasis("Rinoplastia *ultrasónica* en Mérida");
  const text = parts.map((p) => p.text).join("") + content.doctor.name + content.doctor.city;
  const font = await loadFraunces(text);
  const family = font ? "Fraunces" : "serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: THEME.bone,
          color: THEME.ink,
          padding: 80,
          fontFamily: family,
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 520, background: THEME.peach, opacity: 0.55, display: "flex" }} />
        <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: THEME.mochaDeep, display: "flex" }}>
          Rinoplastia ultrasónica
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 112, lineHeight: 1.05, fontStyle: "italic", fontWeight: 600, maxWidth: 940 }}>
          {parts.map((p, i) => (
            <span key={i} style={{ color: p.em ? THEME.mochaDeep : THEME.ink, marginRight: 24, display: "flex" }}>
              {p.text}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 44, display: "flex" }}>{content.doctor.name}</div>
          <div style={{ fontSize: 28, color: THEME.mochaDeep, display: "flex" }}>{content.doctor.city}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Fraunces", data: font, style: "italic", weight: 600 }] : undefined,
    },
  );
}
