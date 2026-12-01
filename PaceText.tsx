"use client";

import { Fragment } from "react";
import { zoneText, zonesFor, type ZoneKey } from "@/lib/paceEngine";
import { usePlanState } from "@/lib/store";

const TOKEN = /(\{\w+\})/g;

/**
 * Renders coach text and swaps pace tokens ({thr}, {hmp}, {easy} …) for live pace badges.
 * Badges read the current 5k time from the store, so the whole plan updates when it changes.
 */
export function PaceText({ text }: { text: string }) {
  const { fiveK } = usePlanState();
  const zones = zonesFor(fiveK);
  if (!text.includes("{")) return <>{text}</>;

  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        const key = part.startsWith("{") && part.endsWith("}") ? part.slice(1, -1) : "";
        const zone = key && key in zones ? zones[key as ZoneKey] : null;
        if (!zone) return <Fragment key={i}>{part}</Fragment>;
        return (
          <span key={i} className={`pace pace-${zone.tone}`} title={`${zone.name} · ${zone.rpe}`}>
            {zone.short} {zoneText(zone)}
            <span className="sr-only"> per km</span>
          </span>
        );
      })}
    </>
  );
}
