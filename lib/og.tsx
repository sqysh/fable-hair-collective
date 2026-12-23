import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) =>
  readFile(join(process.cwd(), "assets/fonts", file));
const fonts = Promise.all([
  font("AlbertSans-Regular.ttf"),
  font("AlbertSans-Medium.ttf"),
  font("BodoniModa-Regular.woff"),
  font("BodoniModa-Italic.woff"),
  font("Caveat-Regular.woff"),
]);

// The salon's logo in white, for the shop window and the hanging sign
const logo = readFile(join(process.cwd(), "public/logo-white.svg")).then(
  (file) => `data:image/svg+xml;base64,${file.toString("base64")}`,
);

const svg = (body: string, width: number, height: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${body}</svg>`,
  )}`;

// Running-bond brick, for the pillar and (warmer, flatter) the sidewalk pavers
const brick = (
  width: number,
  height: number,
  colors: string[],
  mortar: string,
) => {
  let body = `<rect width="${width}" height="${height}" fill="${mortar}"/>`;
  for (let row = 0; row * 10 < height; row++) {
    for (let col = -1; col * 24 < width; col++) {
      const x = col * 24 + (row % 2 ? 12 : 0) + 1;
      const fill = colors[(row * 7 + col * 3 + 9) % colors.length];
      body += `<rect x="${x}" y="${row * 10 + 1}" width="22" height="8" fill="${fill}"/>`;
    }
  }
  return svg(body, width, height);
};

// A grid of glass blocks under the shop window
const glassBlocks = (width: number, height: number) => {
  let body = `<rect width="${width}" height="${height}" fill="#c9d0cc"/>`;
  for (let y = 4; y < height; y += 22) {
    for (let x = 4; x < width; x += 22) {
      body += `<rect x="${x}" y="${y}" width="18" height="18" rx="2" fill="#e8eeeb"/>`;
    }
  }
  return svg(body, width, height);
};

// The window plants as leaves: [left, bottom, angle], in the glass's own coordinates
const FIG_LEAVES = [
  [40, 176, -30],
  [58, 184, 25],
  [46, 160, 15],
  [62, 150, -20],
  [34, 140, -45],
  [60, 124, 35],
  [44, 112, -10],
  [30, 96, -35],
  [62, 92, 20],
  [48, 196, 5],
];
const MONSTERA_LEAVES = [
  [150, 34, -35],
  [166, 46, -12],
  [184, 44, 13],
  [196, 32, 38],
  [158, 26, -60],
  [190, 24, 61],
];

const PILLAR = brick(
  46,
  410,
  ["#b5553f", "#c0634a", "#a84c38", "#c66d52"],
  "#e8ddd0",
);
const SIDEWALK = brick(
  1200,
  56,
  ["#8a5a4a", "#7c4f41", "#95634f", "#835446"],
  "#6a463a",
);
const BLOCKS = glassBlocks(250, 88);

// Every page's share image: the storefront from the home page on its moss wall, with the
// page's headline beside it. `accent` is set in italic after the title, like "Come in."
export async function renderOgImage({
  title,
  accent,
  eyebrow,
  note,
}: {
  title: string;
  accent?: string;
  eyebrow?: string;
  note?: string;
}) {
  const [[regular, medium, bodoni, bodoniItalic, caveat], logoUrl] =
    await Promise.all([fonts, logo]);
  const logoImage = (width: number, height: number) => (
    <div
      tw="flex"
      style={{
        width,
        height,
        backgroundImage: `url("${logoUrl}")`,
        backgroundSize: "100% 100%",
      }}
    />
  );
  const address = site.business.address;
  const titleSize = title.length + (accent?.length ?? 0) > 18 ? 64 : 92;

  return new ImageResponse(
    <div
      tw="relative flex h-full w-full"
      style={{
        fontFamily: "Albert Sans",
        backgroundImage: "linear-gradient(135deg, #5d653c 0%, #3c4224 100%)",
      }}
    >
      {/* Trim line around the wall, as on the site */}
      <div
        tw="absolute flex"
        style={{
          left: 28,
          right: 28,
          top: 28,
          height: 544,
          border: "1.5px solid rgba(244, 243, 236, 0.3)",
        }}
      />

      {/* Headline on the left */}
      <div
        tw="absolute flex flex-col"
        style={{ left: 80, top: 96, width: 470, color: "#f4f3ec" }}
      >
        <span
          tw="text-[20px] font-medium"
          style={{ letterSpacing: 4.4, color: "#dfe1cf" }}
        >
          {(eyebrow ?? site.name).toUpperCase()}
        </span>
        <span
          tw="mt-5 flex flex-wrap"
          style={{
            fontFamily: "Bodoni Moda",
            fontSize: titleSize,
            lineHeight: 1.02,
            letterSpacing: -1,
          }}
        >
          {title}
          {accent && (
            <span style={{ fontStyle: "italic", marginLeft: titleSize * 0.22 }}>
              {accent}
            </span>
          )}
        </span>
        {note && (
          <span
            tw="mt-6 text-[38px]"
            style={{ fontFamily: "Caveat", color: "#f4f3ec" }}
          >
            {note}
          </span>
        )}
      </div>
      {address && (
        <span
          tw="absolute text-[22px]"
          style={{ left: 80, top: 512, color: "#dfe1cf" }}
        >
          {address.street} · {address.city}, {address.region}
        </span>
      )}

      {/* Shop window: transom, glass with the light across it, a fig, and glass blocks below */}
      <div
        tw="absolute flex flex-col"
        style={{ left: 566, top: 170, width: 250, height: 390 }}
      >
        <div
          tw="relative flex"
          style={{
            height: 302,
            border: "9px solid #d4d5ce",
            backgroundImage:
              "linear-gradient(115deg, #26302b 0%, #26302b 38%, #344038 38%, #344038 52%, #26302b 52%, #26302b 100%)",
          }}
        >
          <div
            tw="absolute flex"
            style={{
              left: 0,
              right: 0,
              top: 56,
              height: 8,
              background: "#d4d5ce",
            }}
          />
          {/* Fig in its pot: leaves up a thin trunk */}
          <div
            tw="absolute flex"
            style={{
              left: 46,
              bottom: 6,
              width: 26,
              height: 30,
              background: "#2f3230",
            }}
          />
          <div
            tw="absolute flex"
            style={{
              left: 57,
              bottom: 34,
              width: 4,
              height: 150,
              background: "#5a4634",
            }}
          />
          {FIG_LEAVES.map(([x, y, turn]) => (
            <div
              key={`${x}-${y}`}
              tw="absolute flex"
              style={{
                left: x,
                bottom: y,
                width: 24,
                height: 15,
                borderRadius: "50%",
                background: y % 2 ? "#5f9150" : "#4f7f42",
                transform: `rotate(${turn}deg)`,
              }}
            />
          ))}
          {/* Monstera on the sill: a white pot and a fan of broad leaves */}
          <div
            tw="absolute flex"
            style={{
              left: 170,
              bottom: 6,
              width: 28,
              height: 24,
              background: "#f1efe8",
            }}
          />
          {MONSTERA_LEAVES.map(([x, y, turn]) => (
            <div
              key={`${x}-${y}`}
              tw="absolute flex"
              style={{
                left: x,
                bottom: y,
                width: 34,
                height: 22,
                borderRadius: "50%",
                background: turn % 2 ? "#4f7d40" : "#5c8c4b",
                transform: `rotate(${turn}deg)`,
              }}
            />
          ))}
          {/* The logo decal on the glass, in front of the plants */}
          <div tw="absolute flex" style={{ left: 74, top: 86, opacity: 0.92 }}>
            {logoImage(110, 96)}
          </div>
        </div>
        <div tw="flex" style={{ height: 6, background: "#d4d5ce" }} />
        <div
          tw="flex"
          style={{ height: 82, backgroundImage: `url("${BLOCKS}")` }}
        />
      </div>

      {/* Door: white frame, transom, "92", the glass with the Fable decal, three panels, steps */}
      <div
        tw="absolute flex flex-col items-center"
        style={{
          left: 822,
          top: 170,
          width: 152,
          height: 390,
          background: "#e2e1d8",
        }}
      >
        <div
          tw="flex"
          style={{
            marginTop: 10,
            width: 128,
            height: 50,
            background: "#2e3430",
            border: "5px solid #f4f3ec",
          }}
        />
        <div
          tw="flex flex-col items-center"
          style={{
            marginTop: 10,
            width: 128,
            height: 292,
            background: "#f7f6f0",
          }}
        >
          <div
            tw="flex items-center justify-center text-[16px]"
            style={{
              marginTop: 10,
              width: 90,
              height: 24,
              border: "2px solid #d8d7ce",
              color: "#9aa0a6",
              letterSpacing: 1.5,
            }}
          >
            {address?.street.split(" ")[0] ?? "92"}
          </div>
          <div
            tw="flex flex-col items-center justify-center"
            style={{
              marginTop: 10,
              width: 92,
              height: 92,
              background: "#26302b",
              color: "#f4f3ec",
            }}
          >
            <span
              style={{
                fontFamily: "Bodoni Moda",
                fontStyle: "italic",
                fontSize: 28,
              }}
            >
              Fable
            </span>
            <div
              tw="flex"
              style={{ width: 56, height: 1, background: "#dfe1cf" }}
            />
            <span
              style={{ fontFamily: "Bodoni Moda", fontSize: 9, marginTop: 3 }}
            >
              Hair Collective
            </span>
          </div>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              tw="flex"
              style={{
                marginTop: 10,
                width: 92,
                height: 38,
                border: "2px solid #dcdbd2",
              }}
            />
          ))}
        </div>
        <div
          tw="flex"
          style={{ width: 152, height: 14, background: "#cfcec5" }}
        />
        <div
          tw="flex"
          style={{ width: 152, height: 14, background: "#bdbcb3" }}
        />
      </div>
      {/* Brass knob */}
      <div
        tw="absolute flex rounded-full"
        style={{
          left: 838,
          top: 372,
          width: 11,
          height: 11,
          background: "#c9a24e",
        }}
      />

      {/* Brick pillar, with the blade sign hanging off it */}
      <div
        tw="absolute flex"
        style={{
          left: 974,
          top: 150,
          width: 46,
          height: 410,
          backgroundImage: `url("${PILLAR}")`,
        }}
      />
      <div
        tw="absolute flex"
        style={{
          left: 1020,
          top: 206,
          width: 98,
          height: 4,
          background: "#1f211c",
        }}
      />
      {[1036, 1104].map((x) => (
        <div
          key={x}
          tw="absolute flex"
          style={{
            left: x,
            top: 210,
            width: 2,
            height: 18,
            background: "#1f211c",
          }}
        />
      ))}
      <div
        tw="absolute flex flex-col items-center justify-center"
        style={{
          left: 1022,
          top: 228,
          width: 100,
          height: 118,
          background: "#3f4526",
          border: "2px solid #f4f3ec",
          borderRadius: 6,
          color: "#f4f3ec",
        }}
      >
        {logoImage(90, 79)}
      </div>

      {/* Walk-ins welcome sidewalk sign */}
      <div
        tw="absolute flex items-center justify-center text-center"
        style={{
          left: 1046,
          top: 470,
          width: 94,
          height: 106,
          background: "#24271f",
          border: "5px solid #6b4a32",
          color: "#f4f3ec",
          fontFamily: "Caveat",
          fontSize: 24,
          lineHeight: 1.05,
        }}
      >
        walk-ins welcome!
      </div>

      {/* Brick sidewalk and granite curb */}
      <div
        tw="absolute flex"
        style={{
          left: 0,
          top: 560,
          width: 1200,
          height: 56,
          backgroundImage: `url("${SIDEWALK}")`,
        }}
      />
      <div
        tw="absolute flex"
        style={{
          left: 0,
          right: 0,
          top: 612,
          height: 18,
          background: "#9c9b94",
        }}
      />
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Albert Sans", data: regular, style: "normal", weight: 400 },
        { name: "Albert Sans", data: medium, style: "normal", weight: 500 },
        { name: "Bodoni Moda", data: bodoni, style: "normal", weight: 400 },
        {
          name: "Bodoni Moda",
          data: bodoniItalic,
          style: "italic",
          weight: 400,
        },
        { name: "Caveat", data: caveat, style: "normal", weight: 400 },
      ],
    },
  );
}
