import { partOneBFS } from './bfs/part-one.ts'
import { partTwoBFS } from './bfs/part-two.ts'
import { partOneDFS } from './dfs/part-one.ts'
import { partTwoDFS } from './dfs/part-two.ts'

function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)[0]!.split(' ')
}

function* solve(input: string): Generator<(string | number)[]> {
    const buttons = parse(input)

    yield ['Day 5: Rhythmic Factory - Part 1 (DFS)', 'Button presses sum', partOneDFS(buttons)]
    yield ['Day 5: Rhythmic Factory - Part 1 (BFS)', 'Button presses sum', partOneBFS(buttons)]
    yield ['Day 5: Rhythmic Factory - Part 2 (DFS)', 'Button presses sum', partTwoDFS(buttons)]
    return ['Day 5: Rhythmic Factory - Part 2 (BFS)', 'Button presses sum', partTwoBFS(buttons)]
    // yield ['Day 5: Rhythmic Factory - Part 1 (BFS)', 'Most common IDs product', partOneSortedInsert(lines)]
    // yield ['Day 1: Dusty Shed - Part 1 (Heap)', 'Most common IDs product', partOneHeap(lines)]
    // yield ['Day 1: Dusty Shed - Part 2 (Brute force)', 'Least common IDs product', partTwoBrute(lines)]
    // yield ['Day 1: Dusty Shed - Part 2 (Sorted inserts)', 'Least common IDs product', partTwoSortedInsert(lines)]
    // return ['Day 1: Dusty Shed - Part 2 (Heap)', 'Least common IDs product', partTwoHeap(lines)]
}

export { parse, solve }
