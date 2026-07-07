import type { EChartsOption } from "echarts";
import type { Dataset } from "../../../data/domain/types";
import type { EmptyChartSpec } from "../../domain/types";

export function buildEmptyOption(_dataset: Dataset, _spec: EmptyChartSpec): EChartsOption | null {
  return null;
}
