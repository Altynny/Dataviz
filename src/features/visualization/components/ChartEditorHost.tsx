import type { Dataset } from "../../data/domain/types";
import { visualizationRegistry } from "../domain/visualizationRegistry";
import type { ChartSpec, ChartType } from "../domain/types";

type Props = {
  dataset: Dataset;
  chart: ChartSpec;
  onChange: (patch: Partial<Omit<ChartSpec, "id" | "type">>) => void;
  onChangeType: (type: ChartType) => void;
};

export default function ChartEditorHost({ dataset, chart, onChange, onChangeType }: Props) {
  const definition = visualizationRegistry.getDefinition(chart.type);
  const Editor = definition.Editor;

  const availableTypes = visualizationRegistry
    .getAllDefinitions()
    .map((item) => ({ type: item.type, label: item.label, icon: item.icon }));

  return (
    <Editor
      dataset={dataset}
      chart={chart}
      onChange={onChange}
      availableTypes={availableTypes}
      onTypeChange={onChangeType}
    />
  );
}
