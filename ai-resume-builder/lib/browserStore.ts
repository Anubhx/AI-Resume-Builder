"use client";
import { useMemo, useSyncExternalStore } from "react";
import type { ResumeType } from "@/lib/resume";

export type CurrentResume = { text: string; type: ResumeType; savedId?: string };
export type ResumeDraft = Record<
  "name" | "email" | "phone" | "location" | "summary" | "experience" | "education" | "skills",
  string
>;

type Slots = { resume: CurrentResume; draft: ResumeDraft };
type Owned<T> = { owner: string; value: T };

const storageFor = (slot: keyof Slots) => (slot === "resume" ? localStorage : sessionStorage);
const keyFor = (slot: keyof Slots) => `orbit:${slot}`;
const neverChanges = () => () => {};

export function store<S extends keyof Slots>(slot: S, owner: string, value: Slots[S]) {
  const entry: Owned<Slots[S]> = { owner, value };
  storageFor(slot).setItem(keyFor(slot), JSON.stringify(entry));
}

/**
 * Reads a stored value for this user. Entries carry their owner, so the next
 * person to sign in on a shared computer never sees someone else's resume.
 * Returns undefined while the server-rendered page is still loading.
 */
export function useStored<S extends keyof Slots>(slot: S, owner: string): Slots[S] | null | undefined {
  const raw = useSyncExternalStore(
    neverChanges,
    () => storageFor(slot).getItem(keyFor(slot)),
    () => undefined
  );

  return useMemo(() => {
    if (raw === undefined) return undefined;
    if (raw === null) return null;
    const entry = JSON.parse(raw) as Owned<Slots[S]>;
    return entry.owner === owner ? entry.value : null;
  }, [raw, owner]);
}
