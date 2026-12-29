import { definePuzzle } from '../puzzle.ts'
import { partOneBFS } from './bfs/part-one.ts'
import { partTwoBFS } from './bfs/part-two.ts'
import { partOneDFS } from './dfs/part-one.ts'
import { partTwoDFS } from './dfs/part-two.ts'

export function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)[0]!.split(' ')
}

export default definePuzzle({
    day: 5,
    title: 'Rhythmic Factory',
    parse,
    parts: {
        1: {
            answerLabel: 'Button presses sum',
            approaches: [
                { name: 'DFS', solve: partOneDFS },
                { name: 'BFS', solve: partOneBFS },
            ],
        },
        2: {
            answerLabel: 'Button presses sum',
            approaches: [
                { name: 'DFS', solve: partTwoDFS },
                { name: 'BFS', solve: partTwoBFS },
            ],
        },
    },
})
