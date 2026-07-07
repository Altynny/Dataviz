import { useEffect, useRef, useState } from "react";
import { DatasetProvider } from "../features/data/context/DatasetContext";
import { VisualizationProvider } from "../features/visualization/context/VisualizationContext";
import { useVisualization } from "../features/visualization/hooks/useVisualization";
import VisualizationWorkspace from "../features/visualization/components/VisualizationWorkspace";
import { DashboardProvider } from "../features/dashboard/context/DashboardContext";
import DashboardWorkspace from "../features/dashboard/components/DashboardWorkspace";
import { EssayProvider } from "../features/essay/context/EssayContext";
import EssayWorkspace from "../features/essay/components/EssayWorkspace";
import MainTabs, { type MainTabKey } from "./components/MainTabs";
import "./App.css";
import { useDataset } from "../features/data/hooks/useDataset";
import DataWorkspace from "../features/data/components/DataWorkspace/DataWorkspace";

function AppContent() {
  const [activeTab, setActiveTab] = useState<MainTabKey>("data");
  const { dataset, isReady: isDatasetReady } = useDataset();
  const { isReady: isVisualizationReady, resetCharts } = useVisualization();
  const previousDatasetIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    if (!isDatasetReady) return;

    const currentDatasetId = dataset?.id ?? null;

    if (previousDatasetIdRef.current !== undefined && previousDatasetIdRef.current !== currentDatasetId) {
      resetCharts();
    }

    previousDatasetIdRef.current = currentDatasetId;
  }, [dataset?.id, isDatasetReady, resetCharts]);

  if (!isDatasetReady || !isVisualizationReady) {
    return (
      <main className="app-shell">
        <div className="workspace-card">Загрузка...</div>
      </main>
    );
  }

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <MainTabs activeTab={activeTab} onChange={setActiveTab} />
      </header>

      <main className="app-shell__content">
        {activeTab === "data" && <DataWorkspace />}
        {activeTab === "visualizations" && <VisualizationWorkspace />}
        {activeTab === "dashboard" && <DashboardWorkspace />}
        {activeTab === "essay" && <EssayWorkspace />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <DatasetProvider>
      <VisualizationProvider>
        <DashboardProvider>
          <EssayProvider>
            <AppContent />
          </EssayProvider>
        </DashboardProvider>
      </VisualizationProvider>
    </DatasetProvider>
  );
}