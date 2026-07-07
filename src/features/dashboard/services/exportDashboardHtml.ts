import type { EChartsOption } from "echarts";
import { visualizationRegistry } from "../../visualization/domain/visualizationRegistry";
import { renderMarkdownToHtml, sanitizeIframeHtml } from "../../visualization/charts/text/renderMarkdown";
import { buildStandaloneHtmlDocument } from "../../../shared/services/htmlExport";
import type { Dataset } from "../../data/domain/types";
import type { ChartSpec } from "../../visualization/domain/types";
import type { DashboardCard } from "../domain/types";

const MIN_CANVAS_HEIGHT = 600;
const CANVAS_PADDING = 40;

type ChartItem = { kind: "chart"; containerId: string; option: EChartsOption; layout: DashboardCard };
type TextItem = { kind: "text"; containerId: string; html: string; layout: DashboardCard };
type ExportItem = ChartItem | TextItem;

function buildTextHtml(chart: Extract<ChartSpec, { type: "text" }>): string {
  const markdownHtml = chart.markdown.trim() ? renderMarkdownToHtml(chart.markdown) : "";
  const iframeHtml = chart.iframeHtml.trim() ? sanitizeIframeHtml(chart.iframeHtml) : "";
  return `${markdownHtml}${iframeHtml}`;
}

export function exportDashboardHtml(dataset: Dataset, charts: ChartSpec[], cards: DashboardCard[], title: string): string {
  const chartById = new Map(charts.map((chart) => [chart.id, chart]));

  const items: ExportItem[] = cards
    .map((card): ExportItem | null => {
      const chart = chartById.get(card.chartId);
      if (!chart) return null;

      const containerId = `chart-${card.id}`;

      if (chart.type === "text") {
        const html = buildTextHtml(chart);
        return html.trim() ? { kind: "text", containerId, html, layout: card } : null;
      }

      const definition = visualizationRegistry.getDefinition(chart.type);
      const option = definition.buildOption(dataset, chart as never);
      if (!option) return null;

      return { kind: "chart", containerId, option, layout: card };
    })
    .filter((item): item is ExportItem => item !== null);

  const canvasHeight = items.reduce((max, item) => Math.max(max, item.layout.y + item.layout.height), MIN_CANVAS_HEIGHT) + CANVAS_PADDING;

  const bodyHtml = items
    .map((item) => {
      const inner = item.kind === "text" ? `<div class="dashboard-card__text">${item.html}</div>` : "";
      return `<div class="dashboard-card" style="left:${item.layout.x}px;top:${item.layout.y}px;width:${item.layout.width}px;height:${item.layout.height}px;">
  <div id="${item.containerId}" class="dashboard-card__chart">${inner}</div>
</div>`;
    })
    .join("\n");

  const initScript = items
    .filter((item): item is ChartItem => item.kind === "chart")
    .map((item) => `echarts.init(document.getElementById("${item.containerId}")).setOption(${JSON.stringify(item.option)});`)
    .join("\n");

  return buildStandaloneHtmlDocument({
    title: `${dataset.name} — Дашборд`,
    heading: title,
    styles: `
      body { margin: 0; font-family: sans-serif; background: #f3f4f6; }
      .dashboard-canvas { position: relative; width: 100%; height: ${canvasHeight}px; }
      .dashboard-card { position: absolute; display: flex; flex-direction: column; border: 1px solid #e5e7eb; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,0.06); overflow: hidden; }
      .dashboard-card__chart { flex: 1 1 auto; min-height: 0; overflow: auto; }
      .dashboard-card__text { padding: 12px 16px; line-height: 1.6; }
      .dashboard-card__text iframe { width: 100%; border: 0; }
    `,
    bodyHtml: `<div class="dashboard-canvas">\n${bodyHtml}\n</div>`,
    initScript,
  });
}
