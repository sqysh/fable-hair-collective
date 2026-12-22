"use server";

import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { site } from "@/lib/site";
import {
  feedbackSchema,
  sqyshWidgetEventSchema,
  type FeedbackKind,
} from "@/lib/sqysh/widget";

// Sqysh, who builds the site. Widget messages go here, not to the salon
const DEVELOPER_EMAIL = "greg@sqysh.com";

const LABELS: Record<FeedbackKind, string> = {
  comment: "Feedback",
  feature: "Feature request",
  website: "Website inquiry",
};

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview/i;

export type FeedbackResult = { ok: true } | { ok: false; error: string };

const escape = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// Feedback from the Sqysh widget, emailed to the developer through Resend with the same key and
// sender as the admin sign-in links
export async function sendSiteFeedback(
  input: unknown,
): Promise<FeedbackResult> {
  const parsed = feedbackSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Check the form and try again.",
    };
  }
  const { kind, message, email, page, website, renderedAt } = parsed.data;

  // Honeypot filled in, or sent faster than anyone types: report success so the bot learns nothing
  if (website || (renderedAt > 0 && Date.now() - renderedAt < 3000)) {
    return { ok: true };
  }

  const label = LABELS[kind];
  const userAgent = (await headers()).get("user-agent") ?? "";
  const rows = [
    ["Page", page || "(unknown)"],
    ["Reply to", email || "(none given)"],
    ["Browser", userAgent],
  ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AUTH_RESEND_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.AUTH_EMAIL_FROM,
        to: DEVELOPER_EMAIL,
        ...(email ? { reply_to: email } : {}),
        subject: `[${site.shortName} ${label}] ${message.slice(0, 60)}${message.length > 60 ? "…" : ""}`,
        html: `<h2 style="font-family:sans-serif">${label} from the ${escape(site.name)} site</h2>
<p style="font-family:sans-serif;white-space:pre-wrap">${escape(message)}</p>
<table style="font-family:sans-serif;font-size:13px;color:#555">${rows
          .map(
            ([name, value]) =>
              `<tr><td style="padding-right:12px">${name}</td><td>${escape(value)}</td></tr>`,
          )
          .join("")}</table>`,
      }),
    });
    if (!response.ok) throw new Error(await response.text());
    return { ok: true };
  } catch (error) {
    console.error("Sqysh widget feedback didn't send", error);
    return { ok: false, error: "That didn't send. Please try again." };
  }
}

const deviceFrom = (userAgent: string) =>
  /iPad|Tablet/i.test(userAgent)
    ? "tablet"
    : /Mobi|Android|iPhone|iPod/i.test(userAgent)
      ? "phone"
      : "desktop";

// Records one click in the widget. Fire and forget: the widget never waits on it, and a bad or
// automated request is dropped quietly
export async function trackSqyshEvent(input: unknown): Promise<void> {
  const parsed = sqyshWidgetEventSchema.safeParse(input);
  if (!parsed.success) return;

  const userAgent = (await headers()).get("user-agent") ?? "";
  if (!userAgent || BOT.test(userAgent)) return;

  const { action, detail, page, sessionId } = parsed.data;
  try {
    await prisma.sqyshWidgetEvent.create({
      data: {
        action,
        detail: detail || null,
        page,
        device: deviceFrom(userAgent),
        sessionId: sessionId || null,
      },
    });
  } catch (error) {
    console.error("Sqysh widget click not recorded", error);
  }
}
