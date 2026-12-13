"use client";

import { useEffect, useMemo, useState } from "react";
import { CopyButton } from "../copy-button";
import { explainCron, nextRuns, parseCron } from "@/lib/cron";

const PRESETS: { label: string; expression: string }[] = [
  { label: "Every minute", expression: "* * * * *" },
  { label: "Every 5 minutes", expression: "*/5 * * * *" },
  { label: "Every 15 minutes", expression: "*/15 * * * *" },
  { label: "Every 30 minutes", expression: "*/30 * * * *" },
  { label: "Hourly", expression: "0 * * * *" },
  { label: "Daily at midnight", expression: "0 0 * * *" },
  { label: "Daily at 9am", expression: "0 9 * * *" },
  { label: "Weekdays at 9am", expression: "0 9 * * 1-5" },
  { label: "Weekly (Monday)", expression: "0 0 * * 1" },
  { label: "Monthly (1st)", expression: "0 0 1 * *" },
  { label: "Yearly (Jan 1)", expression: "0 0 1 1 *" },
];

const FIELD_LABELS = [
  { label: "Minute", hint: "0–59" },
  { label: "Hour", hint: "0–23" },
  { label: "Day of month", hint: "1–31" },
  { label: "Month", hint: "1–12 or JAN–DEC" },
  { label: "Day of week", hint: "0–7 or SUN–SAT" },
];

function formatRun(date: Date): string {
  return date.toLocaleString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    // h23 avoids "24:00" at midnight in locales that use the h24 cycle.
    hourCycle: "h23",
  });
}

export function CronGenerator() {
  const [expression, setExpression] = useState("0 9 * * 1-5");
  // Recompute next runs once a minute so the list never goes stale while
  // the page sits open.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const result = useMemo(() => parseCron(expression), [expression]);
  const explanation = result.ok ? explainCron(result.cron) : null;
  const runs = useMemo(
    () => (result.ok ? nextRuns(result.cron, now, 5) : []),
    [result, now]
  );

  // Builder fields keep their own state so a field can sit empty (or hold
  // half-typed letters) while editing, instead of snapping back to "*"
  // and turning the next keystroke into "*9". The expression treats an
  // empty field as "*" until the user leaves it.
  const [fields, setFields] = useState<string[]>(() =>
    FIELD_LABELS.map((_, i) => expression.split(" ")[i] ?? "")
  );

  const syncFromExpression = (value: string) => {
    setExpression(value);
    // Expand @daily-style aliases so the builder shows real fields.
    const parsed = parseCron(value);
    const source = parsed.ok ? parsed.cron.expression : value;
    const parts = source.trim().split(/\s+/).filter(Boolean);
    setFields(FIELD_LABELS.map((_, i) => parts[i] ?? ""));
  };

  const setField = (index: number, value: string) => {
    // A space inside a builder field would shift every later field.
    const next = [...fields];
    next[index] = value.replace(/\s+/g, "");
    setFields(next);
    setExpression(next.map((f) => (f === "" ? "*" : f)).join(" "));
  };

  const refillField = (index: number) => {
    if (fields[index] !== "") return;
    const next = [...fields];
    next[index] = "*";
    setFields(next);
  };

  const timezone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    []
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.expression}
            type="button"
            onClick={() => syncFromExpression(preset.expression)}
            className={`rounded-lg border px-3 py-2.5 font-mono text-xs transition-all ${
              expression.trim() === preset.expression
                ? "border-blue-500/40 bg-blue-500/10 text-blue-200"
                : "border-zinc-800 bg-[#121316] text-zinc-300 hover:border-zinc-600"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {FIELD_LABELS.map((field, i) => (
          <label
            key={field.label}
            className="flex flex-col gap-1.5 font-mono text-xs text-zinc-400"
          >
            {field.label}
            <input
              value={fields[i]}
              onChange={(e) => setField(i, e.target.value)}
              onBlur={() => refillField(i)}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              aria-label={`${field.label} (${field.hint})`}
              className="w-full rounded-lg border border-zinc-800 bg-[#121316] px-3 py-2 text-center font-mono text-base text-zinc-200 outline-none focus:border-blue-500/40 sm:text-sm"
            />
            <span className="text-center text-[11px] text-zinc-500">{field.hint}</span>
          </label>
        ))}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor="cron-expression"
            className="font-mono text-xs uppercase tracking-wider text-zinc-400"
          >
            Cron expression
          </label>
          <CopyButton value={expression.trim()} />
        </div>
        <input
          id="cron-expression"
          value={expression}
          onChange={(e) => syncFromExpression(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          aria-invalid={!result.ok}
          placeholder="0 9 * * 1-5"
          className="w-full rounded-xl border border-zinc-800 bg-[#121316] p-4 font-mono text-base text-blue-300 outline-none placeholder:text-zinc-600 focus:border-blue-500/40"
        />
        {explanation ? (
          <p className="text-sm leading-relaxed text-zinc-300">
            {explanation}
            <span className="text-zinc-500"> — times in your timezone ({timezone}).</span>
          </p>
        ) : (
          !result.ok && (
            <p
              role="alert"
              className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 font-mono text-xs leading-relaxed text-rose-300"
            >
              {result.error}
            </p>
          )
        )}
      </div>

      {result.ok && (
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Next 5 runs
          </span>
          {runs.length > 0 ? (
            <ol className="divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-[#121316]">
              {runs.map((run, i) => (
                <li
                  key={run.getTime()}
                  className="flex items-center gap-4 px-4 py-3 font-mono text-sm text-zinc-200"
                >
                  <span className="text-zinc-500">{i + 1}</span>
                  {formatRun(run)}
                </li>
              ))}
            </ol>
          ) : (
            <p className="rounded-xl border border-zinc-800 bg-[#121316] px-4 py-3 font-mono text-xs leading-relaxed text-zinc-400">
              This expression never matches a real date — for example, April
              has no 31st. Check the day-of-month and month fields.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
