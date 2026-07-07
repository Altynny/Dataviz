import { useEffect, useRef } from "react";
import { TabulatorFull as Tabulator } from "tabulator-tables";
import type { CellComponent } from "tabulator-tables";
import "tabulator-tables/dist/css/tabulator.min.css";

import { useDataset } from "../../hooks/useDataset";
import { buildTabulatorColumns } from "../../services/tabulatorColumns";
import { withNaFlag } from "../../services/naIndicator";
import { exportDatasetCsv } from "../../services/datasetCsv";
import { exportLabelEncodedCsv } from "../../services/labelEncoder";
import { downloadTextFile } from "../../../../shared/utils/downloadFile";
import type { CellValue, DataRow } from "../../domain/types";
import "../../../../shared/styles/button.css";
import "./DataTable.css";

const PAGE_SIZE = 25;

export default function DataTable() {
  const { dataset, datasetVersion, updateCell } = useDataset();
  const tableElementRef = useRef<HTMLDivElement | null>(null);
  const tabulatorRef = useRef<InstanceType<typeof Tabulator> | null>(null);

  useEffect(() => {
    if (!tableElementRef.current) return;

    tabulatorRef.current?.destroy();
    tabulatorRef.current = null;

    if (!dataset) return;

    const rows = dataset.rows.map((row) => withNaFlag(row, dataset.columns));

    const table = new Tabulator(tableElementRef.current, {
      data: rows,
      columns: buildTabulatorColumns(dataset),
      layout: "fitColumns",
      placeholder: "Нет данных для отображения",
      pagination: true,
      paginationSize: PAGE_SIZE,
      paginationSizeSelector: [10, 25, 50, 100, true],
      paginationCounter: "rows",
      persistence: { headerFilter: true, page: true },
      persistenceID: `dataset-${dataset.id}`,
      persistenceMode: "local",
    });

    table.on("cellEdited", (cell: CellComponent) => {
      const row = cell.getRow().getData() as DataRow;
      const rowId = row.__rowId;
      const field = cell.getField();
      const value = cell.getValue() as CellValue;

      void updateCell(rowId, field, value);
    });

    tabulatorRef.current = table;

    return () => {
      table.destroy();
      tabulatorRef.current = null;
    };
  }, [datasetVersion]);

  const handleDownloadDataset = () => {
    if (!dataset) return;
    downloadTextFile(`${dataset.name}-edited.csv`, exportDatasetCsv(dataset), "text/csv;charset=utf-8");
  };

  const handleDownloadEncoded = () => {
    if (!dataset) return;
    downloadTextFile(`${dataset.name}-label-encoded.csv`, exportLabelEncodedCsv(dataset), "text/csv;charset=utf-8");
  };

  return (
    <section className="data-table-section">
      <div className="data-table-header">
        {dataset && (
          <div className="data-table-meta">
            <span>Файл: {dataset.name}</span>
            <span>Строк: {dataset.rows.length}</span>
            <span>Колонок: {dataset.columns.length}</span>
          </div>
        )}

        {dataset && (
          <div className="data-table-actions">
            <button type="button" className="app-button" onClick={handleDownloadEncoded}>
              Энкодер
            </button>
            <button type="button" className="app-button" onClick={handleDownloadDataset}>
              Скачать датасет
            </button>
          </div>
        )}
      </div>

      {!dataset && <div className="data-table-empty">Сначала загрузите CSV или JSON файл.</div>}
      <div ref={tableElementRef} className="data-table-root" />
    </section>
  );
}
