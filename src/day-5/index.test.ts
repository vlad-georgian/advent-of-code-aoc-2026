import * as fs from 'node:fs/promises'
import path from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'

import { datasetsRootPath } from '../dataset.ts'
import { partOneBFS } from './bfs/part-one.ts'
import { partTwoBFS } from './bfs/part-two.ts'
import { partOneDFS } from './dfs/part-one.ts'
import { partTwoDFS } from './dfs/part-two.ts'
import * as harness from './index.ts'

const datasetPath = path.join(datasetsRootPath, 'day-5')

describe('Day 5: Rhythmic Factory - Sample dataset', async () => {
    const dataRaw = await fs.readFile(path.join(datasetPath, 'sample.txt'))
    const data = dataRaw.toString()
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
    const dataRaw = await fs.readFile(`${datasetPath}/input.txt`)
    const data = dataRaw.toString()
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
