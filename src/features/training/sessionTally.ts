import type { Workout, WorkoutSession } from "@/data/schema"

import { loggedExerciseId } from "./slotExercise"

export interface SessionTally {
  done: number
  /** Planned sets: the target, not what got logged. */
  total: number
}

// Mirrors the active-session form's count (one logged set per set-number, capped at targetSets), from the saved session.
// A slot swapped to an alternative counts that alternative's sets.
export function sessionTally(session: WorkoutSession, workout: Workout): SessionTally {
  let done = 0
  let total = 0
  for (const slot of workout.exercises) {
    total += slot.targetSets
    const exerciseId = loggedExerciseId(slot, session)
    const logged = new Set(
      session.sets
        .filter(
          (s) => s.exerciseId === exerciseId && s.setNumber >= 1 && s.setNumber <= slot.targetSets,
        )
        .map((s) => s.setNumber),
    )
    done += logged.size
  }
  return { done, total }
}
