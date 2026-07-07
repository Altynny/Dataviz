import type { EmptyChartSpec } from "../../domain/types";
import { createId } from "../../../../shared/utils/createId";

export function createEmptySpec(): EmptyChartSpec {
  return {
    id: createId(),
    type: "empty",
    name: "Новая визуализация",
    showAxisTitles: true,
    showLegend: true,
  };
}
