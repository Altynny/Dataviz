import { db, DASHBOARD_ID } from "./db";
import type { DashboardRecord } from "./db";
import type { DashboardCard } from "../../features/dashboard/domain/types";

export type DashboardSnapshot = {
  title: string;
  cards: DashboardCard[];
};

export async function loadDashboard(): Promise<DashboardSnapshot | null> {
  const record = (await db.dashboard.get(DASHBOARD_ID)) as DashboardRecord | undefined;
  if (!record) return null;
  return { title: record.title ?? "", cards: record.cards };
}

export async function saveDashboard(snapshot: DashboardSnapshot): Promise<void> {
  await db.dashboard.put({ id: DASHBOARD_ID, title: snapshot.title, cards: snapshot.cards, updatedAt: Date.now() });
}
