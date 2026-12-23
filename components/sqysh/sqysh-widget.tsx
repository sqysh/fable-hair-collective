"use client";

import { useEffect, useState, useTransition, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Route } from "next";
import { AnimatePresence, motion } from "framer-motion";
import {
  PiArrowLeftBold,
  PiChatCircleBold,
  PiCircleNotchBold,
  PiDevicesBold,
  PiHeartBold,
  PiInfoBold,
  PiLightbulbBold,
  PiPaperPlaneTiltBold,
  PiSnowflakeBold,
  PiXBold,
} from "react-icons/pi";
import { SqyshMascot } from "@/components/sqysh/sqysh-mascot";
import { sendSiteFeedback, trackSqyshEvent } from "@/lib/sqysh/actions";
import type { FeedbackKind, SqyshWidgetAction } from "@/lib/sqysh/widget";
import { site } from "@/lib/site";
import { useLessMotion } from "@/lib/motion";

type View = "menu" | "about" | "form" | "sent";

const FORMS: Record<FeedbackKind, { title: string; prompt: string }> = {
  comment: {
    title: "Feedback",
    prompt:
      "I’m all ears! What do you like, what’s not working, or anything else on your mind?",
  },
  feature: {
    title: "Request a feature",
    prompt: "Ooh, ideas! What would you love the site to do?",
  },
  website: {
    title: "Need a website?",
    prompt:
      "I build websites like this one for salons, nonprofits and small businesses. Tell me a little about yours!",
  },
};

// What each menu choice is called in the click stats
const FORM_EVENTS: Record<FeedbackKind, SqyshWidgetAction> = {
  comment: "feedback",
  feature: "feature",
  website: "website",
};

const SQYSH_SITE =
  "https://www.sqysh.com/?utm_source=fablehaircollective&utm_medium=referral&utm_campaign=sqysh_widget";

const SPEECH: Record<Exclude<View, "form">, string> = {
  menu: `Hi, I’m Sqysh! I build and look after this website for ${site.shortName}. What can I help with?`,
  about: `${site.name} is an inclusive hair salon in downtown Portsmouth, NH: haircuts, color and curls, with no fuss.`,
  sent: "Thank you! That came straight to me.",
};

const ABOUT_LINKS: { href: Route; label: string }[] = [
  { href: "/services", label: "Services and prices" },
  { href: "/stylists", label: "Meet the stylists" },
  { href: "/gallery", label: "See their work" },
  { href: "/about", label: "Their story" },
];

const CHAR_MS = 22;

// Snowflakes drifting down behind the menu: [left %, delay s, fall s, size px, sideways drift px]
const FLAKES = [
  [8, 0, 7, 5, 14],
  [22, 2.6, 9, 3, -10],
  [37, 1.2, 8, 4, 18],
  [55, 4.1, 10, 3, -14],
  [68, 0.7, 7.5, 5, 10],
  [81, 3.3, 9, 4, -18],
  [93, 5.2, 8.5, 3, 8],
];

// Icicles hanging off the bottom edge of the menu toward the yeti: [left %, length px, width px]
const ICICLES = [
  [24, 9, 7],
  [31, 14, 8],
  [37, 6, 6],
  [46, 11, 7],
  [54, 17, 9],
  [61, 8, 6],
  [69, 12, 8],
  [77, 5, 5],
  [84, 10, 7],
  [91, 7, 6],
];

// One id per browser tab, so the stats can tell one visit's clicks apart from another's. Gone
// when the tab closes
function visitId() {
  try {
    let id = sessionStorage.getItem("sqysh-visit");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("sqysh-visit", id);
    }
    return id;
  } catch {
    return undefined;
  }
}

// On a phone, focusing the box throws the keyboard up over Sqysh's question before it's been read
const hasMouse = () =>
  typeof window !== "undefined" && matchMedia("(pointer: fine)").matches;

const eyebrow =
  "text-[10px] font-semibold tracking-[0.24em] uppercase text-accent";
const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-accent";
const option = `group flex w-full items-center gap-3 border border-border px-3 py-2.5 text-left text-sm text-foreground transition-[color,background-color,border-color,transform] hover:border-accent hover:bg-background active:scale-[0.98] ${focusRing}`;
const field = `w-full border border-border bg-background px-3 py-2 text-base text-foreground placeholder:text-muted sm:text-sm ${focusRing}`;

// Reveals `text` a character at a time while `run` is on. Starts over when the text changes or
// it runs again
function useTypewriter(text: string, run: boolean) {
  const reduced = useLessMotion();
  const [count, setCount] = useState(0);
  const line = run ? text : "";
  const [typed, setTyped] = useState(line);

  // A new line starts from nothing. Reset while rendering rather than in an effect, so the old
  // line never flashes
  if (typed !== line) {
    setTyped(line);
    setCount(0);
  }

  useEffect(() => {
    if (!run || reduced) return;
    const timer = setInterval(
      () => setCount((c) => (c >= text.length ? c : c + 1)),
      CHAR_MS,
    );
    return () => clearInterval(timer);
  }, [text, run, reduced]);

  const shown = reduced ? text.length : count;
  return { shown: text.slice(0, shown), done: shown >= text.length };
}

// How much of the screen the on-screen keyboard covers. iOS Safari leaves fixed elements behind
// the keyboard, but the visual viewport shrinks to the part still showing, so the difference is
// the keyboard
function useKeyboard(active: boolean) {
  const [state, setState] = useState({ inset: 0, height: 0 });

  useEffect(() => {
    const vv = window.visualViewport;
    if (!active || !vv) return;
    const update = () => {
      const inset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      // Small differences are browser toolbars sliding, not a keyboard
      setState(
        inset > 80 ? { inset, height: vv.height } : { inset: 0, height: 0 },
      );
    };
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      setState({ inset: 0, height: 0 });
    };
  }, [active]);

  return state;
}

// What follows the speech rises in one item at a time once he's finished talking
const after = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 6 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" as const },
  },
};

// Sqysh in the corner of the public site, the same widget as on Little Paws. He types out a
// greeting, then offers to tell you about the salon or take feedback, a feature request or a
// website inquiry for the developer. Questions for the salon go to its own contact page
export function SqyshWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("menu");
  const [kind, setKind] = useState<FeedbackKind>("comment");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [renderedAt, setRenderedAt] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const speech = view === "form" ? FORMS[kind].prompt : SPEECH[view];
  const { shown, done } = useTypewriter(speech, open);

  // Never awaited: the widget doesn't wait on the stats, and a failure there is not the
  // visitor's problem
  const track = (action: SqyshWidgetAction, detail?: string) => {
    void trackSqyshEvent({
      action,
      detail,
      page: pathname,
      sessionId: visitId(),
    }).catch(() => {});
  };

  const close = () => {
    // Which screen they left on, so the stats show where people stop
    track("close", view === "form" ? kind : view);
    setOpen(false);
    // Back to the start next time, but keep a half-written message in case it was closed by
    // mistake
    if (view !== "form") setView("menu");
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const keyboard = useKeyboard(open);

  const toggle = () => {
    if (open) return close();
    track("open");
    setOpen(true);
  };

  const showAbout = () => {
    track("about");
    setView("about");
  };

  const startForm = (k: FeedbackKind) => {
    track(FORM_EVENTS[k]);
    setKind(k);
    setError(null);
    // Stamped when the form opens, so the bot check measures typing time rather than how long
    // the page sat open
    setRenderedAt(Date.now());
    setView("form");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      setError(null);
      const result = await sendSiteFeedback({
        kind,
        message,
        email,
        page: pathname,
        website,
        renderedAt,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      track("sent", kind);
      setMessage("");
      setEmail("");
      setView("sent");
    });
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="sqysh-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-[#bfe2f7]/25 backdrop-blur-sm dark:bg-[#04101a]/55"
          />
        )}
      </AnimatePresence>

      <div
        className="pointer-events-none fixed left-3 z-40 flex flex-col items-start gap-2 sm:left-5"
        // Clear of the iPhone home indicator; with the on-screen keyboard up, the panel rides
        // just above it instead
        style={{
          bottom: keyboard.inset
            ? `${keyboard.inset + 8}px`
            : "max(12px, env(safe-area-inset-bottom))",
        }}
      >
        <AnimatePresence>
          {open && (
            <motion.div
              role="dialog"
              aria-label="Sqysh"
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              style={{
                transformOrigin: "bottom left",
                ...(keyboard.inset ? { maxHeight: keyboard.height - 16 } : {}),
              }}
              className="sqysh-ice border-border bg-surface pointer-events-auto relative isolate flex max-h-[calc(100dvh-8rem)] w-80 max-w-[calc(100vw-1.5rem)] flex-col border shadow-[0_24px_60px_-12px_rgba(18,48,74,0.45),inset_0_1px_0_var(--frost)]"
            >
              {/* The menu is iced over for the yeti (.sqysh-ice in app/styles/sqysh-ice.css): frost gathered in
                  the corners, and a slow snowfall behind the words */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[radial-gradient(120%_60%_at_0%_0%,var(--ice),transparent_55%),radial-gradient(90%_50%_at_100%_100%,var(--ice),transparent_60%)] opacity-70"
              >
                {FLAKES.map(([left, delay, fall, size, drift]) => (
                  <PiSnowflakeBold
                    key={left}
                    style={
                      {
                        left: `${left}%`,
                        width: size * 2,
                        height: size * 2,
                        animationDelay: `${delay}s`,
                        "--fall": `${fall}s`,
                        "--drift": `${drift}px`,
                      } as CSSProperties
                    }
                    className="motion-safe:animate-snowfall absolute -top-3 text-(--ice-deep) opacity-0 motion-reduce:hidden"
                  />
                ))}
              </div>
              {/* Speech-bubble tail pointing down at Sqysh */}
              <span
                aria-hidden="true"
                className="border-border bg-surface absolute -bottom-1.5 left-8 size-3 rotate-45 border-r border-b"
              />
              {/* Icicles along the bottom edge, catching the light at the top */}
              {ICICLES.map(([left, length, width]) => (
                <span
                  key={left}
                  aria-hidden="true"
                  style={{ left: `${left}%`, width, height: length }}
                  className="pointer-events-none absolute top-full bg-linear-to-b from-(--ice) to-(--ice-deep) opacity-90 [clip-path:polygon(0_0,100%_0,55%_100%,45%_100%)]"
                />
              ))}

              <div className="border-border flex items-center justify-between gap-3 border-b px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  {(view === "about" || view === "form") && (
                    <button
                      type="button"
                      onClick={() => setView("menu")}
                      aria-label="Back"
                      className={`text-muted hover:text-foreground -m-2 p-2 ${focusRing}`}
                    >
                      <PiArrowLeftBold
                        className="size-3.5"
                        aria-hidden="true"
                      />
                    </button>
                  )}
                  <p className={`${eyebrow} flex items-center gap-1.5`}>
                    {view === "menu" && (
                      <PiSnowflakeBold className="size-3" aria-hidden="true" />
                    )}
                    {view === "form"
                      ? FORMS[kind].title
                      : view === "about"
                        ? site.shortName
                        : "Sqysh"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className={`text-muted hover:text-foreground -m-2 p-2 ${focusRing}`}
                >
                  <PiXBold className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="min-h-0 space-y-3 overflow-y-auto overscroll-contain p-4">
                {/* The whole line is read out at once; the typing is only for sighted visitors */}
                <p className="sr-only">{speech}</p>
                <p
                  aria-hidden="true"
                  className="text-foreground min-h-10 text-sm leading-relaxed"
                >
                  {shown}
                  {!done && (
                    <span className="bg-accent -mb-0.5 ml-0.5 inline-block h-4 w-px animate-pulse" />
                  )}
                </p>

                {done && view === "menu" && (
                  <motion.div
                    variants={after}
                    initial="hidden"
                    animate="show"
                    className="space-y-2"
                  >
                    {[
                      {
                        icon: PiInfoBold,
                        label: "About the salon",
                        onClick: showAbout,
                      },
                      {
                        icon: PiHeartBold,
                        label: "Share feedback",
                        onClick: () => startForm("comment"),
                      },
                      {
                        icon: PiLightbulbBold,
                        label: "Request a feature",
                        onClick: () => startForm("feature"),
                      },
                      {
                        icon: PiDevicesBold,
                        label: "Need a website refresh?",
                        onClick: () => startForm("website"),
                      },
                    ].map(({ icon: Icon, label, onClick }) => (
                      <motion.button
                        key={label}
                        variants={item}
                        type="button"
                        onClick={onClick}
                        className={option}
                      >
                        <Icon
                          className="text-accent size-4 shrink-0"
                          aria-hidden="true"
                        />
                        {label}
                      </motion.button>
                    ))}
                  </motion.div>
                )}

                {done && view === "about" && (
                  <motion.div
                    variants={after}
                    initial="hidden"
                    animate="show"
                    className="space-y-3"
                  >
                    <ul className="space-y-1 text-sm">
                      {ABOUT_LINKS.map((l) => (
                        <motion.li key={l.href} variants={item}>
                          <Link
                            href={l.href}
                            onClick={() => {
                              track("link", l.href);
                              close();
                            }}
                            className={`text-accent hover:underline ${focusRing}`}
                          >
                            {l.label} →
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                    <motion.div variants={item}>
                      <Link
                        href="/contact"
                        onClick={() => {
                          track("ask-salon");
                          close();
                        }}
                        className={option}
                      >
                        <PiChatCircleBold
                          className="text-accent size-4 shrink-0"
                          aria-hidden="true"
                        />
                        Ask {site.shortName} a question
                      </Link>
                    </motion.div>
                  </motion.div>
                )}

                {done && view === "form" && (
                  <motion.form
                    variants={after}
                    initial="hidden"
                    animate="show"
                    onSubmit={submit}
                    className="relative space-y-3"
                  >
                    {/* Hidden from people, filled in by bots */}
                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="absolute -left-96 size-px overflow-hidden"
                    />
                    <motion.div variants={item}>
                      <label htmlFor="sqysh-message" className="sr-only">
                        {FORMS[kind].prompt}
                      </label>
                      <textarea
                        id="sqysh-message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={4}
                        maxLength={3000}
                        required
                        autoFocus={hasMouse()}
                        className={`${field} resize-none`}
                      />
                    </motion.div>
                    <motion.div variants={item} className="space-y-1">
                      <label
                        htmlFor="sqysh-email"
                        className="text-muted block text-xs"
                      >
                        {kind === "website"
                          ? "Your email, so I can get back to you"
                          : "Your email, if you’d like a reply (optional)"}
                      </label>
                      <input
                        id="sqysh-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required={kind === "website"}
                        className={field}
                      />
                    </motion.div>
                    {kind === "website" && (
                      <motion.a
                        variants={item}
                        href={SQYSH_SITE}
                        target="_blank"
                        rel="noopener"
                        onClick={() => track("sqysh-site")}
                        className={`text-accent block text-xs hover:underline ${focusRing}`}
                      >
                        See my work at sqysh.com →
                      </motion.a>
                    )}
                    {error && (
                      <p
                        role="alert"
                        className="text-xs text-red-700 dark:text-red-400"
                      >
                        {error}
                      </p>
                    )}
                    <motion.button
                      variants={item}
                      type="submit"
                      disabled={pending || !message.trim()}
                      className={`bg-accent text-accent-contrast inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-[10px] font-semibold tracking-[0.24em] uppercase hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
                    >
                      {pending ? (
                        <PiCircleNotchBold
                          className="size-3.5 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <PiPaperPlaneTiltBold
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      )}
                      {pending ? "Sending" : "Send to Sqysh"}
                    </motion.button>
                  </motion.form>
                )}

                {done && view === "sent" && (
                  <motion.div
                    variants={after}
                    initial="hidden"
                    animate="show"
                    role="status"
                  >
                    <motion.button
                      variants={item}
                      type="button"
                      onClick={() => setView("menu")}
                      className={`text-muted hover:text-accent text-[10px] font-semibold tracking-[0.24em] uppercase ${focusRing}`}
                    >
                      Back to start
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* No room for him above the keyboard; he's back when it closes */}
        <div className={keyboard.inset ? "hidden" : "pointer-events-auto"}>
          <SqyshMascot
            size={open ? 72 : 52}
            onBoop={toggle}
            talking={open && !done}
            label={open ? "Close Sqysh" : "Feedback and help from Sqysh"}
            expanded={open}
          />
        </div>
      </div>
    </>
  );
}
