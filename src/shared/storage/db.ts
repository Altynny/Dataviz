import Dexie, { type Table } from "dexie";
import type { Dataset } from "../../features/data/domain/types";
import type { ChartId, ChartSpec } from "../../features/visualization/domain/types";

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

class AppDB extends Dexie {
  workspace!: Table<WorkspaceRecord, "workspace">;
  charts!: Table<ChartsRecord, "charts">;

  constructor() {
    super("data-viz-app");
    this.version(1).stores({
      workspace: "id, updatedAt",
    });
    this.version(2).stores({
      workspace: "id, updatedAt",
      charts: "id, updatedAt",
    });
  }
}

export const WORKSPACE_ID = "workspace" as const;
export const CHARTS_ID = "charts" as const;
export const db = new AppDB();