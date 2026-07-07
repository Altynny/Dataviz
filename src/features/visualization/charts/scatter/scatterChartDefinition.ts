import type { ChartDefinition, ScatterChartSpec } from "../../domain/types";
import { createScatterSpec } from "./createScatterSpec";
import { buildScatterOption } from "./buildScatterOption";
import ScatterChartEditor from "./ScatterChartEditor";

export const scatterChartDefinition: ChartDefinition<ScatterChartSpec> = {
  type: "scatter",
  label: "Точечная",
  icon: "✳️",
  createDefaultSpec: createScatterSpec,
  buildOption: buildScatterOption,
  Editor: ScatterChartEditor,
};
