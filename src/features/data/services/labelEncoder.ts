import type { DataRow, Dataset } from "../domain/types";
import { datasetRowsToCsv } from "./datasetCsv";
import { isEmptyCellValue } from "./naIndicator";

const ENCODABLE_TYPES = new Set(["string", "boolean"]);

export function labelEncodeRows(dataset: Dataset): DataRow[] {
  const encoders = new Map<string, Map<string, number>>();

  for (const column of dataset.columns) {
    if (!ENCODABLE_TYPES.has(column.type)) continue;

    const uniqueValues = Array.from(
      new Set(
        dataset.rows
          .map((row) => row[column.field])
          .filter((value) => !isEmptyCellValue(value))
          .map((value) => String(value))
      )
    ).sort();

    encoders.set(column.field, new Map(uniqueValues.map((value, index) => [value, index])));
  }

  return dataset.rows.map((row) => {
    const nextRow: DataRow = { ...row };

    for (const [field, encoder] of encoders) {
      const value = row[field];
      if (isEmptyCellValue(value)) continue;
      nextRow[field] = encoder.get(String(value)) ?? null;
    }

    return nextRow;
  });
}

export function exportLabelEncodedCsv(dataset: Dataset): string {
  return datasetRowsToCsv(dataset.columns, labelEncodeRows(dataset));
}
