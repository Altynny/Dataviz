import "echarts-wordcloud";
import type { EChartsOption } from "echarts";
import type { Dataset } from "../../../data/domain/types";
import type { WordCloudChartSpec } from "../../domain/types";
import { formatCategoryLabel } from "../../services/chartData";

export function buildWordCloudOption(dataset: Dataset, spec: WordCloudChartSpec): EChartsOption | null {
  const field = spec.field;
  if (!field) return null;
  if (dataset.rows.length === 0) return null;

  const counts = new Map<string, number>();

  dataset.rows.forEach((row, index) => {
    const label = formatCategoryLabel(row[field], index);
    if (!label) return;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  });

  const data = Array.from(counts.entries()).map(([name, value]) => ({ name, value }));
  if (data.length === 0) return null;

  return {
    title: { text: spec.name, left: "center" },
    tooltip: {},
    series: [
      {
        type: "wordCloud",
        shape: "circle",
        sizeRange: [14, 64],
        rotationRange: [0, 0],
        gridSize: 8,
        data,
      },
    ],
  } as EChartsOption;
}
