import { useMemo, useState } from "react";
import { useDataset } from "../../data/hooks/useDataset";
import { useVisualization } from "../../visualization/hooks/useVisualization";
import { useDashboard } from "../hooks/useDashboard";
import { exportDashboardHtml } from "../services/exportDashboardHtml";
import { downloadHtmlFile } from "../../../shared/services/htmlExport";
import DashboardCardView from "./DashboardCardView";
import "../../../shared/styles/button.css";
import "./DashboardWorkspace.css";

const MIN_CANVAS_HEIGHT = 600;
const CANVAS_PADDING = 120;

export default function DashboardWorkspace() {
  const { dataset } = useDataset();
  const { charts } = useVisualization();
  const { title, setTitle, cards, isReady, addCard, removeCard, updateCardLayout } = useDashboard();
  const [draftChartId, setDraftChartId] = useState("");

  const usedChartIds = useMemo(() => new Set(cards.map((card) => card.chartId)), [cards]);
  const availableCharts = useMemo(
    () => charts.filter((chart) => chart.type !== "empty" && !usedChartIds.has(chart.id)),
    [charts, usedChartIds]
  );

  const canvasHeight = cards.reduce((max, card) => Math.max(max, card.y + card.height), MIN_CANVAS_HEIGHT) + CANVAS_PADDING;

  const handleAdd = () => {
    if (!draftChartId) return;
    addCard(draftChartId);
    setDraftChartId("");
  };

  const handleExport = () => {
    if (!dataset) return;
    const html = exportDashboardHtml(dataset, charts, cards, title);
    downloadHtmlFile(`${dataset.name}-dashboard.html`, html);
  };

  if (!isReady) return null;

  return (
    <section className="dashboard-workspace">
      <input
        type="text"
        className="dashboard-workspace__title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Заголовок дашборда"
      />

      <div className="dashboard-workspace__toolbar">
        <select
          className="dashboard-workspace__picker"
          value={draftChartId}
          onChange={(e) => setDraftChartId(e.target.value)}
          disabled={!dataset || availableCharts.length === 0}
        >
          <option value="">Выберите визуализацию…</option>
          {availableCharts.map((chart) => (
            <option key={chart.id} value={chart.id}>
              {chart.name}
            </option>
          ))}
        </select>

        <button type="button" className="app-button" onClick={handleAdd} disabled={!draftChartId}>
          Добавить карточку
        </button>

        <button
          type="button"
          className="app-button app-button--primary dashboard-workspace__export"
          onClick={handleExport}
          disabled={!dataset || cards.length === 0}
        >
          Экспорт в HTML
        </button>
      </div>

      {!dataset && <div className="workspace-card">Сначала загрузите датасет на вкладке «Данные».</div>}

      {dataset && cards.length === 0 && (
        <div className="workspace-card">Добавьте на дашборд одну из созданных визуализаций.</div>
      )}

      {dataset && cards.length > 0 && (
        <div className="dashboard-workspace__canvas" style={{ height: canvasHeight }}>
          {cards.map((card) => {
            const chart = charts.find((item) => item.id === card.chartId);
            if (!chart) return null;

            const obstacles = cards.filter((other) => other.id !== card.id);

            return (
              <DashboardCardView
                key={card.id}
                card={card}
                chart={chart}
                dataset={dataset}
                obstacles={obstacles}
                onLayoutChange={(layout) => updateCardLayout(card.id, layout)}
                onRemove={() => removeCard(card.id)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
