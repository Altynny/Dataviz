import { useMemo, useRef, useState } from "react";
import { useVisualization } from "../../visualization/hooks/useVisualization";
import { visualizationRegistry } from "../../visualization/domain/visualizationRegistry";
import { useEssay } from "../hooks/useEssay";
import "./EssaySidebar.css";

export default function EssaySidebar() {
  const { charts } = useVisualization();
  const { entries, toggleIncluded, reorder } = useEssay();
  const dragIndexRef = useRef<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const chartById = useMemo(() => new Map(charts.map((chart) => [chart.id, chart])), [charts]);

  return (
    <aside className="essay-sidebar">
      <h3 className="essay-sidebar__title">Визуализации</h3>

      <ul className="essay-sidebar__list">
        {entries.map((entry, index) => {
          const chart = chartById.get(entry.chartId);
          if (!chart) return null;

          const definition = visualizationRegistry.getDefinition(chart.type);

          return (
            <li
              key={entry.chartId}
              className={`essay-sidebar__item ${dragOverIndex === index ? "essay-sidebar__item--over" : ""}`}
              draggable
              onDragStart={() => {
                dragIndexRef.current = index;
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverIndex(index);
              }}
              onDragLeave={() => setDragOverIndex((prev) => (prev === index ? null : prev))}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverIndex(null);
                if (dragIndexRef.current === null || dragIndexRef.current === index) return;
                reorder(dragIndexRef.current, index);
                dragIndexRef.current = null;
              }}
              onDragEnd={() => {
                dragIndexRef.current = null;
                setDragOverIndex(null);
              }}
            >
              <span className="essay-sidebar__handle" title="Перетащите для изменения порядка">⠿</span>
              <span className="essay-sidebar__icon">{definition.icon}</span>
              <span className="essay-sidebar__name" title={chart.name}>{chart.name}</span>

              <label className="essay-sidebar__toggle" title="Показывать в эссе">
                <input type="checkbox" checked={entry.included} onChange={() => toggleIncluded(entry.chartId)} />
              </label>
            </li>
          );
        })}

        {entries.length === 0 && <li className="essay-sidebar__empty">Нет созданных визуализаций.</li>}
      </ul>
    </aside>
  );
}
