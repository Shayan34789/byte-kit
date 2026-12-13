// Hand-written 5-field cron parser, explainer, and next-run calculator.
// No external dependency: standard Vixie/cronie syntax — *, */n, a-b,
// a-b/n, a/n, comma lists, and JAN–DEC / SUN–SAT names, plus the common
// @daily-style aliases. Day matching follows the classic cron rule: when
// both day-of-month and day-of-week are restricted, a day matches if
// EITHER field matches.

export type CronField = {
  values: Set<number>;
  restricted: boolean;
  text: string;
};

export type ParsedCron = {
  expression: string;
  minute: CronField;
  hour: CronField;
  dayOfMonth: CronField;
  month: CronField;
  dayOfWeek: CronField;
};

export type CronParseResult =
  | { ok: true; cron: ParsedCron }
  | { ok: false; error: string };

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAY_NAMES = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

const MONTH_ALIASES: Record<string, number> = {
  JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6,
  JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12,
};
const DAY_ALIASES: Record<string, number> = {
  SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6,
};

const EXPRESSION_ALIASES: Record<string, string> = {
  "@yearly": "0 0 1 1 *",
  "@annually": "0 0 1 1 *",
  "@monthly": "0 0 1 * *",
  "@weekly": "0 0 * * 0",
  "@daily": "0 0 * * *",
  "@midnight": "0 0 * * *",
  "@hourly": "0 * * * *",
};

type FieldSpec = {
  label: string;
  min: number;
  max: number;
  aliases?: Record<string, number>;
};

const FIELD_SPECS: FieldSpec[] = [
  { label: "minute", min: 0, max: 59 },
  { label: "hour", min: 0, max: 23 },
  { label: "day of month", min: 1, max: 31 },
  { label: "month", min: 1, max: 12, aliases: MONTH_ALIASES },
  { label: "day of week", min: 0, max: 7, aliases: DAY_ALIASES },
];

function parseValue(token: string, spec: FieldSpec): number | null {
  const alias = spec.aliases?.[token.toUpperCase()];
  if (alias !== undefined) return alias;
  if (!/^\d+$/.test(token)) return null;
  return Number(token);
}

function parseField(text: string, spec: FieldSpec): CronField | string {
  const values = new Set<number>();
  const parts = text.split(",");

  for (const part of parts) {
    if (part === "") {
      return `Empty item in the ${spec.label} field — check for a stray comma.`;
    }
    const [rangePart, stepPart, ...extra] = part.split("/");
    if (extra.length > 0) {
      return `"${part}" in the ${spec.label} field has too many "/" characters.`;
    }

    let step = 1;
    if (stepPart !== undefined) {
      if (!/^\d+$/.test(stepPart) || Number(stepPart) < 1) {
        return `Step "${stepPart}" in the ${spec.label} field must be a positive whole number, like */5.`;
      }
      step = Number(stepPart);
    }

    let start: number;
    let end: number;
    if (rangePart === "*") {
      start = spec.min;
      end = spec.max;
    } else if (rangePart.includes("-")) {
      const [a, b, ...rest] = rangePart.split("-");
      if (rest.length > 0 || a === "" || b === "") {
        return `"${rangePart}" in the ${spec.label} field is not a valid range. Use the form start-end, like 1-5.`;
      }
      const lo = parseValue(a, spec);
      const hi = parseValue(b, spec);
      if (lo === null || hi === null) {
        return `"${rangePart}" in the ${spec.label} field contains a value that is not a number${spec.aliases ? " or a known name" : ""}.`;
      }
      if (lo > hi) {
        return `Range "${rangePart}" in the ${spec.label} field runs backwards (${lo} is after ${hi}). Cron ranges must go low to high.`;
      }
      start = lo;
      end = hi;
    } else {
      const single = parseValue(rangePart, spec);
      if (single === null) {
        return `"${rangePart}" in the ${spec.label} field is not a number${spec.aliases ? " or a known name" : ""}.`;
      }
      start = single;
      // "a/n" means "from a to the maximum, every n" in Vixie cron.
      end = stepPart !== undefined ? spec.max : single;
    }

    if (start < spec.min || end > spec.max) {
      return `The ${spec.label} field only accepts values from ${spec.min} to ${spec.max} — "${part}" falls outside that range.`;
    }

    for (let v = start; v <= end; v += step) {
      // Day of week: 7 is an alias for Sunday (0).
      values.add(spec.label === "day of week" && v === 7 ? 0 : v);
    }
  }

  if (values.size === 0) {
    return `The ${spec.label} field matches no values.`;
  }
  return { values, restricted: text !== "*", text };
}

export function parseCron(input: string): CronParseResult {
  const trimmed = input.trim().replace(/\s+/g, " ");
  if (trimmed === "") {
    return { ok: false, error: "Enter a cron expression, for example 0 9 * * 1-5." };
  }

  let expression = trimmed;
  if (trimmed.startsWith("@")) {
    const alias = EXPRESSION_ALIASES[trimmed.toLowerCase()];
    if (trimmed.toLowerCase() === "@reboot") {
      return {
        ok: false,
        error: "@reboot runs once when the machine starts — it has no schedule, so there are no run times to calculate.",
      };
    }
    if (!alias) {
      return {
        ok: false,
        error: `Unknown alias "${trimmed}". Supported aliases: ${Object.keys(EXPRESSION_ALIASES).join(", ")}.`,
      };
    }
    expression = alias;
  }

  const fields = expression.split(" ");
  if (fields.length !== 5) {
    if (fields.length === 6) {
      return {
        ok: false,
        error: "That has 6 fields — it looks like a seconds-first expression (Quartz/Spring style). Standard cron has 5 fields: minute hour day-of-month month day-of-week. Remove the first field to convert it.",
      };
    }
    return {
      ok: false,
      error: `A cron expression needs exactly 5 fields (minute hour day-of-month month day-of-week) — this has ${fields.length}.`,
    };
  }

  const parsed: CronField[] = [];
  for (let i = 0; i < 5; i++) {
    const result = parseField(fields[i], FIELD_SPECS[i]);
    if (typeof result === "string") return { ok: false, error: result };
    parsed.push(result);
  }

  return {
    ok: true,
    cron: {
      expression,
      minute: parsed[0],
      hour: parsed[1],
      dayOfMonth: parsed[2],
      month: parsed[3],
      dayOfWeek: parsed[4],
    },
  };
}

function sortedValues(field: CronField): number[] {
  return [...field.values].sort((a, b) => a - b);
}

function isContiguous(values: number[]): boolean {
  return values.every((v, i) => i === 0 || v === values[i - 1] + 1);
}

function joinList(items: string[]): string {
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

// Describe a named field (month / day of week) from its value set.
function describeNamed(field: CronField, names: string[], offset: number): string {
  const values = sortedValues(field);
  if (values.length > 2 && isContiguous(values)) {
    return `${names[values[0] - offset]} through ${names[values[values.length - 1] - offset]}`;
  }
  return joinList(values.map((v) => names[v - offset]));
}

// Summarize a numeric value set without listing every value: contiguous
// runs become ranges and even steps become "in steps of n", so a schedule
// like "* 9-17" explains as hours 9 through 17 instead of a 300-character
// list of every minute and hour.
function describeValues(values: number[], singular: string, plural: string): string {
  if (values.length === 1) return `${singular} ${values[0]}`;
  if (isContiguous(values)) {
    return `${plural} ${values[0]} through ${values[values.length - 1]}`;
  }
  const step = values[1] - values[0];
  if (
    step > 1 &&
    values.length > 3 &&
    values.every((v, i) => i === 0 || v === values[i - 1] + step)
  ) {
    return `${plural} ${values[0]} to ${values[values.length - 1]} in steps of ${step}`;
  }
  // Compress any contiguous runs inside a mixed list (0,1,2,10 -> 0-2, 10).
  const parts: string[] = [];
  for (let i = 0; i < values.length; ) {
    let j = i;
    while (j + 1 < values.length && values[j + 1] === values[j] + 1) j++;
    parts.push(j - i >= 2 ? `${values[i]}-${values[j]}` : String(values[i]));
    if (j - i < 2) {
      for (let k = i + 1; k <= j; k++) parts.push(String(values[k]));
    }
    i = j + 1;
  }
  return `${plural} ${joinList(parts)}`;
}

function describeTime(cron: ParsedCron): string {
  const minutes = sortedValues(cron.minute);
  const hours = sortedValues(cron.hour);
  const minuteStep = /^\*\/(\d+)$/.exec(cron.minute.text);
  const hourStep = /^\*\/(\d+)$/.exec(cron.hour.text);
  // Judge by the value set, not the text: */1 and 0-59 also mean "all".
  const allMinutes = minutes.length === 60;
  const allHours = hours.length === 24;

  if (allMinutes && allHours) return "Every minute";
  // Single-value checks come before step checks: a step larger than the
  // field (*/60, */100) matches only minute 0, so "every 100 minutes"
  // would misdescribe an hourly schedule.
  if (minutes.length === 1 && hours.length === 1) {
    return `At ${pad(hours[0])}:${pad(minutes[0])}`;
  }
  if (minutes.length === 1 && allHours) {
    return `At minute ${minutes[0]} past every hour`;
  }
  if (minuteStep && allHours) {
    const n = Number(minuteStep[1]);
    return n === 1 ? "Every minute" : `Every ${n} minutes`;
  }
  if (allMinutes && hours.length === 1) {
    return `Every minute from ${pad(hours[0])}:00 through ${pad(hours[0])}:59`;
  }
  if (allMinutes) {
    return `Every minute during ${describeValues(hours, "hour", "hours")}`;
  }
  if (minuteStep && hours.length === 1) {
    const n = Number(minuteStep[1]);
    return n === 1
      ? `Every minute during the ${pad(hours[0])}:00 hour`
      : `Every ${n} minutes during the ${pad(hours[0])}:00 hour`;
  }
  if (minuteStep) {
    const n = Number(minuteStep[1]);
    if (n > 1) {
      return `Every ${n} minutes during ${describeValues(hours, "hour", "hours")}`;
    }
  }
  if (minutes.length === 1 && hourStep) {
    const n = Number(hourStep[1]);
    return n === 1
      ? `At minute ${minutes[0]} past every hour`
      : `At minute ${minutes[0]} past every ${n} hours`;
  }
  if (minutes.length === 1 && hours.length > 1 && isContiguous(hours)) {
    return `At minute ${minutes[0]} past every hour from ${pad(hours[0])}:00 through ${pad(hours[hours.length - 1])}:00`;
  }
  const minutePart = describeValues(minutes, "minute", "minutes");
  const hourPart = allHours
    ? "every hour"
    : describeValues(hours, "hour", "hours");
  return `At ${minutePart} past ${hourPart}`;
}

export function explainCron(cron: ParsedCron): string {
  let text = describeTime(cron);

  const dom = cron.dayOfMonth;
  const dow = cron.dayOfWeek;
  if (dom.restricted && dow.restricted) {
    const domPart = describeValues(sortedValues(dom), "day-of-month", "day-of-month");
    text += `, on ${domPart} or on ${describeNamed(dow, DAY_NAMES, 0)}`;
  } else if (dow.restricted) {
    text += `, ${describeNamed(dow, DAY_NAMES, 0)}`;
  } else if (dom.restricted) {
    text += `, on ${describeValues(sortedValues(dom), "day-of-month", "day-of-month")}`;
  }

  if (cron.month.restricted) {
    text += `, in ${describeNamed(cron.month, MONTH_NAMES, 1)}`;
  }

  return text;
}

function dayMatches(cron: ParsedCron, date: Date): boolean {
  if (!cron.month.values.has(date.getMonth() + 1)) return false;
  const domMatch = cron.dayOfMonth.values.has(date.getDate());
  const dowMatch = cron.dayOfWeek.values.has(date.getDay());
  if (cron.dayOfMonth.restricted && cron.dayOfWeek.restricted) {
    return domMatch || dowMatch;
  }
  if (cron.dayOfMonth.restricted) return domMatch;
  if (cron.dayOfWeek.restricted) return dowMatch;
  return true;
}

// Next `count` run times strictly after `from`, in local time. Scans day
// by day (not minute by minute) so sparse schedules like Feb 29 resolve
// instantly. Gives up after ~25 years — enough for five leap-day runs;
// an expression that never matches (like April 31) returns fewer.
export function nextRuns(cron: ParsedCron, from: Date, count = 5): Date[] {
  const hours = sortedValues(cron.hour);
  const minutes = sortedValues(cron.minute);
  const results: Date[] = [];

  const day = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  for (let offset = 0; offset <= 366 * 25 && results.length < count; offset++) {
    const candidate = new Date(day.getFullYear(), day.getMonth(), day.getDate() + offset);
    if (!dayMatches(cron, candidate)) continue;
    for (const hour of hours) {
      for (const minute of minutes) {
        const run = new Date(
          candidate.getFullYear(),
          candidate.getMonth(),
          candidate.getDate(),
          hour,
          minute,
          0,
          0
        );
        if (run.getTime() > from.getTime()) {
          results.push(run);
          if (results.length >= count) return results;
        }
      }
    }
  }
  return results;
}
