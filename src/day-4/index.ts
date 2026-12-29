import { definePuzzle } from '../puzzle.ts'
import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

export function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)
}

export default definePuzzle({
    day: 4,
    title: 'Perilous Pier',
    parse,
    parts: {
        1: {
            answerLabel: 'Required instructions',
            approaches: [{ name: 'Brute force', solve: partOneBrute }],
        },
        2: {
            answerLabel: 'Required instructions',
            approaches: [{ name: 'Brute force', solve: partTwoBrute }],
        },
    },
})
