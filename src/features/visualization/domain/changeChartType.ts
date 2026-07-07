import { visualizationRegistry } from "./visualizationRegistry";
import type { ChartSpec, ChartType } from "./types";

export function changeChartType(chart: ChartSpec, type: ChartType): ChartSpec {
  const definition = visualizationRegistry.getDefinition(type);
  const defaultSpec = definition.createDefaultSpec();

  return {
    ...defaultSpec,
    id: chart.id,
    name: chart.name,
  };
}
