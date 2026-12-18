import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const size = { width: 96, height: 96 };
export const contentType = "image/png";
export const alt = "Leonardo Web Services";

export default async function Icon() {
  // Se usa el logo original blanco de Leonardo, sobre negro.
  const logo = await readFile(join(process.cwd(), "public", "logo-blanco.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#080808",
          borderRadius: 20,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt=""
          width={84}
          height={84}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    size
  );
}
