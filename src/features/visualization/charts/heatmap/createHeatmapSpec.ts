import type { HeatmapChartSpec } from "../../domain/types";
import { createId } from "../../../../shared/utils/createId";

export function createHeatmapSpec(): HeatmapChartSpec {
  return {
    id: createId(),
    type: "heatmap",
    name: "Тепловая карта",
    xField: null,
    yField: null,
    valueField: null,
    showAxisTitles: true,
    showLegend: true,
  };
}
