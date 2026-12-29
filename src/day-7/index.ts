import { definePuzzle } from '../puzzle.ts'
import { partOneDFS } from './part-one.ts'
import { partTwoGauss } from './part-two.ts'

export function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)
}

export default definePuzzle({
    day: 7,
    title: 'Lava Flows',
    parse,
    parts: {
        1: {
            answerLabel: 'SHOVEL Coordinates',
            approaches: [{ name: 'DFS', solve: partOneDFS }],
        },
        2: {
            answerLabel: 'X Coordinates',
            approaches: [{ name: 'Gaussian Reduction', solve: partTwoGauss }],
        },
    },
})
