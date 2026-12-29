import { definePuzzle } from '../puzzle.ts'
import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

export function parse(input: string): string[][][] {
    const maps: string[][][] = []

    // Interprets blank lines as a separator between maps
    const mapsRaw = input.trimEnd().split(/(?:\r?\n){2}/)

    for (const mapRaw of mapsRaw) {
        const linesRaw = mapRaw.trimEnd().split(/\r?\n/)

        if (!linesRaw?.length) {
            throw new Error('Invalid format provided for map!')
        }

        maps.push(linesRaw.map((lineRaw) => lineRaw.split('')))
    }
    return maps
}

export default definePuzzle({
    day: 3,
    title: 'Foggy Forest',
    parse,
    parts: {
        1: {
            answerLabel: 'Squares',
            approaches: [{ name: 'Brute force', solve: partOneBrute }],
        },
        2: {
            answerLabel: 'Squares',
            approaches: [{ name: 'Brute force', solve: partTwoBrute }],
        },
    },
})
