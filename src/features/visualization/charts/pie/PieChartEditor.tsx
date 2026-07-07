import type { ChartEditorProps, ChartType, PieChartSpec } from "../../domain/types";
import ChartEditorShell from "../../editor/components/ChartEditorShell";
import EditorSection from "../../editor/components/EditorSection";
import CategoryValueMappingBlock from "../../editor/blocks/CategoryValueMappingBlock";
import DisplayToggleBlock from "../../editor/blocks/DisplayToggleBlock";

type Props = ChartEditorProps<PieChartSpec>;

export default function PieChartEditor({ dataset, chart, onChange, availableTypes, onTypeChange }: Props) {
  return (
    <ChartEditorShell
      name={chart.name}
      onNameChange={(name) => onChange({ name })}
      activeType={chart.type}
      availableTypes={availableTypes}
      onTypeChange={(type) => onTypeChange(type as ChartType)}
    >
      <EditorSection title="Поля">
        <CategoryValueMappingBlock
          dataset={dataset}
          categoryField={chart.categoryField}
          valueField={chart.valueField}
          onCategoryChange={(categoryField) => onChange({ categoryField })}
          onValueChange={(valueField) => onChange({ valueField })}
        />
      </EditorSection>

      <EditorSection title="Отображение">
        <DisplayToggleBlock showLegend={chart.showLegend} onShowLegendChange={(showLegend) => onChange({ showLegend })} />
      </EditorSection>
    </ChartEditorShell>
  );
}
