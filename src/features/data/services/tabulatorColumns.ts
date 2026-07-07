import type { CellComponent, ColumnDefinition } from "tabulator-tables";
import type { Dataset } from "../domain/types";
import { TYPE_CONFIG } from "../domain/dataTypes";
import { comparisonHeaderFilter } from "./comparisonFilter";
import { isEmptyCellValue, naHeaderFilter, NA_FIELD } from "./naIndicator";

function buildHeaderTitle(title: string, type: string): string {
  return `${title} · ${type}`;
}

function buildHeaderTooltip(field: string, type: string, uniqueCount: number, nullCount: number, sampleValues: string[]): string {
  return [
    `Field: ${field}`,
    `Type: ${type}`,
    `Unique values: ${uniqueCount}`,
    `Null values: ${nullCount}`,
    sampleValues.length > 0 ? `Samples: ${sampleValues.join(", ")}` : "Samples: -",
  ].join("\n");
}

function emptyAwareFormatter(cell: CellComponent): string {
  const value = cell.getValue();
  const isEmpty = isEmptyCellValue(value);
  cell.getElement().classList.toggle("cell-empty", isEmpty);
  return isEmpty ? "" : String(value);
}

export function buildTabulatorColumns(dataset: Dataset): ColumnDefinition[] {
  const dataColumns: ColumnDefinition[] = dataset.columns.map((column) => {
    const config = TYPE_CONFIG[column.type];

    return {
      title: buildHeaderTitle(column.title, column.type),
      field: column.field,
      titleDownload: column.title,
      titlePrint: column.title,
      headerTooltip: buildHeaderTooltip(column.field, column.type, column.uniqueCount, column.nullCount, column.sampleValues),
      headerWordWrap: true,
      headerFilter: "input",
      headerFilterFunc: column.type === "number" ? comparisonHeaderFilter : undefined,
      headerFilterLiveFilter: true,
      sorter: config.sorter,
      editor: config.editor,
      formatter: emptyAwareFormatter,
    };
  });

  const naColumn: ColumnDefinition = {
    title: "NA",
    field: NA_FIELD,
    width: 70,
    hozAlign: "center",
    headerHozAlign: "center",
    headerTooltip: "1 - в строке есть пустые значения, 0 - нет",
    headerFilter: "list",
    headerFilterParams: { values: { "": "Все", "1": "Есть NA", "0": "Нет NA" } },
    headerFilterFunc: naHeaderFilter,
    sorter: "number",
    editor: undefined,
    formatter: (cell) => String(cell.getValue()),
  };

  return [naColumn, ...dataColumns];
}
