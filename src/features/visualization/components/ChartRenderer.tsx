import { useMemo } from "react";
import type { Dataset } from "../../data/domain/types";
import { visualizationRegistry } from "../domain/visualizationRegistry";
import type { ChartSpec } from "../domain/types";
import EChartPreview from "./EChartPreview";
import TextChartView from "../charts/text/TextChartView";

type Props = {
  dataset: Dataset;
  chart: ChartSpec | null;
  emptyMessage?: string;
};

export default function ChartRenderer({ dataset, chart, emptyMessage = "Выберите поля для построения графика." }: Props) {
  const option = useMemo(() => {
    if (!chart || chart.type === "text") return null;
    const definition = visualizationRegistry.getDefinition(chart.type);
    return definition.buildOption(dataset, chart as never);
  }, [dataset, chart]);

  if (chart?.type === "text") {
    return <TextChartView chart={chart} />;
  }

  return <EChartPreview option={option} emptyMessage={emptyMessage} />;
}
