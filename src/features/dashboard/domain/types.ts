import type { ChartId } from "../../visualization/domain/types";

export type DashboardCardId = string;

export type CardLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type DashboardCard = CardLayout & {
  id: DashboardCardId;
  chartId: ChartId;
};
