import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useVisualization } from "../../visualization/hooks/useVisualization";
import { createDashboardCard } from "../services/dashboardCardFactory";
import { pruneDashboardCards } from "../domain/pruneDashboardCards";
import { loadDashboard, saveDashboard } from "../../../shared/storage/dashboardRepository";
import type { ChartId } from "../../visualization/domain/types";
import type { CardLayout, DashboardCard, DashboardCardId } from "../domain/types";

type DashboardContextValue = {
  title: string;
  setTitle: (title: string) => void;
  cards: DashboardCard[];
  isReady: boolean;
  addCard: (chartId: ChartId) => void;
  removeCard: (id: DashboardCardId) => void;
  updateCardLayout: (id: DashboardCardId, layout: Partial<CardLayout>) => void;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

type Props = {
  children: ReactNode;
};

export function DashboardProvider({ children }: Props) {
  const { charts } = useVisualization();
  const chartIdsKey = useMemo(() => charts.map((chart) => chart.id).join(","), [charts]);

  const [title, setTitle] = useState("");
  const [cards, setCards] = useState<DashboardCard[]>([]);
  const [isReady, setIsReady] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const stored = await loadDashboard();
      if (cancelled) return;

      setTitle(stored?.title ?? "");
      setCards(stored?.cards ?? []);
      hydratedRef.current = true;
      setIsReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    void saveDashboard({ title, cards });
  }, [title, cards]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    const validIds = chartIdsKey ? chartIdsKey.split(",") : [];
    setCards((prev) => pruneDashboardCards(prev, validIds));
  }, [chartIdsKey]);

  const addCard = useCallback((chartId: ChartId) => {
    setCards((prev) => {
      if (prev.some((card) => card.chartId === chartId)) return prev;
      return [...prev, createDashboardCard(chartId, prev)];
    });
  }, []);

  const removeCard = useCallback((id: DashboardCardId) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
  }, []);

  const updateCardLayout = useCallback((id: DashboardCardId, layout: Partial<CardLayout>) => {
    setCards((prev) => prev.map((card) => (card.id === id ? { ...card, ...layout } : card)));
  }, []);

  const value = useMemo(
    () => ({ title, setTitle, cards, isReady, addCard, removeCard, updateCardLayout }),
    [title, cards, isReady, addCard, removeCard, updateCardLayout]
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export { DashboardContext };
