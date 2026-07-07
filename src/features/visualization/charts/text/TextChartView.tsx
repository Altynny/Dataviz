import { useMemo } from "react";
import type { TextChartSpec } from "../../domain/types";
import { renderMarkdownToHtml, sanitizeIframeHtml } from "./renderMarkdown";
import "./TextChartView.css";

type Props = {
  chart: TextChartSpec;
};

export default function TextChartView({ chart }: Props) {
  const markdownHtml = useMemo(() => renderMarkdownToHtml(chart.markdown), [chart.markdown]);
  const iframeHtml = useMemo(() => sanitizeIframeHtml(chart.iframeHtml), [chart.iframeHtml]);

  const hasMarkdown = chart.markdown.trim().length > 0;
  const hasIframe = chart.iframeHtml.trim().length > 0;

  return (
    <div className="text-chart-view">
      {!hasMarkdown && !hasIframe && (
        <div className="text-chart-view__empty">Добавьте текст в формате Markdown или код iframe.</div>
      )}

      {hasMarkdown && <div className="text-chart-view__markdown" dangerouslySetInnerHTML={{ __html: markdownHtml }} />}
      {hasIframe && <div className="text-chart-view__iframe" dangerouslySetInnerHTML={{ __html: iframeHtml }} />}
    </div>
  );
}
