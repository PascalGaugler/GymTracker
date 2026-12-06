import type { WorkoutExercise, WorkoutSession } from "@/data/schema"

// A slot is logged as its primary exercise unless a saved session holds sets only for one of
// its alternatives. Swapping is per-session: the plan's slot never changes.
export function loggedExerciseId(
  slot: Pick<WorkoutExercise, "exerciseId" | "alternativeIds">,
  session: Pick<WorkoutSession, "sets"> | null,
): string {
  if (!session) return slot.exerciseId
  const logged = new Set(session.sets.map((s) => s.exerciseId))
  if (logged.has(slot.exerciseId)) return slot.exerciseId
  return slot.alternativeIds.find((id) => logged.has(id)) ?? slot.exerciseId
}
