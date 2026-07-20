import { describe, expect, it } from 'vitest'
import { foundations, foundationMap } from './foundations.js'
import { journey, levels } from './journey.js'

describe('guided journey', () => {
  it('contains four seven-day levels with three affirmations each day', () => {
    expect(levels).toHaveLength(4)
    expect(journey).toHaveLength(28)
    for (const level of levels) {
      expect(journey.filter((day) => day.level === level.id)).toHaveLength(7)
    }
    for (const day of journey) {
      expect(day.affirmations).toHaveLength(3)
    }
  })

  it('keeps every affirmation id unique and every source reference resolvable', () => {
    const ids = journey.flatMap((day) => day.affirmations.map((item) => item.id))
    expect(new Set(ids).size).toBe(ids.length)
    for (const day of journey) {
      for (const affirmation of day.affirmations) {
        expect(affirmation.text.length).toBeGreaterThan(20)
        expect(affirmation.sources.length).toBeGreaterThan(0)
        for (const sourceId of affirmation.sources) expect(foundationMap[sourceId]).toBeTruthy()
      }
    }
  })

  it('uses explicit provenance labels for every exact source foundation', () => {
    const allowed = [
      'Original words by Florence Scovel Shinn',
      'From the posthumous Shinn compilation The Power of the Spoken Word',
    ]
    for (const source of foundations) {
      expect(allowed).toContain(source.attribution)
      expect(source.work).toBeTruthy()
      expect(source.location).toBeTruthy()
    }
  })
})
