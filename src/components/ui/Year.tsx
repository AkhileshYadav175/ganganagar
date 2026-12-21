"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Current year, read on the client so the page itself can stay fully static. */
export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year ?? ""}</>;
}
