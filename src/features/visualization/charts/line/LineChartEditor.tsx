import type { ChartEditorProps, ChartType, LineChartSpec } from "../../domain/types";
import ChartEditorShell from "../../editor/components/ChartEditorShell";
import EditorSection from "../../editor/components/EditorSection";
import AxisMappingBlock from "../../editor/blocks/AxisMappingBlock";
import SeriesStyleBlock from "../../editor/blocks/SeriesStyleBlock";
import DisplayToggleBlock from "../../editor/blocks/DisplayToggleBlock";

type Props = ChartEditorProps<LineChartSpec>;

export default function LineChartEditor({ dataset, chart, onChange, availableTypes, onTypeChange }: Props) {
  return (
    <ChartEditorShell
      name={chart.name}
      onNameChange={(name) => onChange({ name })}
      activeType={chart.type}
      availableTypes={availableTypes}
      onTypeChange={(type) => onTypeChange(type as ChartType)}
    >
      <EditorSection title="Оси">
        <AxisMappingBlock
          dataset={dataset}
          xField={chart.xField}
          yField={chart.yField}
          onXChange={(xField) => onChange({ xField })}
          onYChange={(yField) => onChange({ yField })}
        />
      </EditorSection>

      <EditorSection title="Стиль">
        <SeriesStyleBlock
          smooth={chart.smooth}
          onSmoothChange={(smooth) => onChange({ smooth })}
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