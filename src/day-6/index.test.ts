import { beforeEach, describe, expect, it } from 'vite-plus/test'

import { readDataset } from '../dataset.ts'
import { partOneBFSFourCorners } from './bfs-4/part-one.ts'
import { partTwoBFSFourCorners } from './bfs-4/part-two.ts'
import { partOneBFSTwoCorners } from './bfs-optimized/part-one.ts'
import { partTwoBFSTwoCorners } from './bfs-optimized/part-two.ts'
import * as harness from './index.ts'
import { daySixPartTwoParams } from './params.ts'

describe('DDay 6: Obscured Airfield - Sample dataset', async () => {
    const data = await readDataset(6, 'sample')
    let connections = new Map<number, number[]>()

    beforeEach(async () => {
        connections = harness.parse(data)
    })

    it('should solve part 1 using the 4 BFS approach', () => {
        const result = partOneBFSFourCorners(connections)

        expect(result).toEqual(6)
    })

    it('should solve part 1 using the optimized BFS approach', () => {
        const result = partOneBFSTwoCorners(connections)

        expect(result).toEqual(6)
    })

    it('should solve part 2 using the 4 BFS approach', () => {
        const result = partTwoBFSFourCorners(connections, daySixPartTwoParams['sample'])

        expect(result).toEqual([12, 22])
    })

    it('should solve part 2 using the optimized BFS approach', () => {
        const result = partTwoBFSTwoCorners(connections, daySixPartTwoParams['sample'])

        expect(result).toEqual([12, 22])
    })
})

describe('Day 2: Fulminating Farmland - Input dataset', async () => {
    const data = await readDataset(6, 'input')
    let connections = new Map<number, number[]>()

    beforeEach(async () => {
        connections = harness.parse(data)
    })

    it('should solve part 1 using the 4 BFS approach', () => {
        const result = partOneBFSFourCorners(connections)

        expect(result).toEqual(1352)
    })

    it('should solve part 1 using the optimized BFS approach', () => {
        const result = partOneBFSTwoCorners(connections)

        expect(result).toEqual(1352)
    })

    it('should solve part 2 using the 4 BFS approach', () => {
        const result = partTwoBFSFourCorners(connections, daySixPartTwoParams['input'])

        expect(result).toEqual([34, 55])
    })

    it('should solve part 2 using the optimized BFS approach', () => {
        const result = partTwoBFSTwoCorners(connections, daySixPartTwoParams['input'])

        expect(result).toEqual([34, 55])
    })
})
