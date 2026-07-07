import { FieldCheckbox } from "../components/FieldCheckbox";

type Props = {
  showAxisTitles?: boolean;
  onShowAxisTitlesChange?: (value: boolean) => void;
  showLegend?: boolean;
  onShowLegendChange?: (value: boolean) => void;
};

export default function DisplayToggleBlock({
  showAxisTitles,
  onShowAxisTitlesChange,
  showLegend,
  onShowLegendChange,
}: Props) {
  return (
    <>
      {onShowAxisTitlesChange && (
        <FieldCheckbox label="Показывать подписи осей" checked={showAxisTitles ?? true} onChange={onShowAxisTitlesChange} />
      )}
      {onShowLegendChange && (
        <FieldCheckbox label="Показывать легенду" checked={showLegend ?? true} onChange={onShowLegendChange} />
      )}
    </>
  );
}
