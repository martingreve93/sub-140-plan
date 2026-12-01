import { ImageResponse } from "next/og";

const SIZES = new Set([180, 192, 512]);

/** Home Screen / PWA icon rendered on demand: /icons/180, /icons/192, /icons/512. */
export async function GET(_request: Request, context: { params: Promise<{ size: string }> }) {
  const { size: raw } = await context.params;
  const size = Number(raw);
  if (!SIZES.has(size)) return new Response("Not found", { status: 404 });

  const u = size / 100;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#14181d",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 13 * u, letterSpacing: 5 * u, color: "#b9c0c8", fontWeight: 700 }}>SUB</div>
        <div style={{ display: "flex", fontSize: 40 * u, fontWeight: 700, lineHeight: 1, marginTop: 2 * u }}>1:40</div>
        <div style={{ display: "flex", width: 46 * u, height: 5 * u, marginTop: 7 * u, background: "#c4122f", borderRadius: 3 * u }} />
      </div>
    ),
    { width: size, height: size, headers: { "cache-control": "public, max-age=604800" } },
  );
}
