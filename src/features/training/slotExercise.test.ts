import { describe, expect, it } from "vitest"

import { loggedExerciseId } from "./slotExercise"

const slot = { exerciseId: "row", alternativeIds: ["cable-row", "machine-row"] }

function session(...exerciseIds: string[]) {
  return {
    sets: exerciseIds.map((exerciseId, i) => ({
      id: `set-${i}`,
      exerciseId,
      setNumber: 1,
      weight: 60,
    })),
  }
}

describe("loggedExerciseId", () => {
  it("is the primary for a draft", () => {
    expect(loggedExerciseId(slot, null)).toBe("row")
  })

  it("is the primary when nothing was logged for the slot", () => {
    expect(loggedExerciseId(slot, session("bench"))).toBe("row")
  })

  it("is the alternative a saved session logged instead", () => {
    expect(loggedExerciseId(slot, session("bench", "machine-row"))).toBe("machine-row")
  })

  it("prefers the primary when both were logged", () => {
    expect(loggedExerciseId(slot, session("cable-row", "row"))).toBe("row")
  })
})
