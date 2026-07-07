import type { EChartsOption } from "echarts";
import type { Dataset } from "../../../data/domain/types";
import type { EmptyChartSpec } from "../../domain/types";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function buildEmptyOption(_dataset: Dataset, _spec: EmptyChartSpec): EChartsOption | null {
  return null;
}
