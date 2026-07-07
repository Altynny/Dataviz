import type { ColumnMeta, DataRow } from "../domain/types";

export const NA_FIELD = "__na";

export function isEmptyCellValue(value: unknown): boolean {
  return value === null || value === undefined || value === "";
}

export function rowHasEmptyValue(row: DataRow, columns: ColumnMeta[]): boolean {
  return columns.some((column) => isEmptyCellValue(row[column.field]));
}

export function withNaFlag(row: DataRow, columns: ColumnMeta[]): DataRow & { [NA_FIELD]: 0 | 1 } {
  return { ...row, [NA_FIELD]: rowHasEmptyValue(row, columns) ? 1 : 0 };
}

export function naHeaderFilter(headerValue: unknown, rowValue: unknown): boolean {
  if (headerValue === "" || headerValue === null || headerValue === undefined) return true;
  return String(rowValue) === String(headerValue);
}
