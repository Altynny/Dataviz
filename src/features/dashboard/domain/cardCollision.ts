import type { CardLayout } from "./types";

export function rectsOverlap(a: CardLayout, b: CardLayout): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function collidesWithAny(rect: CardLayout, obstacles: CardLayout[]): boolean {
  return obstacles.some((obstacle) => rectsOverlap(rect, obstacle));
}

export function resolveMove(current: CardLayout, candidate: CardLayout, obstacles: CardLayout[]): CardLayout {
  if (!collidesWithAny(candidate, obstacles)) return candidate;

  const xOnly = { ...current, x: candidate.x };
  if (!collidesWithAny(xOnly, obstacles)) return xOnly;

  const yOnly = { ...current, y: candidate.y };
  if (!collidesWithAny(yOnly, obstacles)) return yOnly;

  return current;
}

export function resolveResize(current: CardLayout, candidate: CardLayout, obstacles: CardLayout[]): CardLayout {
  if (!collidesWithAny(candidate, obstacles)) return candidate;

  const widthOnly = { ...current, width: candidate.width };
  if (!collidesWithAny(widthOnly, obstacles)) return widthOnly;

  const heightOnly = { ...current, height: candidate.height };
  if (!collidesWithAny(heightOnly, obstacles)) return heightOnly;

  return current;
}
