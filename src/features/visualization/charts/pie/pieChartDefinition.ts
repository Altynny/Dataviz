import type { ChartDefinition, PieChartSpec } from "../../domain/types";
import { createPieSpec } from "./createPieSpec";
import { buildPieOption } from "./buildPieOption";
import PieChartEditor from "./PieChartEditor";

export const pieChartDefinition: ChartDefinition<PieChartSpec> = {
  type: "pie",
  label: "Круговая",
  icon: "🥧",
  createDefaultSpec: createPieSpec,
  buildOption: buildPieOption,
  Editor: PieChartEditor,
};
