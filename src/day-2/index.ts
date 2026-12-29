import { definePuzzle } from '../puzzle.ts'
import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

export function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)
}

export default definePuzzle({
    day: 2,
    title: 'Fulminating Farmland',
    parse,
    parts: {
        1: {
            answerLabel: 'Distance',
            approaches: [{ name: 'Brute force', solve: partOneBrute }],
        },
        2: {
            answerLabel: 'Distance',
            approaches: [{ name: 'Brute force', solve: partTwoBrute }],
        },
    },
})
