import { useMemo } from "react";
import { useDataset } from "../../data/hooks/useDataset";
import { useVisualization } from "../../visualization/hooks/useVisualization";
import ChartRenderer from "../../visualization/components/ChartRenderer";
import { useEssay } from "../hooks/useEssay";
import "./EssayReport.css";

export default function EssayReport() {
  const { dataset } = useDataset();
  const { charts } = useVisualization();
  const { entries } = useEssay();

  const chartById = useMemo(() => new Map(charts.map((chart) => [chart.id, chart])), [charts]);

  const included = entries
    .filter((entry) => entry.included)
    .map((entry) => chartById.get(entry.chartId))
    .filter((chart): chart is NonNullable<typeof chart> => !!chart);

  if (!dataset) {
    return <div className="workspace-card">Сначала загрузите датасет на вкладке «Данные».</div>;
  }

  return (
    <div className="essay-report">
      {included.length === 0 && (
        <div className="workspace-card">Отметьте визуализации на боковой панели, чтобы включить их в отчёт.</div>
      )}

      {included.map((chart) => (
        <section key={chart.id} className="essay-report__item" title={chart.name}>
          <ChartRenderer dataset={dataset} chart={chart} emptyMessage="Недостаточно настроек для построения графика." />
        </section>
      ))}
    </div>
  );
}
