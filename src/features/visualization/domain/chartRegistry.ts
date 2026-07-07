import { lineChartDefinition } from "../charts/line/lineChartDefinition";
import { barChartDefinition } from "../charts/bar/barChartDefinition";
import { emptyChartDefinition } from "../charts/empty/emptyChartDefinition";

export const chartRegistry = {
  empty: emptyChartDefinition,
  line: lineChartDefinition,
  bar: barChartDefinition,
} as const;