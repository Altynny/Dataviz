type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
};

export function FieldTextarea({ label, value, onChange, placeholder, rows = 6 }: Props) {
  return (
    <label className="visualization-editor__field">
      <span className="visualization-editor__field-label">{label}</span>
      <textarea
        className="visualization-editor__input visualization-editor__textarea"
        value={value}
        placeholder={placeholder}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
