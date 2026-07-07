import type { EChartsOption } from "echarts";
import { visualizationRegistry } from "../../visualization/domain/visualizationRegistry";
import { renderMarkdownToHtml, sanitizeIframeHtml } from "../../visualization/charts/text/renderMarkdown";
import { buildStandaloneHtmlDocument } from "../../../shared/services/htmlExport";
import type { Dataset } from "../../data/domain/types";
import type { ChartSpec } from "../../visualization/domain/types";
import type { EssayEntry } from "../domain/types";

type ChartItem = { kind: "chart"; id: string; option: EChartsOption };
type TextItem = { kind: "text"; id: string; html: string };
type ExportItem = ChartItem | TextItem;

function buildTextHtml(chart: Extract<ChartSpec, { type: "text" }>): string {
  const markdownHtml = chart.markdown.trim() ? renderMarkdownToHtml(chart.markdown) : "";
  const iframeHtml = chart.iframeHtml.trim() ? sanitizeIframeHtml(chart.iframeHtml) : "";
  return `${markdownHtml}${iframeHtml}`;
}

export function exportEssayHtml(dataset: Dataset, charts: ChartSpec[], entries: EssayEntry[], title: string): string {
  const chartById = new Map(charts.map((chart) => [chart.id, chart]));

  const items: ExportItem[] = entries
    .filter((entry) => entry.included)
    .map((entry) => chartById.get(entry.chartId))
    .filter((chart): chart is ChartSpec => !!chart)
    .map((chart): ExportItem | null => {
      const id = `chart-${chart.id}`;

      if (chart.type === "text") {
        const html = buildTextHtml(chart);
        return html.trim() ? { kind: "text", id, html } : null;
      }

      const definition = visualizationRegistry.getDefinition(chart.type);
      const option = definition.buildOption(dataset, chart as never);
      return option ? { kind: "chart", id, option } : null;
    })
    .filter((item): item is ExportItem => item !== null);

  const bodyHtml = items
    .map((item) => {
      const inner = item.kind === "text" ? `<div class="essay-item__text">${item.html}</div>` : "";
      return `<section class="essay-item">
  <div id="${item.id}" class="essay-item__chart">${inner}</div>
</section>`;
    })
    .join("\n");

  const initScript = items
    .filter((item): item is ChartItem => item.kind === "chart")
    .map((item) => `echarts.init(document.getElementById("${item.id}")).setOption(${JSON.stringify(item.option)});`)
    .join("\n");

  return buildStandaloneHtmlDocument({
    title: `${dataset.name} — Вычислительное эссе`,
    heading: title,
    styles: `
      body { margin: 0; padding: 32px 24px; font-family: sans-serif; max-width: 960px; margin-left: auto; margin-right: auto; }
      .essay-item { margin-bottom: 48px; }
      .essay-item__chart { width: 100%; height: 480px; }
      .essay-item__text { width: 100%; height: 100%; overflow: auto; line-height: 1.6; }
      .essay-item__text iframe { width: 100%; border: 0; }
    `,
    bodyHtml,
    initScript,
  });
}
