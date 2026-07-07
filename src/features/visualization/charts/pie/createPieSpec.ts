import type { PieChartSpec } from "../../domain/types";
import { createId } from "../../../../shared/utils/createId";

export function createPieSpec(): PieChartSpec {
  return {
    id: createId(),
    type: "pie",
    name: "Круговая диаграмма",
    categoryField: null,
    valueField: null,
    showAxisTitles: true,
    showLegend: true,
  };
}
