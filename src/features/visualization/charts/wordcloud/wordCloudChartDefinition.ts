import type { ChartDefinition, WordCloudChartSpec } from "../../domain/types";
import { createWordCloudSpec } from "./createWordCloudSpec";
import { buildWordCloudOption } from "./buildWordCloudOption";
import WordCloudEditor from "./WordCloudEditor";

export const wordCloudChartDefinition: ChartDefinition<WordCloudChartSpec> = {
  type: "wordcloud",
  label: "Облако слов",
  icon: "☁️",
  createDefaultSpec: createWordCloudSpec,
  buildOption: buildWordCloudOption,
  Editor: WordCloudEditor,
};
