import Papa from "papaparse";
import type { ColumnMeta, DataRow, Dataset } from "../domain/types";

export function datasetRowsToCsv(columns: ColumnMeta[], rows: DataRow[]): string {
  const records = rows.map((row) => {
    const record: Record<string, unknown> = {};
    for (const column of columns) record[column.title] = row[column.field] ?? "";
    return record;
  });

  return Papa.unparse(records);
}

export function exportDatasetCsv(dataset: Dataset): string {
  return datasetRowsToCsv(dataset.columns, dataset.rows);
}
