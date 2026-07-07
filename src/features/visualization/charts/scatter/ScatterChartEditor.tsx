import type { ChartEditorProps, ChartType, ScatterChartSpec } from "../../domain/types";
import ChartEditorShell from "../../editor/components/ChartEditorShell";
import EditorSection from "../../editor/components/EditorSection";
import ColumnSelect from "../../editor/components/ColumnSelect";
import DisplayToggleBlock from "../../editor/blocks/DisplayToggleBlock";

type Props = ChartEditorProps<ScatterChartSpec>;

export default function ScatterChartEditor({ dataset, chart, onChange, availableTypes, onTypeChange }: Props) {
  return (
    <ChartEditorShell
      name={chart.name}
      onNameChange={(name) => onChange({ name })}
      activeType={chart.type}
      availableTypes={availableTypes}
      onTypeChange={(type) => onTypeChange(type as ChartType)}
    >
      <EditorSection title="Оси">
        <ColumnSelect
          label="Ось X"
          dataset={dataset}
          value={chart.xField}
          onChange={(xField) => onChange({ xField })}
          filter={(column) => column.type === "number"}
          emptyLabel="Выберите числовой столбец"
        />

        <ColumnSelect
          label="Ось Y"
          dataset={dataset}
          value={chart.yField}
          onChange={(yField) => onChange({ yField })}
          filter={(column) => column.type === "number"}
          emptyLabel="Выберите числовой столбец"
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
