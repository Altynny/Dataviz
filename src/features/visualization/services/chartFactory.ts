import type { ChartSpec, ChartType } from "../domain/types";
import { visualizationRegistry } from "../domain/visualizationRegistry";

export function createChartSpec(type: ChartType): ChartSpec {
  return visualizationRegistry.getDefinition(type).createDefaultSpec();
}