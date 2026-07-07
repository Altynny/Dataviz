import { db, CHARTS_ID } from "./db";
import type { ChartsRecord } from "./db";
import type { ChartId, ChartSpec } from "../../features/visualization/domain/types";

export type ChartsSnapshot = {
  charts: ChartSpec[];
  activeChartId: ChartId | null;
};

export async function loadCharts(): Promise<ChartsSnapshot | null> {
  const record = await db.charts.get(CHARTS_ID) as ChartsRecord | undefined;
  if (!record) return null;
  return { charts: record.charts, activeChartId: record.activeChartId };
}

export async function saveCharts(snapshot: ChartsSnapshot): Promise<void> {
  await db.charts.put({ id: CHARTS_ID, charts: snapshot.charts, activeChartId: snapshot.activeChartId, updatedAt: Date.now() });
}

export async function clearCharts(): Promise<void> {
  await db.charts.delete(CHARTS_ID);
}
