// Unix timestamp parsing and formatting.
//
// Everything here is pure and defensive: the input field accepts whatever
// a user pastes — log lines, JWT claims, database values — so parsing
// returns a result object with a human-readable error instead of throwing.

export type TimestampUnit =
  | "seconds"
  | "milliseconds"
  | "microseconds"
  | "nanoseconds";

export type UnitSelection = "auto" | TimestampUnit;

export const UNIT_LABELS: Record<TimestampUnit, string> = {
  seconds: "Seconds",
  milliseconds: "Milliseconds",
  microseconds: "Microseconds",
  nanoseconds: "Nanoseconds",
};

// How many milliseconds one unit of each kind represents.
const MS_PER_UNIT: Record<TimestampUnit, number> = {
  seconds: 1_000,
  milliseconds: 1,
  microseconds: 1 / 1_000,
  nanoseconds: 1 / 1_000_000,
};

// JavaScript Dates cover ±100,000,000 days from the epoch
// (20 Apr 271821 BCE to 13 Sep 275760 CE). Anything outside that cannot
// be shown as a date at all.
export const MAX_DATE_MS = 8.64e15;

/**
 * Guess the unit from the magnitude of the value. The thresholds sit
 * between the present-day sizes of each unit (seconds ~1.7e9,
 * milliseconds ~1.7e12, microseconds ~1.7e15, nanoseconds ~1.7e18), so
 * current timestamps in any unit classify correctly, as do seconds up to
 * the year 5138 and milliseconds from 1973 onwards. Genuinely ambiguous
 * values (a millisecond timestamp from 1971, say) can be forced with the
 * unit selector in the UI.
 */
export function detectUnit(value: number): TimestampUnit {
  const abs = Math.abs(value);
  if (abs < 1e11) return "seconds";
  if (abs < 1e14) return "milliseconds";
  if (abs < 1e17) return "microseconds";
  return "nanoseconds";
}

export type ParsedTimestamp =
  | {
      ok: true;
      /** Unit the value was interpreted as (after auto-detection). */
      unit: TimestampUnit;
      /** The instant, as integer milliseconds since the epoch. */
      milliseconds: number;
      /** The instant, as seconds since the epoch (may be fractional). */
      seconds: number;
    }
  | { ok: false; error: string };

// Optional sign, digits with optional well-formed thousands separators,
// optional fraction, optional exponent. Also accepts ".5" and "5.".
const NUMBER_PATTERN =
  /^[+-]?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

export function parseTimestamp(
  input: unknown,
  selection: UnitSelection = "auto"
): ParsedTimestamp {
  if (typeof input !== "string") {
    return { ok: false, error: "Enter a Unix timestamp, for example 1700000000." };
  }
  const text = input.trim();
  if (text === "") {
    return { ok: false, error: "Enter a Unix timestamp, for example 1700000000." };
  }
  if (text.length > 64) {
    return {
      ok: false,
      error: "That number is far too long to be a timestamp. Timestamps are at most 19 digits (nanoseconds).",
    };
  }
  if (!NUMBER_PATTERN.test(text)) {
    if (text.includes(",")) {
      return {
        ok: false,
        error: "Commas are only accepted as thousands separators, like 1,700,000,000. Remove them or fix the grouping.",
      };
    }
    if (/^\d{4}-\d{2}-\d{2}/.test(text)) {
      return {
        ok: false,
        error: "That looks like a calendar date, not a timestamp. Use the date picker below to convert it.",
      };
    }
    return {
      ok: false,
      error: "That doesn't look like a number. A Unix timestamp is digits only, like 1700000000 (seconds) or 1700000000000 (milliseconds).",
    };
  }

  const value = Number(text.replace(/,/g, ""));
  if (!Number.isFinite(value)) {
    return {
      ok: false,
      error: "That number is too large to be a timestamp — it overflows even nanosecond precision.",
    };
  }

  const unit = selection === "auto" ? detectUnit(value) : selection;
  const milliseconds = Math.round(value * MS_PER_UNIT[unit]);

  if (!Number.isFinite(milliseconds) || Math.abs(milliseconds) > MAX_DATE_MS) {
    return {
      ok: false,
      error: `That is outside the range of representable dates (about 271821 BCE to 275760 CE) when read as ${unit}. If the unit is wrong, pick the right one above.`,
    };
  }

  // Normalise -0 so the epoch never displays as "-0".
  const ms = milliseconds === 0 ? 0 : milliseconds;
  return { ok: true, unit, milliseconds: ms, seconds: ms / 1_000 };
}

/** "3 days ago", "in 2 hours", "just now" — relative to `nowMs`. */
export function formatRelativeTime(targetMs: number, nowMs: number): string {
  if (!Number.isFinite(targetMs) || !Number.isFinite(nowMs)) return "unknown";
  const diffMs = targetMs - nowMs;
  const absSeconds = Math.abs(diffMs) / 1_000;
  if (absSeconds < 1) return "just now";

  const units: { limit: number; divisor: number; name: string }[] = [
    { limit: 60, divisor: 1, name: "second" },
    { limit: 3_600, divisor: 60, name: "minute" },
    { limit: 86_400, divisor: 3_600, name: "hour" },
    { limit: 30 * 86_400, divisor: 86_400, name: "day" },
    { limit: 365 * 86_400, divisor: 30.4375 * 86_400, name: "month" },
    { limit: Infinity, divisor: 365.25 * 86_400, name: "year" },
  ];
  const unit = units.find((u) => absSeconds < u.limit) ?? units[units.length - 1];
  const amount = Math.max(1, Math.floor(absSeconds / unit.divisor));
  const label = `${amount} ${unit.name}${amount === 1 ? "" : "s"}`;
  return diffMs < 0 ? `${label} ago` : `in ${label}`;
}

export type DateZone = "local" | "utc";

export type ParsedDateTime =
  | { ok: true; milliseconds: number }
  | { ok: false; error: string };

// The value format of <input type="datetime-local">, with optional
// seconds and fractional seconds.
const DATETIME_PATTERN =
  /^(\d{4,6})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/;

/**
 * Parse a datetime-local value, interpreting the wall-clock time in the
 * chosen zone. Components are round-tripped after construction so
 * impossible dates (30 February, 29 February in a non-leap year) and
 * local times skipped by a daylight-saving change are reported instead
 * of silently rolling over to a different day.
 */
export function parseDateTimeLocal(
  input: unknown,
  zone: DateZone
): ParsedDateTime {
  if (typeof input !== "string" || input.trim() === "") {
    return { ok: false, error: "Pick a date and time to convert." };
  }
  const match = DATETIME_PATTERN.exec(input.trim());
  if (!match) {
    return {
      ok: false,
      error: "That date and time could not be read. Use the picker, or the format YYYY-MM-DDTHH:mm.",
    };
  }
  const [, yearS, monthS, dayS, hourS, minuteS, secondS, fractionS] = match;
  const year = Number(yearS);
  const month = Number(monthS);
  const day = Number(dayS);
  const hour = Number(hourS);
  const minute = Number(minuteS);
  const second = secondS === undefined ? 0 : Number(secondS);
  const millisecond =
    fractionS === undefined ? 0 : Number(fractionS.padEnd(3, "0"));

  if (month < 1 || month > 12) {
    return { ok: false, error: "The month must be between 01 and 12." };
  }
  if (day < 1 || day > 31) {
    return { ok: false, error: "The day must be between 01 and 31." };
  }
  if (hour > 23 || minute > 59 || second > 59) {
    return {
      ok: false,
      error: "The time must be within 00:00:00 and 23:59:59.",
    };
  }

  const date = new Date(0);
  if (zone === "utc") {
    date.setUTCFullYear(year, month - 1, day);
    date.setUTCHours(hour, minute, second, millisecond);
  } else {
    date.setFullYear(year, month - 1, day);
    date.setHours(hour, minute, second, millisecond);
  }

  const ms = date.getTime();
  if (!Number.isFinite(ms) || Math.abs(ms) > MAX_DATE_MS) {
    return {
      ok: false,
      error: "That date is outside the range of representable dates (about 271821 BCE to 275760 CE).",
    };
  }

  const roundTrip =
    zone === "utc"
      ? [
          date.getUTCFullYear(),
          date.getUTCMonth() + 1,
          date.getUTCDate(),
          date.getUTCHours(),
          date.getUTCMinutes(),
          date.getUTCSeconds(),
        ]
      : [
          date.getFullYear(),
          date.getMonth() + 1,
          date.getDate(),
          date.getHours(),
          date.getMinutes(),
          date.getSeconds(),
        ];
  const expected = [year, month, day, hour, minute, second];
  if (roundTrip.some((part, i) => part !== expected[i])) {
    return {
      ok: false,
      error:
        zone === "utc"
          ? "That date doesn't exist — check the day and month, remembering February has 29 days only in leap years."
          : "That date and time doesn't exist in your timezone — check the day and month (February has 29 days only in leap years), or it may fall in a daylight-saving gap.",
    };
  }

  return { ok: true, milliseconds: ms === 0 ? 0 : ms };
}

/** Format an instant as a datetime-local value in the chosen zone. */
export function toDateTimeLocalValue(ms: number, zone: DateZone): string {
  if (!Number.isFinite(ms) || Math.abs(ms) > MAX_DATE_MS) return "";
  const date = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, "0");
  const parts =
    zone === "utc"
      ? [
          date.getUTCFullYear(),
          date.getUTCMonth() + 1,
          date.getUTCDate(),
          date.getUTCHours(),
          date.getUTCMinutes(),
          date.getUTCSeconds(),
        ]
      : [
          date.getFullYear(),
          date.getMonth() + 1,
          date.getDate(),
          date.getHours(),
          date.getMinutes(),
          date.getSeconds(),
        ];
  const [year, month, day, hour, minute, second] = parts;
  const yearText =
    year >= 0 && year <= 9999 ? String(year).padStart(4, "0") : String(year);
  return `${yearText}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:${pad(second)}`;
}
