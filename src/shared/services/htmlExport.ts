import echartsSource from "echarts/dist/echarts.min.js?raw";
import echartsWordCloudSource from "echarts-wordcloud/dist/echarts-wordcloud.min.js?raw";
import { escapeHtml } from "../utils/escapeHtml";
import { downloadTextFile } from "../utils/downloadFile";

type DocumentParts = {
  title: string;
  heading?: string;
  styles: string;
  bodyHtml: string;
  initScript: string;
};

export function buildStandaloneHtmlDocument({ title, heading, styles, bodyHtml, initScript }: DocumentParts): string {
  const headingHtml = heading?.trim()
    ? `<h1 style="text-align:center;margin:0 0 24px;font-family:sans-serif;">${escapeHtml(heading)}</h1>`
    : "";

  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(title)}</title>
<style>${styles}</style>
</head>
<body>
${headingHtml}
${bodyHtml}
<script>${echartsSource}</script>
<script>${echartsWordCloudSource}</script>
<script>
document.addEventListener("DOMContentLoaded", function () {
${initScript}
});
</script>
</body>
</html>`;
}

export function downloadHtmlFile(filename: string, html: string): void {
  downloadTextFile(filename, html, "text/html");
}
