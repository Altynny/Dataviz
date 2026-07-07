import { db, ESSAY_ID } from "./db";
import type { EssayRecord } from "./db";
import type { EssayEntry } from "../../features/essay/domain/types";

export type EssaySnapshot = {
  title: string;
  entries: EssayEntry[];
};

export async function loadEssay(): Promise<EssaySnapshot | null> {
  const record = (await db.essay.get(ESSAY_ID)) as EssayRecord | undefined;
  if (!record) return null;
  return { title: record.title ?? "", entries: record.entries };
}

export async function saveEssay(snapshot: EssaySnapshot): Promise<void> {
  await db.essay.put({ id: ESSAY_ID, title: snapshot.title, entries: snapshot.entries, updatedAt: Date.now() });
}
