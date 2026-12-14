"use client";

import { useEffect, useMemo, useState } from "react";
import { CopyButton } from "../copy-button";
import {
  UNIT_LABELS,
  formatRelativeTime,
  parseDateTimeLocal,
  parseTimestamp,
  toDateTimeLocalValue,
  type DateZone,
  type UnitSelection,
} from "@/lib/unix-timestamp";

const UNIT_OPTIONS: { value: UnitSelection; label: string }[] = [
  { value: "auto", label: "Auto-detect" },
  { value: "seconds", label: "Seconds" },
  { value: "milliseconds", label: "Milliseconds" },
  { value: "microseconds", label: "Microseconds" },
  { value: "nanoseconds", label: "Nanoseconds" },
];

const PRESETS: { label: string; value: string }[] = [
  { label: "Epoch (0)", value: "0" },
  { label: "Before epoch (-1)", value: "-1" },
  { label: "1 billion", value: "1000000000" },
  { label: "1700000000", value: "1700000000" },
  { label: "2038 limit", value: "2147483647" },
];

function formatInZone(ms: number, timeZone?: string): string {
  return new Date(ms).toLocaleString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    // h23 avoids "24:00" at midnight in locales that use the h24 cycle.
    hourCycle: "h23",
    timeZone,
    timeZoneName: "short",
  });
}

function formatSeconds(ms: number): string {
  // Integer seconds stay plain; fractional seconds keep millisecond
  // precision without trailing zeros (1700000000.5, not 1700000000.500).
  return String(ms / 1_000);
}

function ResultRows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-[#121316]">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <dt className="w-36 shrink-0 font-mono text-xs uppercase tracking-wider text-zinc-500">
            {row.label}
          </dt>
          <dd className="min-w-0 flex-1 break-all font-mono text-sm text-zinc-200">
            {row.value}
          </dd>
          <CopyButton value={row.value} />
        </div>
      ))}
    </dl>
  );
}

function ErrorNote({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 font-mono text-xs leading-relaxed text-rose-300"
    >
      {message}
    </p>
  );
}

export function UnixTimestampConverter() {
  // One ticking clock drives the live timestamp and the relative times.
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [pausedMs, setPausedMs] = useState<number | null>(null);
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 100);
    return () => window.clearInterval(id);
  }, []);
  const liveMs = pausedMs ?? nowMs;

  const [input, setInput] = useState(() => String(Math.floor(Date.now() / 1_000)));
  const [unitSelection, setUnitSelection] = useState<UnitSelection>("auto");
  const parsed = useMemo(
    () => parseTimestamp(input, unitSelection),
    [input, unitSelection]
  );

  const [zone, setZone] = useState<DateZone>("local");
  const [dateInput, setDateInput] = useState(() =>
    toDateTimeLocalValue(Date.now(), "local")
  );
  const parsedDate = useMemo(
    () => parseDateTimeLocal(dateInput, zone),
    [dateInput, zone]
  );

  const timezone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    []
  );

  const switchZone = (next: DateZone) => {
    // Keep the same instant on screen when the zone flips, instead of
    // reinterpreting the same wall-clock numbers in the other zone.
    if (parsedDate.ok) {
      setDateInput(toDateTimeLocalValue(parsedDate.milliseconds, next));
    }
    setZone(next);
  };

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Current Unix time
          </span>
          <button
            type="button"
            onClick={() => setPausedMs(pausedMs === null ? Date.now() : null)}
            className="rounded-lg border border-zinc-800 bg-[#121316] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-600"
          >
            {pausedMs === null ? "Pause" : "Resume"}
          </button>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-[#121316] px-4 py-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-3xl text-blue-300 sm:text-4xl">
              {Math.floor(liveMs / 1_000)}
            </span>
            <span className="font-mono text-xs text-zinc-500">seconds</span>
            <CopyButton value={String(Math.floor(liveMs / 1_000))} />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-lg text-zinc-200">{liveMs}</span>
            <span className="font-mono text-xs text-zinc-500">milliseconds</span>
            <CopyButton value={String(liveMs)} />
          </div>
          <p className="mt-3 text-sm text-zinc-400">
            {formatInZone(liveMs)} · {new Date(liveMs).toISOString()}
            {pausedMs !== null && <span className="text-zinc-500"> — paused</span>}
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor="unix-timestamp-input"
            className="font-mono text-xs uppercase tracking-wider text-zinc-400"
          >
            Timestamp to date
          </label>
          <CopyButton value={input.trim()} />
        </div>
        <input
          id="unix-timestamp-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          aria-invalid={!parsed.ok}
          placeholder="1700000000"
          className="w-full rounded-xl border border-zinc-800 bg-[#121316] p-4 font-mono text-base text-blue-300 outline-none placeholder:text-zinc-600 focus:border-blue-500/40"
        />
        <div className="flex flex-wrap gap-2">
          {UNIT_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setUnitSelection(option.value)}
              aria-pressed={unitSelection === option.value}
              className={`rounded-lg border px-3 py-2.5 font-mono text-xs transition-all ${
                unitSelection === option.value
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-200"
                  : "border-zinc-800 bg-[#121316] text-zinc-300 hover:border-zinc-600"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(String(Math.floor(Date.now() / 1_000)));
              setUnitSelection("auto");
            }}
            className="rounded-lg border border-zinc-800 bg-[#121316] px-3 py-2.5 font-mono text-xs text-zinc-300 transition-all hover:border-zinc-600"
          >
            Now
          </button>
          {PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => {
                setInput(preset.value);
                setUnitSelection("auto");
              }}
              className={`rounded-lg border px-3 py-2.5 font-mono text-xs transition-all ${
                input.trim() === preset.value
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-200"
                  : "border-zinc-800 bg-[#121316] text-zinc-300 hover:border-zinc-600"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        {parsed.ok ? (
          <>
            <p className="text-sm leading-relaxed text-zinc-300">
              Read as {UNIT_LABELS[parsed.unit].toLowerCase()}
              {unitSelection === "auto" ? " (auto-detected from its size)" : ""} —{" "}
              {formatRelativeTime(parsed.milliseconds, nowMs)}.
              <span className="text-zinc-500">
                {" "}
                Local times are in your timezone ({timezone}).
              </span>
            </p>
            <ResultRows
              rows={[
                { label: "Local time", value: formatInZone(parsed.milliseconds) },
                {
                  label: "UTC",
                  value: formatInZone(parsed.milliseconds, "UTC"),
                },
                {
                  label: "ISO 8601",
                  value: new Date(parsed.milliseconds).toISOString(),
                },
                {
                  label: "Relative",
                  value: formatRelativeTime(parsed.milliseconds, nowMs),
                },
                { label: "Seconds", value: formatSeconds(parsed.milliseconds) },
                { label: "Milliseconds", value: String(parsed.milliseconds) },
              ]}
            />
          </>
        ) : (
          <ErrorNote message={parsed.error} />
        )}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor="unix-date-input"
            className="font-mono text-xs uppercase tracking-wider text-zinc-400"
          >
            Date to timestamp
          </label>
          <button
            type="button"
            onClick={() => setDateInput(toDateTimeLocalValue(Date.now(), zone))}
            className="rounded-lg border border-zinc-800 bg-[#121316] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-600"
          >
            Now
          </button>
        </div>
        <input
          id="unix-date-input"
          type="datetime-local"
          step="1"
          value={dateInput}
          onChange={(e) => setDateInput(e.target.value)}
          aria-invalid={!parsedDate.ok}
          className="w-full rounded-xl border border-zinc-800 bg-[#121316] p-4 font-mono text-base text-zinc-200 outline-none focus:border-blue-500/40 [color-scheme:dark]"
        />
        <div className="flex flex-wrap gap-2">
          {(
            [
              { value: "local", label: `Local time (${timezone})` },
              { value: "utc", label: "UTC" },
            ] as { value: DateZone; label: string }[]
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => switchZone(option.value)}
              aria-pressed={zone === option.value}
              className={`rounded-lg border px-3 py-2.5 font-mono text-xs transition-all ${
                zone === option.value
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-200"
                  : "border-zinc-800 bg-[#121316] text-zinc-300 hover:border-zinc-600"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        {parsedDate.ok ? (
          <ResultRows
            rows={[
              {
                label: "Seconds",
                value: formatSeconds(parsedDate.milliseconds),
              },
              { label: "Milliseconds", value: String(parsedDate.milliseconds) },
              { label: "Local time", value: formatInZone(parsedDate.milliseconds) },
              { label: "UTC", value: formatInZone(parsedDate.milliseconds, "UTC") },
              {
                label: "ISO 8601",
                value: new Date(parsedDate.milliseconds).toISOString(),
              },
              {
                label: "Relative",
                value: formatRelativeTime(parsedDate.milliseconds, nowMs),
              },
            ]}
          />
        ) : (
          <ErrorNote message={parsedDate.error} />
        )}
      </section>
    </div>
  );
}
