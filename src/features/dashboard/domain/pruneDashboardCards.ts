import type { ChartId } from "../../visualization/domain/types";
import type { DashboardCard } from "./types";

export function pruneDashboardCards(cards: DashboardCard[], validChartIds: ChartId[]): DashboardCard[] {
  const validIds = new Set(validChartIds);
  const next = cards.filter((card) => validIds.has(card.chartId));
  return next.length === cards.length ? cards : next;
}
