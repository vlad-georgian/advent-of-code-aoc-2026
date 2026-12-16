import type { Dataset } from '../dataset.ts'
import type { Coords } from './shared.ts'

export type LightingSystem = {
    knownLightsCoords: Map<number, Coords>
    targetLight: number
}

export const daySixPartTwoParams: Record<Dataset, LightingSystem> = {
    sample: {
        knownLightsCoords: new Map([
            [1, { row: 11, column: 20 }],
            [2, { row: 10, column: 22 }],
            [3, { row: 12, column: 20 }],
        ]),
        targetLight: 7,
    },
    input: {
        knownLightsCoords: new Map([
            [1, { row: 47, column: 30 }],
            [2, { row: 29, column: 59 }],
            [3, { row: 56, column: 35 }],
        ]),
        targetLight: 2026,
    },
}
