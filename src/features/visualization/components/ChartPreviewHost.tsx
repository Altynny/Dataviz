import type { Dataset } from "../../data/domain/types";
import type { ChartSpec } from "../domain/types";
import ChartRenderer from "./ChartRenderer";

type Props = {
  dataset: Dataset;
  chart: ChartSpec | null;
};

export default function ChartPreviewHost({ dataset, chart }: Props) {
  return <ChartRenderer dataset={dataset} chart={chart} emptyMessage="Выберите поля для построения графика." />;
}
