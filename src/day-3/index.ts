import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

function parse(input: string): string[][][] {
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

function* solve(input: string): Generator<(string | number)[]> {
    const maps = parse(input)

    yield ['Day 3: Foggy Forest - Part 1 (Brute force)', 'Squares', partOneBrute(maps).join(',')]
    return ['Day 3: Foggy Forest - Part 2 (Brute force)', 'Squares', partTwoBrute(maps).join(',')]
}

export { parse, solve }
