import type { ComponentType } from "react";
import type { EChartsOption } from "echarts";
import type { Dataset } from "../../data/domain/types";

export type ChartId = string;
export type ChartType = "empty" | "line" | "bar" | "scatter" | "pie" | "wordcloud" | "heatmap" | "text";

export type ChartBase = {
  id: ChartId;
  type: ChartType;
  name: string;
  showAxisTitles: boolean;
  showLegend: boolean;
};

export type EmptyChartSpec = ChartBase & {
  type: "empty";
};

export type LineChartSpec = ChartBase & {
  type: "line";
  xField: string | null;
  yField: string | null;
  smooth: boolean;
};

export type BarChartSpec = ChartBase & {
  type: "bar";
  categoryField: string | null;
  valueField: string | null;
};

export type ScatterChartSpec = ChartBase & {
  type: "scatter";
  xField: string | null;
  yField: string | null;
};

export type PieChartSpec = ChartBase & {
  type: "pie";
  categoryField: string | null;
  valueField: string | null;
};

export type WordCloudChartSpec = ChartBase & {
  type: "wordcloud";
  field: string | null;
};

export type HeatmapChartSpec = ChartBase & {
  type: "heatmap";
  xField: string | null;
  yField: string | null;
  valueField: string | null;
};

export type TextChartSpec = ChartBase & {
  type: "text";
  markdown: string;
  iframeHtml: string;
};

export type ChartSpecByType = {
  empty: EmptyChartSpec;
  line: LineChartSpec;
  bar: BarChartSpec;
  scatter: ScatterChartSpec;
  pie: PieChartSpec;
  wordcloud: WordCloudChartSpec;
  heatmap: HeatmapChartSpec;
  text: TextChartSpec;
};

export type ChartSpec = ChartSpecByType[ChartType];
export type ChartPatch<T extends ChartType> = Partial<Omit<ChartSpecByType[T], "id" | "type">>;

export type VisualizationTypeOption = {
  type: ChartType;
  label: string;
  icon: string;
};

export type ChartEditorProps<TSpec extends ChartSpec> = {
  dataset: Dataset;
  chart: TSpec;
  onChange: (patch: Partial<Omit<TSpec, "id" | "type">>) => void;
  availableTypes: VisualizationTypeOption[];
  onTypeChange: (type: ChartType) => void;
};

export type ChartDefinition<TSpec extends ChartSpec> = {
  type: TSpec["type"];
  label: string;
  icon: string;
  createDefaultSpec: () => TSpec;
  buildOption: (dataset: Dataset, spec: TSpec) => EChartsOption | null;
  Editor: ComponentType<ChartEditorProps<TSpec>>;
};
