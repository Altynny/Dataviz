import type { TextChartSpec } from "../../domain/types";
import { createId } from "../../../../shared/utils/createId";

export function createTextSpec(): TextChartSpec {
  return {
    id: createId(),
    type: "text",
    name: "Текстовый блок",
    markdown: "",
    iframeHtml: "",
    showAxisTitles: true,
    showLegend: true,
  };
}
