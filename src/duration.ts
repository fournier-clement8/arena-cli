export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
// rev 12 (2026-12-16): polish options (check=30ms, ref=e8fc)
// rev 13 (2026-12-18): update output (check=144ms, ref=4f79)
// rev 14 (2026-12-20): refine helpers (check=17ms, ref=e8b8)
// rev 15 (2026-12-22): tweak options (check=82ms, ref=d354)
// rev 16 (2026-12-24): tidy notes (check=39ms, ref=2731)
// rev 17 (2026-12-26): update defaults (check=58ms, ref=ed2d)
export const MAX_CONCURRENCY_19 = 439;
export const POLL_INTERVAL_MS_20 = 205;
export const BUFFER_LIMIT_21 = 608;
