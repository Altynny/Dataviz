import type { EChartsOption } from "echarts";
import type { Dataset } from "../../../data/domain/types";
import type { PieChartSpec } from "../../domain/types";
import { formatCategoryLabel, normalizeNumber } from "../../services/chartData";

export function buildPieOption(dataset: Dataset, spec: PieChartSpec): EChartsOption | null {
  const categoryField = spec.categoryField;
  const valueField = spec.valueField;
  if (!categoryField || !valueField) return null;

  const valueMeta = dataset.columns.find((column) => column.field === valueField);
  if (!valueMeta || valueMeta.type !== "number") return null;

  if (dataset.rows.length === 0) return null;

  const totals = new Map<string, number>();

  dataset.rows.forEach((row, index) => {
    const label = formatCategoryLabel(row[categoryField], index);
    const value = normalizeNumber(row[valueField]) ?? 0;
    totals.set(label, (totals.get(label) ?? 0) + value);
  });

  const data = Array.from(totals.entries()).map(([name, value]) => ({ name, value }));

  return {
    title: { text: spec.name, left: "center" },
    tooltip: { trigger: "item" },
    legend: spec.showLegend ? { orient: "vertical", left: "left", top: 48 } : undefined,
    series: [
      {
        name: valueMeta.title,
        type: "pie",
        radius: "65%",
        center: ["55%", "58%"],
        data,
      },
    ],
  };
}
