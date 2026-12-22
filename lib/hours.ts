import { site } from "@/lib/site";

// The salon's opening hours as text, and whether it's open right now in Portsmouth

const TIME_ZONE = "America/New_York";
const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Hours = (typeof site.business.hours)[number];

// "18:00" → "6 PM", "09:30" → "9:30 AM"
export function formatTime(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  const suffix = hour < 12 ? "AM" : "PM";
  const h = hour % 12 || 12;
  return minute
    ? `${h}:${String(minute).padStart(2, "0")} ${suffix}`
    : `${h} ${suffix}`;
}

// "Tue–Sat · 10 AM–6 PM" for each run of days that share the same times
export function hoursSummary(hours: Hours[] = site.business.hours) {
  return hours.map(({ days, opens, closes }) => {
    const sorted = [...days].sort((a, b) => a - b);
    const consecutive = sorted.every(
      (day, i) => i === 0 || day === sorted[i - 1] + 1,
    );
    const dayText = consecutive
      ? `${SHORT_DAYS[sorted[0]]}–${SHORT_DAYS[sorted.at(-1)!]}`
      : sorted.map((day) => SHORT_DAYS[day]).join(", ");
    return `${dayText} · ${formatTime(opens)}–${formatTime(closes)}`;
  });
}

// Weekday and minutes past midnight in the salon's time zone, wherever the visitor is
function salonClock(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)!.value;
  return {
    day: SHORT_DAYS.indexOf(part("weekday")),
    minutes: Number(part("hour")) * 60 + Number(part("minute")),
  };
}

const toMinutes = (time: string) => {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
};

const hoursOn = (day: number, hours: Hours[]) =>
  hours.find(({ days }) => days.includes(day));

// "Open now · until 6 PM", "Opens today at 10 AM" or "Closed · opens Tuesday at 10 AM"
export function openStatus(now: Date, hours: Hours[] = site.business.hours) {
  const { day, minutes } = salonClock(now);
  const today = hoursOn(day, hours);

  if (
    today &&
    minutes >= toMinutes(today.opens) &&
    minutes < toMinutes(today.closes)
  ) {
    return {
      open: true,
      label: `Open now · until ${formatTime(today.closes)}`,
    };
  }
  if (today && minutes < toMinutes(today.opens)) {
    return { open: false, label: `Opens today at ${formatTime(today.opens)}` };
  }
  for (let ahead = 1; ahead <= 7; ahead++) {
    const next = (day + ahead) % 7;
    const nextHours = hoursOn(next, hours);
    if (nextHours) {
      const when = ahead === 1 ? "tomorrow" : DAY_NAMES[next];
      return {
        open: false,
        label: `Closed · opens ${when} at ${formatTime(nextHours.opens)}`,
      };
    }
  }
  return null;
}

// schema.org openingHoursSpecification, for Google's local results
export function openingHoursSpecification(
  hours: Hours[] = site.business.hours,
) {
  return hours.map(({ days, opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days.map((day) => DAY_NAMES[day]),
    opens,
    closes,
  }));
}
