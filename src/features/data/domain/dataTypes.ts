import type { DataType } from "../domain/types";

export const TYPE_CONFIG = {
  string: {
    sorter: "string",
    editor: "input",
  },

  number: {
    sorter: "number",
    editor: "number",
  },

  boolean: {
    sorter: "boolean",
    editor: undefined,
  },

  date: {
    sorter: "date",
    editor: "input",
  },
} as const satisfies Record<
  DataType,
  {
    sorter: "string" | "number" | "boolean" | "date";
    editor: "input" | "number" | undefined;
  }
>;