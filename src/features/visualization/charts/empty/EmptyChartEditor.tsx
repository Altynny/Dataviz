import type { ChartEditorProps, ChartType, EmptyChartSpec } from "../../domain/types";
import ChartEditorShell from "../../editor/components/ChartEditorShell";
import EditorSection from "../../editor/components/EditorSection";

type Props = ChartEditorProps<EmptyChartSpec>;

export default function EmptyChartEditor({ chart, onChange, availableTypes, onTypeChange }: Props) {
  return (
    <ChartEditorShell
      name={chart.name}
      onNameChange={(name) => onChange({ name })}
      activeType={chart.type}
      availableTypes={availableTypes}
      onTypeChange={(type) => onTypeChange(type as ChartType)}
    >
      <EditorSection title="Тип визуализации">
        <p className="visualization-editor__hint">Выберите тип визуализации выше, чтобы настроить график.</p>
      </EditorSection>
    </ChartEditorShell>
  );
}
