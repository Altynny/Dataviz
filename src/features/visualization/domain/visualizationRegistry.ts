import { emptyChartDefinition } from "../charts/empty/emptyChartDefinition";
import { lineChartDefinition } from "../charts/line/lineChartDefinition";
import { barChartDefinition } from "../charts/bar/barChartDefinition";
import { scatterChartDefinition } from "../charts/scatter/scatterChartDefinition";
import { pieChartDefinition } from "../charts/pie/pieChartDefinition";
import { wordCloudChartDefinition } from "../charts/wordcloud/wordCloudChartDefinition";
import { heatmapChartDefinition } from "../charts/heatmap/heatmapChartDefinition";
import { textChartDefinition } from "../charts/text/textChartDefinition";
import type { ChartDefinition, ChartSpec, ChartType } from "./types";

const definitions: Record<ChartType, ChartDefinition<ChartSpec>> = {
  empty: emptyChartDefinition as ChartDefinition<ChartSpec>,
  line: lineChartDefinition as ChartDefinition<ChartSpec>,
  bar: barChartDefinition as ChartDefinition<ChartSpec>,
  scatter: scatterChartDefinition as ChartDefinition<ChartSpec>,
  pie: pieChartDefinition as ChartDefinition<ChartSpec>,
  wordcloud: wordCloudChartDefinition as ChartDefinition<ChartSpec>,
  heatmap: heatmapChartDefinition as ChartDefinition<ChartSpec>,
  text: textChartDefinition as ChartDefinition<ChartSpec>,
};

function getDefinition<T extends ChartType>(type: T): ChartDefinition<Extract<ChartSpec, { type: T }>> {
  return definitions[type] as unknown as ChartDefinition<Extract<ChartSpec, { type: T }>>;
}

function getAllDefinitions(): ChartDefinition<ChartSpec>[] {
  return Object.values(definitions);
}

function getRegisteredTypes(): ChartType[] {
  return Object.keys(definitions) as ChartType[];
}

export const visualizationRegistry = {
  getDefinition,
  getAllDefinitions,
  getRegisteredTypes,
};
