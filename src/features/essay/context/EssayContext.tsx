import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useVisualization } from "../../visualization/hooks/useVisualization";
import { syncEssayEntries } from "../domain/syncEssayEntries";
import { loadEssay, saveEssay } from "../../../shared/storage/essayRepository";
import type { ChartId } from "../../visualization/domain/types";
import type { EssayEntry } from "../domain/types";

type EssayContextValue = {
  title: string;
  setTitle: (title: string) => void;
  entries: EssayEntry[];
  isReady: boolean;
  toggleIncluded: (chartId: ChartId) => void;
  reorder: (fromIndex: number, toIndex: number) => void;
};

const EssayContext = createContext<EssayContextValue | null>(null);

type Props = {
  children: ReactNode;
};

export function EssayProvider({ children }: Props) {
  const { charts } = useVisualization();
  const chartIdsKey = useMemo(() => charts.map((chart) => chart.id).join(","), [charts]);

  const [title, setTitle] = useState("");
  const [entries, setEntries] = useState<EssayEntry[]>([]);
  const [isReady, setIsReady] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const stored = await loadEssay();
      if (cancelled) return;

      setTitle(stored?.title ?? "");
      setEntries(stored?.entries ?? []);
      hydratedRef.current = true;
      setIsReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    void saveEssay({ title, entries });
  }, [title, entries]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    const ids = chartIdsKey ? chartIdsKey.split(",") : [];
    setEntries((prev) => syncEssayEntries(prev, ids));
  }, [chartIdsKey]);

  const toggleIncluded = useCallback((chartId: ChartId) => {
    setEntries((prev) => prev.map((entry) => (entry.chartId === chartId ? { ...entry, included: !entry.included } : entry)));
  }, []);

  const reorder = useCallback((fromIndex: number, toIndex: number) => {
    setEntries((prev) => {
      if (fromIndex === toIndex || fromIndex < 0 || fromIndex >= prev.length || toIndex < 0 || toIndex >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ title, setTitle, entries, isReady, toggleIncluded, reorder }),
    [title, entries, isReady, toggleIncluded, reorder]
  );

  return <EssayContext.Provider value={value}>{children}</EssayContext.Provider>;
}

export { EssayContext };
