import type { ChartDefinition, HeatmapChartSpec } from "../../domain/types";
import { createHeatmapSpec } from "./createHeatmapSpec";
import { buildHeatmapOption } from "./buildHeatmapOption";
import HeatmapEditor from "./HeatmapEditor";

export const heatmapChartDefinition: ChartDefinition<HeatmapChartSpec> = {
  type: "heatmap",
  label: "Тепловая карта",
  icon: "🟥",
  createDefaultSpec: createHeatmapSpec,
  buildOption: buildHeatmapOption,
  Editor: HeatmapEditor,
};
