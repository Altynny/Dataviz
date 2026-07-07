import { useDataset } from "../../data/hooks/useDataset";
import { useVisualization } from "../../visualization/hooks/useVisualization";
import { useEssay } from "../hooks/useEssay";
import { exportEssayHtml } from "../services/exportEssayHtml";
import { downloadHtmlFile } from "../../../shared/services/htmlExport";
import EssaySidebar from "./EssaySidebar";
import EssayReport from "./EssayReport";
import "../../../shared/styles/button.css";
import "./EssayWorkspace.css";

export default function EssayWorkspace() {
  const { dataset } = useDataset();
  const { charts } = useVisualization();
  const { title, setTitle, entries, isReady } = useEssay();

  const handleExport = () => {
    if (!dataset) return;
    const html = exportEssayHtml(dataset, charts, entries, title);
    downloadHtmlFile(`${dataset.name}-essay.html`, html);
  };

  if (!isReady) return null;

  const hasIncluded = entries.some((entry) => entry.included);

  return (
    <section className="essay-workspace">
      <div className="essay-workspace__toolbar">
        <input
          type="text"
          className="essay-workspace__title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Заголовок эссе"
        />

        <button type="button" className="app-button app-button--primary" onClick={handleExport} disabled={!dataset || !hasIncluded}>
          Экспорт в HTML
        </button>
      </div>

      <div className="essay-workspace__body">
        <EssaySidebar />
        <EssayReport />
      </div>
    </section>
  );
}
