import type { EChartsOption } from "echarts";
import type { Dataset } from "../../../data/domain/types";
import type { LineChartSpec } from "../../domain/types";
import { formatCategoryLabel, normalizeNumber } from "../../services/chartData";

export function buildLineOption(dataset: Dataset, spec: LineChartSpec): EChartsOption | null {
  const yField = spec.yField;
  if (!yField) return null;

  const yMeta = dataset.columns.find((column) => column.field === yField);
  if (!yMeta || yMeta.type !== "number") return null;

  if (dataset.rows.length === 0) return null;

  const xField = spec.xField;
  const xMeta = xField ? dataset.columns.find((column) => column.field === xField) : null;
  const categories = dataset.rows.map((row, index) => (xField ? formatCategoryLabel(row[xField], index) : String(index + 1)));
  const seriesData = dataset.rows.map((row) => normalizeNumber(row[yField]));

  return {
    title: { text: spec.name, left: "center" },
    tooltip: { trigger: "axis" },
    legend: spec.showLegend ? { data: [yMeta.title], top: 32 } : undefined,
    grid: { left: 48, right: 24, top: spec.showLegend ? 88 : 64, bottom: spec.showAxisTitles ? 68 : 48, containLabel: true },
    xAxis: {
      type: "category",
      data: categories,
      name: spec.showAxisTitles ? (xMeta?.title ?? "") : undefined,
      nameLocation: "middle",
      nameGap: 32,
      axisLabel: { hideOverlap: true },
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
        type: "line",
        smooth: spec.smooth,
        showSymbol: false,
        connectNulls: true,
        data: seriesData,
      },
    ],
  };
}
