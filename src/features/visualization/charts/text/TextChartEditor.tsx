import type { ChartEditorProps, ChartType, TextChartSpec } from "../../domain/types";
import ChartEditorShell from "../../editor/components/ChartEditorShell";
import EditorSection from "../../editor/components/EditorSection";
import { FieldTextarea } from "../../editor/components/FieldTextarea";

type Props = ChartEditorProps<TextChartSpec>;

export default function TextChartEditor({ chart, onChange, availableTypes, onTypeChange }: Props) {
  return (
    <ChartEditorShell
      name={chart.name}
      onNameChange={(name) => onChange({ name })}
      activeType={chart.type}
      availableTypes={availableTypes}
      onTypeChange={(type) => onTypeChange(type as ChartType)}
    >
      <EditorSection title="Markdown">
        <FieldTextarea
          label="Текст (Markdown)"
          value={chart.markdown}
          onChange={(markdown) => onChange({ markdown })}
          placeholder={"## Заголовок\nОбычный текст с **выделением**"}
          rows={8}
        />
      </EditorSection>

      <EditorSection title="Iframe">
        <FieldTextarea
          label="Код iframe"
          value={chart.iframeHtml}
          onChange={(iframeHtml) => onChange({ iframeHtml })}
          placeholder='<iframe src="https://..." width="100%" height="400"></iframe>'
          rows={4}
        />
      </EditorSection>
    </ChartEditorShell>
  );
}
