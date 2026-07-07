import type { ChartId } from "../../visualization/domain/types";
import type { EssayEntry } from "./types";

export function syncEssayEntries(entries: EssayEntry[], chartIds: ChartId[]): EssayEntry[] {
  const idSet = new Set(chartIds);
  const kept = entries.filter((entry) => idSet.has(entry.chartId));

  const keptIds = new Set(kept.map((entry) => entry.chartId));
  const added = chartIds.filter((id) => !keptIds.has(id)).map((chartId): EssayEntry => ({ chartId, included: false }));

  if (added.length === 0 && kept.length === entries.length) return entries;

  return [...kept, ...added];
}
