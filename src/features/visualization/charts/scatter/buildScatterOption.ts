import type { EChartsOption } from "echarts";
import type { Dataset } from "../../../data/domain/types";
import type { ScatterChartSpec } from "../../domain/types";
import { normalizeNumber } from "../../services/chartData";

export function buildScatterOption(dataset: Dataset, spec: ScatterChartSpec): EChartsOption | null {
  const xField = spec.xField;
  const yField = spec.yField;
  if (!xField || !yField) return null;

  const xMeta = dataset.columns.find((column) => column.field === xField);
  const yMeta = dataset.columns.find((column) => column.field === yField);
  if (!xMeta || xMeta.type !== "number" || !yMeta || yMeta.type !== "number") return null;

  if (dataset.rows.length === 0) return null;

  const seriesData = dataset.rows
    .map((row) => [normalizeNumber(row[xField]), normalizeNumber(row[yField])])
    .filter((point): point is [number, number] => point[0] !== null && point[1] !== null);

  return {
    title: { text: spec.name, left: "center" },
    tooltip: { trigger: "item" },
    legend: spec.showLegend ? { data: [yMeta.title], top: 32 } : undefined,
    grid: { left: 48, right: 24, top: spec.showLegend ? 88 : 64, bottom: spec.showAxisTitles ? 68 : 48, containLabel: true },
    xAxis: {
      type: "value",
      scale: true,
      name: spec.showAxisTitles ? xMeta.title : undefined,
      nameLocation: "middle",
      nameGap: 32,
    },
    yAxis: {
      type: "value",
      scale: true,
      name: spec.showAxisTitles ? yMeta.title : undefined,
      nameLocation: "middle",
      nameGap: 48,
    },
    series: [
      {
        name: yMeta.title,
        type: "scatter",
        data: seriesData,
      },
    ],
  };
}
