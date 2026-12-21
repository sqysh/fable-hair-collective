import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/AlbertSans-Regular.ttf")),
  readFile(join(process.cwd(), "assets/fonts/AlbertSans-Medium.ttf")),
]);

// Shared design for every page's social share image
export async function renderOgImage({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
}) {
  const [regular, medium] = await fonts;
  const domain = new URL(site.url).host;

  return new ImageResponse(
    <div
      tw="flex h-full w-full flex-col justify-between bg-[#f2f3ee] px-20 py-[72px] text-[#1b1c16]"
      style={{ fontFamily: "Albert Sans" }}
    >
      <div tw="flex flex-col">
        <span tw="text-[44px] font-medium tracking-[-0.44px]">
          {site.shortName}
        </span>
        <span tw="mt-1.5 text-[18px] tracking-[3.96px] text-[#63655a]">
          HAIR COLLECTIVE
        </span>
      </div>

      <div tw="flex flex-col">
        {eyebrow && (
          <span tw="mb-5 text-[22px] tracking-[3.96px] text-[#63655a]">
            {eyebrow.toUpperCase()}
          </span>
        )}
        <span tw="max-w-[1000px] text-[92px] font-medium leading-[94px] tracking-[-2.76px]">
          {title}
        </span>
      </div>

      <div tw="flex items-center border-t-2 border-[#1b1c16] pt-7 text-[24px] text-[#63655a]">
        <span tw="mr-3.5 h-3 w-3 rounded-full bg-[#565d33]" />
        {domain}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Albert Sans", data: regular, style: "normal", weight: 400 },
        { name: "Albert Sans", data: medium, style: "normal", weight: 500 },
      ],
    },
  );
}
