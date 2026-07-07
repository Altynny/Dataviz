import type { ReactNode } from "react";
import { FieldInput } from "./FieldInput";
import "./ChartEditor.css";

type TypeOption = {
  type: string;
  label: string;
  icon: string;
};

type Props = {
  title?: string;
  name: string;
  onNameChange: (name: string) => void;
  activeType?: string;
  availableTypes?: TypeOption[];
  onTypeChange?: (type: string) => void;
  children: ReactNode;
};

export default function ChartEditorShell({
  title = "Настройки графика",
  name,
  onNameChange,
  activeType,
  availableTypes,
  onTypeChange,
  children,
}: Props) {
  return (
    <aside className="visualization-editor">
      <div className="visualization-editor__header">
        <h3 className="visualization-editor__title">{title}</h3>

        <FieldInput
          label="Название графика"
          value={name}
          onChange={onNameChange}
          placeholder="Введите название"
        />

        {availableTypes && onTypeChange && (
          <label className="visualization-editor__field">
            <span className="visualization-editor__field-label">Тип визуализации</span>
            <select
              className="visualization-editor__input"
              value={activeType}
              onChange={(e) => onTypeChange(e.target.value)}
            >
              {availableTypes.map((option) => (
                <option key={option.type} value={option.type}>
                  {option.icon} {option.label}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="visualization-editor__body">{children}</div>
    </aside>
  );
}