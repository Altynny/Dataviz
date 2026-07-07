import { useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { Dataset } from "../../data/domain/types";
import { visualizationRegistry } from "../../visualization/domain/visualizationRegistry";
import type { ChartSpec } from "../../visualization/domain/types";
import { resolveMove, resolveResize } from "../domain/cardCollision";
import type { CardLayout, DashboardCard } from "../domain/types";
import ChartRenderer from "../../visualization/components/ChartRenderer";
import "./DashboardCardView.css";

const MIN_WIDTH = 360;
const MIN_HEIGHT = 280;

type Props = {
  card: DashboardCard;
  chart: ChartSpec;
  dataset: Dataset;
  obstacles: CardLayout[];
  onLayoutChange: (layout: CardLayout) => void;
  onRemove: () => void;
};

export default function DashboardCardView({ card, chart, dataset, obstacles, onLayoutChange, onRemove }: Props) {
  const [override, setOverride] = useState<CardLayout | null>(null);
  const overrideRef = useRef<CardLayout | null>(null);
  const dragOrigin = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null);
  const resizeOrigin = useRef<{ pointerX: number; pointerY: number; width: number; height: number } | null>(null);

  const layout: CardLayout = override ?? { x: card.x, y: card.y, width: card.width, height: card.height };

  const commitLive = (next: CardLayout) => {
    overrideRef.current = next;
    setOverride(next);
  };

  const commitFinal = () => {
    const committed = overrideRef.current;
    overrideRef.current = null;
    setOverride(null);
    if (committed) onLayoutChange(committed);
  };

  const handleDragPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOrigin.current = { pointerX: e.clientX, pointerY: e.clientY, x: layout.x, y: layout.y };
  };

  const handleDragPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return;
    const dx = e.clientX - dragOrigin.current.pointerX;
    const dy = e.clientY - dragOrigin.current.pointerY;
    const candidate: CardLayout = {
      ...layout,
      x: Math.max(0, dragOrigin.current.x + dx),
      y: Math.max(0, dragOrigin.current.y + dy),
    };
    commitLive(resolveMove(layout, candidate, obstacles));
  };

  const handleDragPointerUp = () => {
    if (!dragOrigin.current) return;
    dragOrigin.current = null;
    commitFinal();
  };

  const handleResizePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    resizeOrigin.current = { pointerX: e.clientX, pointerY: e.clientY, width: layout.width, height: layout.height };
  };

  const handleResizePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!resizeOrigin.current) return;
    e.stopPropagation();
    const dx = e.clientX - resizeOrigin.current.pointerX;
    const dy = e.clientY - resizeOrigin.current.pointerY;
    const candidate: CardLayout = {
      ...layout,
      width: Math.max(MIN_WIDTH, resizeOrigin.current.width + dx),
      height: Math.max(MIN_HEIGHT, resizeOrigin.current.height + dy),
    };
    commitLive(resolveResize(layout, candidate, obstacles));
  };

  const handleResizePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!resizeOrigin.current) return;
    e.stopPropagation();
    resizeOrigin.current = null;
    commitFinal();
  };

  const definition = visualizationRegistry.getDefinition(chart.type);

  return (
    <div
      className="dashboard-card"
      style={{ left: layout.x, top: layout.y, width: layout.width, height: layout.height }}
    >
      <div
        className="dashboard-card__header"
        title={chart.name}
        onPointerDown={handleDragPointerDown}
        onPointerMove={handleDragPointerMove}
        onPointerUp={handleDragPointerUp}
      >
        <span className="dashboard-card__icon">{definition.icon}</span>
        <span className="dashboard-card__grip">⠿⠿</span>
        <button
          type="button"
          className="dashboard-card__remove"
          title="Убрать с дашборда"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onRemove}
        >
          ×
        </button>
      </div>

      <div className="dashboard-card__body">
        <ChartRenderer dataset={dataset} chart={chart} emptyMessage="Недостаточно настроек для построения графика." />
      </div>

      <div
        className="dashboard-card__resize-handle"
        onPointerDown={handleResizePointerDown}
        onPointerMove={handleResizePointerMove}
        onPointerUp={handleResizePointerUp}
      />
    </div>
  );
}
