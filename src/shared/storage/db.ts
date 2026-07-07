import Dexie, { type Table } from "dexie";
import type { Dataset } from "../../features/data/domain/types";
import type { ChartId, ChartSpec } from "../../features/visualization/domain/types";
import type { DashboardCard } from "../../features/dashboard/domain/types";
import type { EssayEntry } from "../../features/essay/domain/types";

export type WorkspaceRecord = {
  id: "workspace";
  dataset: Dataset | null;
  updatedAt: number;
};

export type ChartsRecord = {
  id: "charts";
  charts: ChartSpec[];
  activeChartId: ChartId | null;
  updatedAt: number;
};

export type DashboardRecord = {
  id: "dashboard";
  title: string;
  cards: DashboardCard[];
  updatedAt: number;
};

export type EssayRecord = {
  id: "essay";
  title: string;
  entries: EssayEntry[];
  updatedAt: number;
};

class AppDB extends Dexie {
  workspace!: Table<WorkspaceRecord, "workspace">;
  charts!: Table<ChartsRecord, "charts">;
  dashboard!: Table<DashboardRecord, "dashboard">;
  essay!: Table<EssayRecord, "essay">;

  constructor() {
    super("data-viz-app");
    this.version(1).stores({
      workspace: "id, updatedAt",
    });
    this.version(2).stores({
      workspace: "id, updatedAt",
      charts: "id, updatedAt",
    });
    this.version(3).stores({
      workspace: "id, updatedAt",
      charts: "id, updatedAt",
      dashboard: "id, updatedAt",
      essay: "id, updatedAt",
    });
  }
}

export const WORKSPACE_ID = "workspace" as const;
export const CHARTS_ID = "charts" as const;
export const DASHBOARD_ID = "dashboard" as const;
export const ESSAY_ID = "essay" as const;
export const db = new AppDB();
