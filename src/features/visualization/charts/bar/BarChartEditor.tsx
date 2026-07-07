import type { ChartEditorProps, BarChartSpec, ChartType } from "../../domain/types";
import ChartEditorShell from "../../editor/components/ChartEditorShell";
import EditorSection from "../../editor/components/EditorSection";
import CategoryValueMappingBlock from "../../editor/blocks/CategoryValueMappingBlock";
import DisplayToggleBlock from "../../editor/blocks/DisplayToggleBlock";

type Props = ChartEditorProps<BarChartSpec>;

export default function BarChartEditor({ dataset, chart, onChange, availableTypes, onTypeChange }: Props) {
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
        <DisplayToggleBlock
          showAxisTitles={chart.showAxisTitles}
          onShowAxisTitlesChange={(showAxisTitles) => onChange({ showAxisTitles })}
          showLegend={chart.showLegend}
          onShowLegendChange={(showLegend) => onChange({ showLegend })}
        />
      </EditorSection>
    </ChartEditorShell>
  );
}