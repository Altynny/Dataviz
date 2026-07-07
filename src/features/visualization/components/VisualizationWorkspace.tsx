import { useDataset } from "../../data/hooks/useDataset";
import { useVisualization } from "../hooks/useVisualization";
import ChartEditorHost from "./ChartEditorHost";
import ChartPreviewHost from "./ChartPreviewHost";
import ChartTabs from "./ChartTabs";
import "./VisualizationWorkspace.css";

export default function VisualizationWorkspace() {
  const { dataset } = useDataset();
  const { charts, activeChartId, activeChart, setActiveChartId, createChart, updateChart, changeChartType, deleteChart } = useVisualization();

  return (
    <section className="visualization-workspace">
      {!dataset && <div className="workspace-card">Сначала загрузите датасет на вкладке «Данные».</div>}

      {dataset && (
        <>
          <ChartTabs
            charts={charts}
            activeChartId={activeChartId}
            onSelect={setActiveChartId}
            onDelete={deleteChart}
            onAdd={() => createChart()}
          />

          <div className="visualization-workspace__grid">
            {activeChart && (
              <ChartEditorHost
                dataset={dataset}
                chart={activeChart}
                onChange={(patch) => updateChart(activeChart.id, patch)}
                onChangeType={(type) => changeChartType(activeChart.id, type)}
              />
            )}

            <section className="visualization-preview-card">
              <ChartPreviewHost dataset={dataset} chart={activeChart} />
            </section>
          </div>
        </>
      )}
    </section>
  );
}