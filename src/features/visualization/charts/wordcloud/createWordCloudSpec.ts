import type { WordCloudChartSpec } from "../../domain/types";
import { createId } from "../../../../shared/utils/createId";

export function createWordCloudSpec(): WordCloudChartSpec {
  return {
    id: createId(),
    type: "wordcloud",
    name: "Облако слов",
    field: null,
    showAxisTitles: true,
    showLegend: true,
  };
}
