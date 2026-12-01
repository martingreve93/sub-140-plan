/** 37.5 → "37.5", 41 → "41" */
export function fmtKm(km: number): string {
  return String(Math.round(km * 10) / 10);
}
