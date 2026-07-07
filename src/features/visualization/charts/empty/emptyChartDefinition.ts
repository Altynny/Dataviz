import type { ChartDefinition, EmptyChartSpec } from "../../domain/types";
import { createEmptySpec } from "./createEmptySpec";
import { buildEmptyOption } from "./buildEmptyOption";
import EmptyChartEditor from "./EmptyChartEditor";

export const emptyChartDefinition: ChartDefinition<EmptyChartSpec> = {
  type: "empty",
  label: "Не выбрано",
  icon: "◌",
  createDefaultSpec: createEmptySpec,
  buildOption: buildEmptyOption,
  Editor: EmptyChartEditor,
};
