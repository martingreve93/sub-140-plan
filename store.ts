"use client";

/**
 * Plan state store. LocalStorage is the source of truth on the device; every change is also
 * pushed (debounced) to the server under a private sync code so progress can be restored on
 * another device or inside the installed Home Screen app.
 */
import { useSyncExternalStore } from "react";
import type { EventId } from "@/data/types";
import type { Status } from "./adaptiveEngine";
import { isoOf } from "./dates";
import { DEFAULT_5K, isValidFiveK, parseTime } from "./paceEngine";

const STORE_KEY = "sub140.plan.v1";
const CODE_KEY = "sub140.sync.v1";
const EVENT_IDS: EventId[] = ["parkrun1", "parkrun2", "brace", "parkrun3", "arace"];
const DAY_KEY = /^w([1-9]|1\d|2[0-3])d[0-6]$/;
const CODE_RE = /^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}$/;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export interface DayLog {
  km?: string;
  time?: string;
  notes?: string;
}

export interface PlanState {
  version: 1;
  fiveK: string;
  status: Record<string, Status>;
  logs: Record<string, DayLog>;
  results: Partial<Record<EventId, string>>;
  checks: Record<string, boolean>;
  updatedAt: number;
}

export interface SyncInfo {
  status: "idle" | "saving" | "saved" | "offline";
  code: string | null;
  at: number | null;
}

export const DEFAULT_STATE: PlanState = {
  version: 1,
  fiveK: DEFAULT_5K,
  status: {},
  logs: {},
  results: {},
  checks: {},
  updatedAt: 0,
};

const SERVER_SYNC: SyncInfo = { status: "idle", code: null, at: null };

let state: PlanState = DEFAULT_STATE;
let sync: SyncInfo = SERVER_SYNC;
let loaded = false;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown, max: number) => (typeof v === "string" && v.length > 0 ? v.slice(0, max) : undefined);

/** Validates untrusted JSON (localStorage, import file, server) into a clean PlanState. */
export function sanitize(raw: unknown): PlanState | null {
  if (!isRecord(raw)) return null;
  const src = isRecord(raw.state) ? raw.state : raw;
  if (!("status" in src) && !("fiveK" in src) && !("logs" in src)) return null;

  const out: PlanState = { ...DEFAULT_STATE, status: {}, logs: {}, results: {}, checks: {} };

  const fiveK = str(src.fiveK, 8);
  if (fiveK && isValidFiveK(parseTime(fiveK))) out.fiveK = fiveK;

  if (isRecord(src.status)) {
    for (const [k, v] of Object.entries(src.status)) {
      if (DAY_KEY.test(k) && (v === "done" || v === "easy" || v === "rest")) out.status[k] = v;
    }
  }
  if (isRecord(src.logs)) {
    for (const [k, v] of Object.entries(src.logs)) {
      if (!DAY_KEY.test(k) || !isRecord(v)) continue;
      const log: DayLog = {};
      const km = str(v.km, 8);
      const time = str(v.time, 12);
      const notes = str(v.notes, 2000);
      if (km) log.km = km;
      if (time) log.time = time;
      if (notes) log.notes = notes;
      if (km || time || notes) out.logs[k] = log;
    }
  }
  if (isRecord(src.results)) {
    for (const id of EVENT_IDS) {
      const t = str(src.results[id], 10);
      if (t) out.results[id] = t;
    }
  }
  if (isRecord(src.checks)) {
    let n = 0;
    for (const [k, v] of Object.entries(src.checks)) {
      if (v === true && k.length <= 24 && n < 400) {
        out.checks[k] = true;
        n += 1;
      }
    }
  }
  out.updatedAt = typeof src.updatedAt === "number" ? src.updatedAt : Date.now();
  return out;
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (raw) state = sanitize(JSON.parse(raw)) ?? DEFAULT_STATE;
    const code = window.localStorage.getItem(CODE_KEY);
    if (code && CODE_RE.test(code)) sync = { ...sync, code };
  } catch {
    // Private mode or corrupted storage: start from the default plan.
  }
}

function persist() {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked — state still lives in memory for this session.
  }
}

function setSync(patch: Partial<SyncInfo>) {
  sync = { ...sync, ...patch };
  emit();
}

function ensureCode(): string {
  if (sync.code) return sync.code;
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  const chars = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]);
  const code = [0, 4, 8, 12].map((i) => chars.slice(i, i + 4).join("")).join("-");
  try {
    window.localStorage.setItem(CODE_KEY, code);
  } catch {
    // ignore
  }
  sync = { ...sync, code };
  return code;
}

async function push() {
  const code = ensureCode();
  setSync({ status: "saving" });
  try {
    const res = await fetch("/api/state", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code, state }),
    });
    if (!res.ok) throw new Error(String(res.status));
    setSync({ status: "saved", at: Date.now() });
  } catch {
    setSync({ status: "offline" });
  }
}

function commit(next: PlanState) {
  state = { ...next, updatedAt: Date.now() };
  persist();
  emit();
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void push(), 1200);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getState() {
  load();
  return state;
}

function getSync() {
  load();
  return sync;
}

export function usePlanState(): PlanState {
  return useSyncExternalStore(subscribe, getState, () => DEFAULT_STATE);
}

export function useSyncInfo(): SyncInfo {
  return useSyncExternalStore(subscribe, getSync, () => SERVER_SYNC);
}

function subscribeDay(listener: () => void) {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
}

/** Today's local date as YYYY-MM-DD; null during server render so markup hydrates identically. */
export function useToday(): string | null {
  return useSyncExternalStore(
    subscribeDay,
    () => isoOf(new Date()),
    () => null,
  );
}

/* ---------- Mutations ---------- */

export function setStatus(id: string, value: Status | null) {
  const current = getState();
  const status = { ...current.status };
  if (value) status[id] = value;
  else delete status[id];
  commit({ ...current, status });
}

export function setLog(id: string, patch: DayLog) {
  const current = getState();
  const merged: DayLog = { ...current.logs[id], ...patch };
  const logs = { ...current.logs };
  if (!merged.km && !merged.time && !merged.notes) delete logs[id];
  else logs[id] = merged;
  commit({ ...current, logs });
}

export function setFiveK(value: string) {
  if (!isValidFiveK(parseTime(value))) return;
  commit({ ...getState(), fiveK: value });
}

export function setResult(id: EventId, value: string) {
  const current = getState();
  const results = { ...current.results };
  if (value) results[id] = value;
  else delete results[id];
  commit({ ...current, results });
}

export function toggleCheck(key: string) {
  const current = getState();
  const checks = { ...current.checks };
  if (checks[key]) delete checks[key];
  else checks[key] = true;
  commit({ ...current, checks });
}

export function clearChecks(prefix: string) {
  const current = getState();
  const checks = Object.fromEntries(Object.entries(current.checks).filter(([k]) => !k.startsWith(prefix)));
  commit({ ...current, checks });
}

export function resetAll() {
  commit({ ...DEFAULT_STATE, status: {}, logs: {}, results: {}, checks: {} });
}

/** Replaces the whole state from an import. Returns false when the payload is not a valid backup. */
export function importState(raw: unknown): boolean {
  const next = sanitize(raw);
  if (!next) return false;
  getState();
  commit(next);
  return true;
}

export function exportPayload(): string {
  return JSON.stringify({ app: "sub140", version: 1, exportedAt: new Date().toISOString(), state: getState() }, null, 2);
}

export type RestoreResult = "ok" | "invalid" | "notfound" | "error";

/** Pulls a backup from the server by sync code and adopts that code on this device. */
export async function restoreFromCode(input: string): Promise<RestoreResult> {
  const code = input.trim().toUpperCase();
  if (!CODE_RE.test(code)) return "invalid";
  try {
    const res = await fetch(`/api/state?code=${encodeURIComponent(code)}`, { cache: "no-store" });
    if (res.status === 404) return "notfound";
    if (!res.ok) return "error";
    const next = sanitize(await res.json());
    if (!next) return "error";
    getState();
    if (timer) clearTimeout(timer);
    state = next;
    persist();
    try {
      window.localStorage.setItem(CODE_KEY, code);
    } catch {
      // ignore
    }
    sync = { status: "saved", code, at: Date.now() };
    emit();
    return "ok";
  } catch {
    return "error";
  }
}
