import type { ScatterChartSpec } from "../../domain/types";
import { createId } from "../../../../shared/utils/createId";

export function createScatterSpec(): ScatterChartSpec {
  return {
    id: createId(),
    type: "scatter",
    name: "Точечная диаграмма",
    xField: null,
    yField: null,
    showAxisTitles: true,
    showLegend: true,
  };
}
