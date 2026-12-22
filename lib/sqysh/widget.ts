import { z } from "zod";

// What a visitor can send from the Sqysh widget. 'website' is someone asking Sqysh about a
// website of their own
export const FEEDBACK_KINDS = ["comment", "feature", "website"] as const;
export type FeedbackKind = (typeof FEEDBACK_KINDS)[number];

export const feedbackSchema = z
  .object({
    kind: z.enum(FEEDBACK_KINDS),
    message: z.string().trim().min(1, "Write a message first").max(3000),
    // Optional for feedback, only so there's someone to reply to
    email: z
      .union([
        z.literal(""),
        z.email("Please enter a valid email address").trim().toLowerCase(),
      ])
      .optional()
      .default(""),
    page: z.string().trim().max(500).optional().default(""),
    // Hidden from people and filled in by bots; stamped when the form opens
    website: z.string().trim().optional().default(""),
    renderedAt: z.coerce.number().optional().default(0),
  })
  // A website inquiry is no use without a way to answer it
  .refine((data) => data.kind !== "website" || data.email !== "", {
    path: ["email"],
    message: "Add your email so I can get back to you",
  });

// Everything a visitor can do in the widget. 'link' carries the page linked to, 'sent' the kind
// of message, and 'close' the view it was closed on, so the stats show where people stop
export const SQYSH_WIDGET_ACTIONS = [
  "open",
  "close",
  "about",
  "feedback",
  "feature",
  "website",
  "link",
  "ask-salon",
  "sent",
  "sqysh-site",
] as const;
export type SqyshWidgetAction = (typeof SQYSH_WIDGET_ACTIONS)[number];

export const sqyshWidgetEventSchema = z.object({
  action: z.enum(SQYSH_WIDGET_ACTIONS),
  detail: z.string().trim().max(200).optional(),
  page: z.string().trim().max(500).default(""),
  sessionId: z.string().trim().max(64).optional(),
});
