import { beforeEach, describe, expect, it } from 'vite-plus/test'

import { readDataset } from '../dataset.ts'
import { partOneBFS } from './bfs/part-one.ts'
import { partTwoBFS } from './bfs/part-two.ts'
import { partOneDFS } from './dfs/part-one.ts'
import { partTwoDFS } from './dfs/part-two.ts'
import * as harness from './index.ts'

describe('Day 5: Rhythmic Factory - Sample dataset', async () => {
    const data = await readDataset(5, 'sample')
    let lines: string[] = []

    beforeEach(async () => {
        lines = harness.parse(data)
    })

    it('should solve part 1 using the DFS approach', () => {
        const result = partOneDFS(lines)

        expect(result).toEqual(4268)
    })

    it('should solve part 1 using the BFS approach', () => {
        const result = partOneBFS(lines)

        expect(result).toEqual(4268)
    })

    it('should solve part 2 using the DFS approach', () => {
        const result = partTwoDFS(lines)

        expect(result).toEqual(35332647)
    })

    it('should solve part 2 using the BFS approach', () => {
        const result = partTwoBFS(lines)

        expect(result).toEqual(35332647)
    })
})

describe('Day 2: Fulminating Farmland - Input dataset', async () => {
    const data = await readDataset(5, 'input')
    let lines: string[] = []

    beforeEach(async () => {
        lines = harness.parse(data)
    })

    it('should solve part 1 using the DFS approach', () => {
        const result = partOneDFS(lines)

        expect(result).toEqual(21813)
    })

    it('should solve part 1 using the BFS approach', () => {
        const result = partOneBFS(lines)

        expect(result).toEqual(21813)
    })

    it('should solve part 2 using the DFS approach', () => {
        const result = partTwoDFS(lines)

        expect(result).toEqual(41811222)
    })

    it('should solve part 2 using the BFS approach', () => {
        const result = partTwoBFS(lines)

        expect(result).toEqual(41811222)
    })
})
