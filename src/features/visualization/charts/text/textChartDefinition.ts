import type { ChartDefinition, TextChartSpec } from "../../domain/types";
import { createTextSpec } from "./createTextSpec";
import { buildTextOption } from "./buildTextOption";
import TextChartEditor from "./TextChartEditor";

export const textChartDefinition: ChartDefinition<TextChartSpec> = {
  type: "text",
  label: "Текст",
  icon: "📝",
  createDefaultSpec: createTextSpec,
  buildOption: buildTextOption,
  Editor: TextChartEditor,
};
