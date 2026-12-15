"use client";

import { useSyncExternalStore } from "react";

// The footer is part of statically prerendered pages, so a plain
// `new Date().getFullYear()` freezes the year at build time. The server
// snapshot keeps the prerendered HTML (and hydration) consistent; the
// client snapshot then swaps in the visitor's current year.
const BUILD_YEAR = new Date().getFullYear();
const noopSubscribe = () => () => {};

export function CurrentYear() {
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  return <>{year}</>;
}
