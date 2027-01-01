"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const getToday = () =>
  new Date().toLocaleDateString("en-US", { dateStyle: "full" });

// The page is prerendered, so the date is only read in the browser. This keeps
// it current and in the visitor's time zone instead of frozen at build time.
const getServerToday = () => null;

export function Today() {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);

  // The non-breaking space reserves the line so the layout doesn't shift.
  return <p className="text-center text-lg">{today ?? "\u00a0"}</p>;
}
