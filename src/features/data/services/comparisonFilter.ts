const COMPARISON_PATTERN = /^\s*(>=|<=|!=|=|>|<)\s*(-?\d+(?:[.,]\d+)?)\s*$/;

export function comparisonHeaderFilter(headerValue: unknown, rowValue: unknown): boolean {
  if (headerValue === "" || headerValue === null || headerValue === undefined) return true;

  const match = COMPARISON_PATTERN.exec(String(headerValue));

  if (!match) {
    return String(rowValue ?? "")
      .toLowerCase()
      .includes(String(headerValue).toLowerCase());
  }

  const [, operator, rawNumber] = match;
  const threshold = Number(rawNumber.replace(",", "."));
  const numericRow = typeof rowValue === "number" ? rowValue : Number(String(rowValue ?? "").replace(",", "."));

  if (Number.isNaN(numericRow)) return false;

  switch (operator) {
    case ">":
      return numericRow > threshold;
    case ">=":
      return numericRow >= threshold;
    case "<":
      return numericRow < threshold;
    case "<=":
      return numericRow <= threshold;
    case "=":
      return numericRow === threshold;
    case "!=":
      return numericRow !== threshold;
    default:
      return true;
  }
}
