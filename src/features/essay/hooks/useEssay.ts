import { useContext } from "react";
import { EssayContext } from "../context/EssayContext";

export function useEssay() {
  const context = useContext(EssayContext);

  if (!context) {
    throw new Error("useEssay must be used inside EssayProvider");
  }

  return context;
}
