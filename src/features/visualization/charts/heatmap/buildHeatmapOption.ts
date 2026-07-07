import type { EChartsOption } from "echarts";
import type { Dataset } from "../../../data/domain/types";
import type { HeatmapChartSpec } from "../../domain/types";
import { formatCategoryLabel, normalizeNumber } from "../../services/chartData";

export function buildHeatmapOption(dataset: Dataset, spec: HeatmapChartSpec): EChartsOption | null {
  const xField = spec.xField;
  const yField = spec.yField;
  if (!xField || !yField) return null;
  if (dataset.rows.length === 0) return null;

  const xMeta = dataset.columns.find((column) => column.field === xField);
  const yMeta = dataset.columns.find((column) => column.field === yField);

  const valueField = spec.valueField;
  const valueMeta = valueField ? dataset.columns.find((column) => column.field === valueField) : null;
  if (valueField && (!valueMeta || valueMeta.type !== "number")) return null;

  const xCategories: string[] = [];
  const yCategories: string[] = [];
  const xIndex = new Map<string, number>();
  const yIndex = new Map<string, number>();
  const totals = new Map<string, number>();

  dataset.rows.forEach((row, index) => {
    const xLabel = formatCategoryLabel(row[xField], index);
    const yLabel = formatCategoryLabel(row[yField], index);

    if (!xIndex.has(xLabel)) {
      xIndex.set(xLabel, xCategories.length);
      xCategories.push(xLabel);
    }
    if (!yIndex.has(yLabel)) {
      yIndex.set(yLabel, yCategories.length);
      yCategories.push(yLabel);
    }

    const key = `${xIndex.get(xLabel)}:${yIndex.get(yLabel)}`;
    const increment = valueField ? (normalizeNumber(row[valueField]) ?? 0) : 1;
    totals.set(key, (totals.get(key) ?? 0) + increment);
  });

  const data = Array.from(totals.entries()).map(([key, value]) => {
    const [xi, yi] = key.split(":").map(Number);
    return [xi, yi, value];
  });

  const maxValue = data.reduce((max, point) => Math.max(max, point[2]), 1);

  return {
    title: { text: spec.name, left: "center" },
    tooltip: { position: "top" },
    grid: { left: 48, right: 24, top: 64, bottom: spec.showAxisTitles ? 90 : 70, containLabel: true },
    xAxis: {
      type: "category",
      data: xCategories,
      name: spec.showAxisTitles ? (xMeta?.title ?? "") : undefined,
      nameLocation: "middle",
      nameGap: 32,
      splitArea: { show: true },
    },
    yAxis: {
      type: "category",
      data: yCategories,
      name: spec.showAxisTitles ? (yMeta?.title ?? "") : undefined,
      nameLocation: "middle",
      nameGap: 56,
      splitArea: { show: true },
    },
    visualMap: {
      min: 0,
      max: maxValue,
      calculable: true,
      orient: "horizontal",
      left: "center",
      bottom: 8,
    },
    series: [
      {
        name: valueMeta?.title ?? "Количество строк",
        type: "heatmap",
        data,
        label: { show: false },
      },
    ],
  };
}
