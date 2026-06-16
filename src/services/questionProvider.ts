import { commitSeenQuestions, getAllByCategory, selectAdaptiveQuiz, type Question, type QuizGenerationDebug } from "./questionService";

/**
 * Category-strict question provider.
 *
 * STRICT RULE: a quiz for category X contains ONLY questions whose
 * `category === X`. We do not mix in questions from any other category
 * or from external trivia APIs (those APIs don't tag questions by
 * programming language / placement topic reliably, so they leak).
 *
 * The curated local bank in `questionService.ts` is the single source
 * of truth — every question there carries an explicit `category` field
 * and is filtered before selection.
 */

export type ProviderUsed = "Curated";
type GeneratedQuiz = { questions: Question[]; source: ProviderUsed; debug: QuizGenerationDebug | null };
let recentQuiz: (GeneratedQuiz & { categoryId: string; createdAt: number }) | null = null;

export async function fetchQuestionPool(
  categoryId: string
): Promise<{ pool: Question[]; source: ProviderUsed }> {
  return { pool: getAllByCategory(categoryId), source: "Curated" };
}

/**
 * Build a quiz that is guaranteed to contain only `categoryId` questions.
 * Defense-in-depth: even if a future provider is added, we re-filter
 * the pool here before adaptive selection.
 */
export async function generateQuiz(
  categoryId: string,
  avgScore: number,
  limit = 20
): Promise<GeneratedQuiz> {
  if (recentQuiz?.categoryId === categoryId && Date.now() - recentQuiz.createdAt < 750) {
    const { questions, source, debug } = recentQuiz;
    return { questions, source, debug };
  }
  const { pool, source } = await fetchQuestionPool(categoryId);
  const safePool = pool.filter((q) => q.category === categoryId);
  const selected = selectAdaptiveQuiz(safePool, categoryId, avgScore, limit);
  const questions = selected.questions
    // Final guard: drop anything that somehow isn't this category.
    .filter((q) => q.category === categoryId);
  const debug = commitSeenQuestions(categoryId, questions, selected.debug);
  recentQuiz = { categoryId, createdAt: Date.now(), questions, source, debug };
  return { questions, source, debug };
}
