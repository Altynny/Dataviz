import type { ChartEditorProps, ChartType, WordCloudChartSpec } from "../../domain/types";
import ChartEditorShell from "../../editor/components/ChartEditorShell";
import EditorSection from "../../editor/components/EditorSection";
import ColumnSelect from "../../editor/components/ColumnSelect";

type Props = ChartEditorProps<WordCloudChartSpec>;

export default function WordCloudEditor({ dataset, chart, onChange, availableTypes, onTypeChange }: Props) {
  return (
    <ChartEditorShell
      name={chart.name}
      onNameChange={(name) => onChange({ name })}
      activeType={chart.type}
      availableTypes={availableTypes}
      onTypeChange={(type) => onTypeChange(type as ChartType)}
    >
      <EditorSection title="Поле">
        <ColumnSelect
          label="Столбец со словами"
          dataset={dataset}
          value={chart.field}
          onChange={(field) => onChange({ field })}
          filter={(column) => column.type === "string"}
          emptyLabel="Выберите текстовый столбец"
        />
      </EditorSection>
    </ChartEditorShell>
  );
}
