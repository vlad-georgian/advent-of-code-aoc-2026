import { definePuzzle } from '../puzzle.ts'
import { partOneBrute } from './brute-force/part-one.ts'
import { partTwoBrute } from './brute-force/part-two.ts'
import { partOneHeap } from './heap/part-one-max-heap.ts'
import { partTwoHeap } from './heap/part-two-min-heap.ts'
import { partOneSortedInsert } from './sorted-insert/part-one.ts'
import { partTwoSortedInsert } from './sorted-insert/part-two.ts'

export function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)
}

export default definePuzzle({
    day: 1,
    title: 'Dusty Shed',
    parse,
    parts: {
        1: {
            answerLabel: 'Most common IDs product',
            approaches: [
                { name: 'Brute force', solve: partOneBrute },
                { name: 'Sorted inserts', solve: partOneSortedInsert },
                { name: 'Heap', solve: partOneHeap },
            ],
        },
        2: {
            answerLabel: 'Least common IDs product',
            approaches: [
                { name: 'Brute force', solve: partTwoBrute },
                { name: 'Sorted inserts', solve: partTwoSortedInsert },
                { name: 'Heap', solve: partTwoHeap },
            ],
        },
    },
})
