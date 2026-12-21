import { Lesson } from '../../../types/curriculum';

/**
 * Teacher-style rewrites. Every file in this folder default-exports a Lesson[]
 * for one module. Lessons here replace the originals with the same `id`
 * (or are appended if the original is missing).
 */
const modules = import.meta.glob<{ default: Lesson[] }>('./*-module-*.ts', { eager: true });
const modules2 = import.meta.glob<{ default: Lesson[] }>('./module-*.ts', { eager: true });

export const REWRITTEN_LESSONS: Lesson[] = [
  ...Object.values(modules),
  ...Object.values(modules2),
].flatMap((m) => m.default || []);

export function applyRewrites(original: Lesson[]): Lesson[] {
  const byId = new Map(REWRITTEN_LESSONS.map((l) => [l.id, l]));
  const used = new Set<string>();
  const merged = original.map((l) => {
    const r = byId.get(l.id);
    if (!r) return l;
    used.add(l.id);
    // Keep original video if the rewrite dropped it
    return { ...r, videoSource: r.videoSource || l.videoSource };
  });
  const extras = REWRITTEN_LESSONS.filter((l) => !used.has(l.id));
  return [...merged, ...extras];
}
