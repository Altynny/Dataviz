import type { ChartEditorProps, ChartType, HeatmapChartSpec } from "../../domain/types";
import ChartEditorShell from "../../editor/components/ChartEditorShell";
import EditorSection from "../../editor/components/EditorSection";
import ColumnSelect from "../../editor/components/ColumnSelect";
import DisplayToggleBlock from "../../editor/blocks/DisplayToggleBlock";

type Props = ChartEditorProps<HeatmapChartSpec>;

export default function HeatmapEditor({ dataset, chart, onChange, availableTypes, onTypeChange }: Props) {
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
          emptyLabel="Выберите столбец"
        />

        <ColumnSelect
          label="Ось Y"
          dataset={dataset}
          value={chart.yField}
          onChange={(yField) => onChange({ yField })}
          emptyLabel="Выберите столбец"
        />
      </EditorSection>

      <EditorSection title="Значение">
        <ColumnSelect
          label="Величина ячейки"
          dataset={dataset}
          value={chart.valueField}
          onChange={(valueField) => onChange({ valueField })}
          filter={(column) => column.type === "number"}
          emptyLabel="Количество строк"
        />
      </EditorSection>

      <EditorSection title="Отображение">
        <DisplayToggleBlock
          showAxisTitles={chart.showAxisTitles}
          onShowAxisTitlesChange={(showAxisTitles) => onChange({ showAxisTitles })}
        />
      </EditorSection>
    </ChartEditorShell>
  );
}
