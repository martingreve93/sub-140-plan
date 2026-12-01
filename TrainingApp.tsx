"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { WEEKS } from "@/data";
import type { StrengthId } from "@/data/types";
import { adaptWeek } from "@/lib/adaptiveEngine";
import { planPosition, TOTAL_WEEKS } from "@/lib/dates";
import { usePlanState, useToday } from "@/lib/store";
import PacesTab from "./PacesTab";
import ScheduleTab, { FILTERS, matchesFilter, type Filter } from "./ScheduleTab";
import StatsTab from "./StatsTab";
import StrengthTab from "./StrengthTab";

type Tab = "schedule" | "paces" | "strength" | "stats";

const TABS: { id: Tab; icon: string; label: string }[] = [
  { id: "schedule", icon: "📅", label: "Schedule" },
  { id: "paces", icon: "⚡", label: "Paces & Races" },
  { id: "strength", icon: "🏋️‍♂️", label: "Strength & Prehab" },
  { id: "stats", icon: "📊", label: "Stats & Backup" },
];

const EVENT_WEEKS = new Set(WEEKS.filter((w) => w.eventId).map((w) => w.n));

export default function TrainingApp() {
  const state = usePlanState();
  const today = useToday();
  const now = useMemo(() => planPosition(today), [today]);

  const [tab, setTab] = useState<Tab>("schedule");
  const [filter, setFilter] = useState<Filter>("all");
  const [openWeeks, setOpenWeeks] = useState<Record<number, boolean>>({});
  const [openDays, setOpenDays] = useState<Record<string, boolean>>({});
  const [strengthId, setStrengthId] = useState<StrengthId>("A");
  const [currentInView, setCurrentInView] = useState(false);

  const weeks = useMemo(() => WEEKS.map((w) => adaptWeek(w, state.status, state.logs)), [state.status, state.logs]);

  const goTab = useCallback((next: Tab) => {
    setTab(next);
    window.scrollTo(0, 0);
  }, []);

  // The Jump button only appears once the current week has scrolled out of view (or is filtered out),
  // so it never sits on top of the check-in buttons while you are working inside this week.
  const currentWeek = WEEKS[now.week - 1];
  const currentListed = currentWeek ? matchesFilter(filter, currentWeek) : false;

  useEffect(() => {
    if (tab !== "schedule" || !currentListed) return;
    const el = document.getElementById(`week-${now.week}`);
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setCurrentInView(Boolean(entry?.isIntersecting)), {
      rootMargin: "-160px 0px -90px 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [tab, currentListed, now.week]);

  const showJump = tab === "schedule" && now.phase !== "unknown" && (!currentListed || !currentInView);

  const jump = useCallback(() => {
    setFilter("all");
    setOpenWeeks((o) => ({ ...o, [now.week]: true }));
    window.setTimeout(() => {
      const el = document.getElementById(`week-${now.week}`);
      if (!el) return;
      // Land the card just below the sticky header, whatever its height (safe area, pills row).
      const header = document.querySelector("header");
      const top = el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 150) - 10;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    }, 60);
  }, [now.week]);

  const openStrength = useCallback(
    (id: StrengthId) => {
      setStrengthId(id);
      goTab("strength");
    },
    [goTab],
  );

  return (
    <div className="relative mx-auto min-h-dvh max-w-[560px] bg-paper shadow-[0_0_60px_rgba(20,24,29,0.12)]">
      <header className="sticky top-0 z-30 bg-ink text-white" style={{ paddingTop: "env(safe-area-inset-top)" }}>
        <div className="flex items-end justify-between gap-3 px-4 pb-2.5 pt-3">
          <div className="min-w-0">
            <h1 className="font-display text-[30px] font-bold leading-none tracking-tight">
              SUB 1:40
              <span aria-hidden className="ml-2 inline-block h-[5px] w-7 rounded-full bg-flag align-middle" />
            </h1>
            <p className="mt-1 truncate text-[13px] text-white/75">Copenhagen half marathon · 9 May 2027</p>
          </div>
          <div className="shrink-0 text-right">
            {now.phase === "live" ? (
              <>
                <p className="font-display text-[22px] font-bold leading-none tabular-nums">
                  WEEK {now.week}
                  <span className="text-white/60"> / {TOTAL_WEEKS}</span>
                </p>
                <p className="mt-1 text-[13px] text-white/75 tabular-nums">
                  {now.daysToRace === 0 ? "Race day" : `${now.daysToRace} days to race`}
                </p>
              </>
            ) : now.phase === "pre" ? (
              <>
                <p className="font-display text-[22px] font-bold leading-none tabular-nums">
                  {now.daysToStart} {now.daysToStart === 1 ? "DAY" : "DAYS"}
                </p>
                <p className="mt-1 text-[13px] text-white/75">until Week 1 · 30 Nov</p>
              </>
            ) : now.phase === "post" ? (
              <>
                <p className="font-display text-[22px] font-bold leading-none">COMPLETE</p>
                <p className="mt-1 text-[13px] text-white/75">23 of 23 weeks</p>
              </>
            ) : (
              <>
                <p className="font-display text-[22px] font-bold leading-none">23 WEEKS</p>
                <p className="mt-1 text-[13px] text-white/75">30 Nov → 9 May</p>
              </>
            )}
          </div>
        </div>

        {/* 23-week timeline: past · current · future, race/test weeks sit taller */}
        <div className="flex items-end gap-[3px] px-4 pb-2.5" aria-hidden>
          {WEEKS.map((w) => {
            const past = now.phase === "post" || (now.phase === "live" && w.n < now.week);
            const current = now.phase === "live" && w.n === now.week;
            return (
              <span
                key={w.n}
                className={`flex-1 rounded-full ${EVENT_WEEKS.has(w.n) ? "h-[7px]" : "h-[3px]"} ${
                  current ? "bg-flag" : past ? "bg-white/80" : EVENT_WEEKS.has(w.n) ? "bg-white/45" : "bg-white/20"
                }`}
              />
            );
          })}
        </div>

        {tab === "schedule" && (
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3" role="group" aria-label="Filter weeks by phase">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                    active ? "bg-white text-ink" : "border border-white/25 text-white/85 active:bg-white/10"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      <main
        className="px-3 pt-4"
        style={{ paddingBottom: `calc(env(safe-area-inset-bottom) + ${tab === "schedule" ? 148 : 92}px)` }}
      >
        {tab === "schedule" && (
          <ScheduleTab
            weeks={weeks}
            filter={filter}
            now={now}
            state={state}
            openWeeks={openWeeks}
            openDays={openDays}
            onToggleWeek={(n, open) => setOpenWeeks((o) => ({ ...o, [n]: open }))}
            onToggleDay={(id, open) => setOpenDays((o) => ({ ...o, [id]: open }))}
            onOpenStrength={openStrength}
          />
        )}
        {tab === "paces" && <PacesTab state={state} />}
        {tab === "strength" && <StrengthTab state={state} selected={strengthId} onSelect={setStrengthId} />}
        {tab === "stats" && <StatsTab state={state} weeks={weeks} today={today} />}
      </main>

      {showJump && (
        <div
          className="pointer-events-none fixed inset-x-0 z-30 mx-auto flex max-w-[560px] justify-end px-3"
          style={{ bottom: "calc(env(safe-area-inset-bottom) + 70px)" }}
        >
          <button
            type="button"
            onClick={jump}
            className="pointer-events-auto flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white shadow-lg shadow-black/30 active:scale-[0.98]"
          >
            <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-flag" />
            Jump to Current Week
          </button>
        </div>
      )}

      <nav
        aria-label="Sections"
        className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[560px] border-t border-line bg-card"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-4">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => goTab(t.id)}
                className={`relative flex h-[58px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-semibold leading-none ${
                  active ? "text-accent" : "text-muted"
                }`}
              >
                {active && <span aria-hidden className="absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-accent" />}
                <span aria-hidden className={`text-[20px] leading-none ${active ? "" : "opacity-70 grayscale"}`}>
                  {t.icon}
                </span>
                <span className="whitespace-nowrap">{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
