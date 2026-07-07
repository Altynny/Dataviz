import { createId } from "../../../shared/utils/createId";
import { collidesWithAny } from "../domain/cardCollision";
import type { ChartId } from "../../visualization/domain/types";
import type { DashboardCard } from "../domain/types";

const DEFAULT_WIDTH = 560;
const DEFAULT_HEIGHT = 420;
const STEP = 32;
const COLUMNS = 4;

export function createDashboardCard(chartId: ChartId, existingCards: DashboardCard[]): DashboardCard {
  const width = DEFAULT_WIDTH;
  const height = DEFAULT_HEIGHT;

  let x = 0;
  let y = 0;
  let column = 0;

  while (collidesWithAny({ x, y, width, height }, existingCards)) {
    column += 1;
    x = (column % COLUMNS) * STEP;
    y = Math.floor(column / COLUMNS) * (height / 2) + (column % COLUMNS) * STEP;
  }

  return { id: createId(), chartId, x, y, width, height };
}
