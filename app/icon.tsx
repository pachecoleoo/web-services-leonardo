import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const size = { width: 128, height: 128 };
export const contentType = "image/png";
export const alt = "Leonardo Web Services";

export default async function Icon() {
  const logo = await readFile(join(process.cwd(), "public", "logo-blanco.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: "transparent",
        }}
      >
        {/* El logo compacto ocupa prácticamente todo el favicon, sin placa de fondo. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          width={166}
          height={166}
          alt=""
          style={{
            display: "block",
            objectFit: "contain",
            flexShrink: 0,
            maxWidth: "none",
          }}
        />
      </div>
    ),
    size
  );
}
