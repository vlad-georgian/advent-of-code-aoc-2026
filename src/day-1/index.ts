import { partOneBrute } from './brute-force/part-one.ts'
import { partTwoBrute } from './brute-force/part-two.ts'
import { partOneHeap } from './heap/part-one-max-heap.ts'
import { partTwoHeap } from './heap/part-two-min-heap.ts'
import { partOneSortedInsert } from './sorted-insert/part-one.ts'
import { partTwoSortedInsert } from './sorted-insert/part-two.ts'

function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)
}

function* solve(input: string): Generator<(string | number)[]> {
    const lines = parse(input)

    yield ['Day 1: Dusty Shed - Part 1 (Brute force)', 'Most common IDs product', partOneBrute(lines)]
    yield ['Day 1: Dusty Shed - Part 1 (Sorted inserts)', 'Most common IDs product', partOneSortedInsert(lines)]
    yield ['Day 1: Dusty Shed - Part 1 (Heap)', 'Most common IDs product', partOneHeap(lines)]
    yield ['Day 1: Dusty Shed - Part 2 (Brute force)', 'Least common IDs product', partTwoBrute(lines)]
    yield ['Day 1: Dusty Shed - Part 2 (Sorted inserts)', 'Least common IDs product', partTwoSortedInsert(lines)]
    return ['Day 1: Dusty Shed - Part 2 (Heap)', 'Least common IDs product', partTwoHeap(lines)]
}

export { parse, solve }
