import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createChartSpec } from "../services/chartFactory";
import { changeChartType as changeChartTypeOperation } from "../domain/changeChartType";
import { loadCharts, saveCharts } from "../../../shared/storage/chartsRepository";
import type { ChartId, ChartPatch, ChartSpec, ChartType } from "../domain/types";

type VisualizationContextValue = {
  charts: ChartSpec[];
  activeChartId: ChartId | null;
  activeChart: ChartSpec | null;
  isReady: boolean;
  setActiveChartId: (id: ChartId) => void;
  createChart: () => ChartId;
  resetCharts: () => void;
  updateChart: <T extends ChartType>(id: ChartId, patch: ChartPatch<T>) => void;
  changeChartType: (id: ChartId, type: ChartType) => void;
  deleteChart: (id: ChartId) => void;
};

const VisualizationContext = createContext<VisualizationContextValue | null>(null);

type Props = {
  children: ReactNode;
};

function createInitialCharts(): { charts: ChartSpec[]; activeChartId: ChartId } {
  const spec = createChartSpec("empty");
  return { charts: [spec], activeChartId: spec.id };
}

export function VisualizationProvider({ children }: Props) {
  const [charts, setCharts] = useState<ChartSpec[]>([]);
  const [activeChartId, setActiveChartId] = useState<ChartId | null>(null);
  const [isReady, setIsReady] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const snapshot = await loadCharts();
      if (cancelled) return;

      if (snapshot && snapshot.charts.length > 0) {
        setCharts(snapshot.charts);
        setActiveChartId(snapshot.activeChartId ?? snapshot.charts[0].id);
      } else {
        const initial = createInitialCharts();
        setCharts(initial.charts);
        setActiveChartId(initial.activeChartId);
      }

      hydratedRef.current = true;
      setIsReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    void saveCharts({ charts, activeChartId });
  }, [charts, activeChartId]);

  const createChart = useCallback(() => {
    const spec = createChartSpec("empty");
    setCharts((prev) => [...prev, spec]);
    setActiveChartId(spec.id);
    return spec.id;
  }, []);

  const resetCharts = useCallback(() => {
    const initial = createInitialCharts();
    setCharts(initial.charts);
    setActiveChartId(initial.activeChartId);
  }, []);

  const updateChart = useCallback(<T extends ChartType>(id: ChartId, patch: ChartPatch<T>) => {
    setCharts((prev) => prev.map((chart) => (chart.id === id ? ({ ...chart, ...patch } as ChartSpec) : chart)));
  }, []);

  const changeChartType = useCallback((id: ChartId, type: ChartType) => {
    setCharts((prev) => prev.map((chart) => (chart.id === id ? changeChartTypeOperation(chart, type) : chart)));
  }, []);

  const deleteChart = useCallback(
    (id: ChartId) => {
      setCharts((prev) => {
        const next = prev.filter((chart) => chart.id !== id);

        if (next.length === 0) {
          const fallback = createChartSpec("empty");
          setActiveChartId(fallback.id);
          return [fallback];
        }

        if (activeChartId === id) {
          setActiveChartId(next[0].id);
        }

        return next;
      });
    },
    [activeChartId]
  );

  const activeChart = useMemo(() => charts.find((chart) => chart.id === activeChartId) ?? null, [charts, activeChartId]);

  const value = useMemo(
    () => ({
      charts,
      activeChartId,
      activeChart,
      isReady,
      setActiveChartId,
      createChart,
      resetCharts,
      updateChart,
      changeChartType,
      deleteChart,
    }),
    [charts, activeChartId, activeChart, isReady, createChart, resetCharts, updateChart, changeChartType, deleteChart]
  );

  return <VisualizationContext.Provider value={value}>{children}</VisualizationContext.Provider>;
}

export { VisualizationContext };
