"use client";

import { useEffect, useState } from "react";

const consentKey = "devtoolbox-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Intentional: read localStorage after mount to avoid a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(window.localStorage.getItem(consentKey) === null);
  }, []);

  function choose(value: "accepted" | "rejected") {
    window.localStorage.setItem(consentKey, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-3xl flex-col gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/95 p-3 shadow-xl sm:inset-x-4 sm:bottom-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4 sm:px-5">
      <p className="text-[13px] leading-5 text-zinc-300 sm:text-sm sm:leading-6">
        We use a small cookie to remember your preferences. Google Analytics and Google AdSense may also set cookies for aggregate usage and advertising — what you type or convert in the tools never leaves your browser.
      </p>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 sm:px-4 sm:py-2"
        >
          Necessary only
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="rounded-lg bg-zinc-100 px-3.5 py-1.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-white sm:px-4 sm:py-2"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
