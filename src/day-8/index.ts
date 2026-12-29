import { definePuzzle } from '../puzzle.ts'
import { partOneBrute } from './brute-force/part-one.ts'
import { partOneMappingBinarySearch } from './mapping-binary/part-one.ts'
import { partTwoMappingBinarySearch } from './mapping-binary/part-two.ts'
import { partOneMappingAlgebra } from './mapping-quadratic/part-one.ts'
import { partTwoMappingAlgebra } from './mapping-quadratic/part-two.ts'

export function parse(input: string): [string, number, number] {
    const lines = input.toString().trimEnd().split(/\r?\n/)

    if (lines?.length != 3) {
        throw new Error('Invalid format - 3 lines required!')
    }

    const seedMatches = lines[0]!.match(/^Seed: (?<seed>[a-z]+)$/)
    const startMatches = lines[1]!.match(/^Password start: (?<start>\d+)$/)
    const lengthMatches = lines[2]!.match(/^Password length: (?<length>\d+)$/)

    if (!seedMatches?.groups) {
        throw new Error('Invalid format - no seed provided')
    }

    if (!startMatches?.groups) {
        throw new Error('Invalid format - no start provided')
    }

    if (!lengthMatches?.groups) {
        throw new Error('Invalid format - no length provided')
    }

    const { seed } = seedMatches.groups
    const { start } = startMatches.groups
    const { length } = lengthMatches.groups

    return [seed!, Number(start), Number(length)]
}

export default definePuzzle({
    day: 8,
    title: 'Word Pass',
    parse,
    parts: {
        1: {
            answerLabel: 'Password',
            approaches: [
                { name: 'Brute Force', solve: (input: [string, number, number]) => partOneBrute(input[0], input[1], input[2]) },
                { name: 'Mapping - Binary Search', solve: (input: [string, number, number]) => partOneMappingBinarySearch(input[0], input[1], input[2]) },
                { name: 'Mapping - Quadratic Formula', solve: (input: [string, number, number]) => partOneMappingAlgebra(input[0], input[1], input[2]) },
            ],
        },
        2: {
            answerLabel: 'Password',
            approaches: [
                { name: 'Mapping - Binary Search', solve: (input: [string, number, number]) => partTwoMappingBinarySearch(input[0], input[1], input[2]) },
                { name: 'Mapping - Quadratic Formula', solve: (input: [string, number, number]) => partTwoMappingAlgebra(input[0], input[1], input[2]) },
            ],
        },
    },
})
