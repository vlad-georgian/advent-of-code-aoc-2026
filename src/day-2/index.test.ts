import { beforeEach, describe, expect, it } from 'vite-plus/test'

import { readDataset } from '../dataset.ts'
import * as harness from './index.ts'
import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

describe('Day 2: Fulminating Farmland - Sample dataset', async () => {
    const data = await readDataset(2, 'sample')
    let lines: string[] = []

    beforeEach(async () => {
        lines = harness.parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines)

        expect(result).toEqual([11, 30, 35, 21, 37, 23])
    })

    it('should solve part 2 using the brute force approach', () => {
        const result = partTwoBrute(lines)

        expect(result).toEqual([31, 31, 35, 33, 55, 103])
    })
})

describe('Day 2: Fulminating Farmland - Input dataset', async () => {
    const data = await readDataset(2, 'input')
    let lines: string[] = []

    beforeEach(async () => {
        lines = harness.parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines)

        expect(result).toEqual([3492])
    })

    it('should solve part 2 using the brute force approach', () => {
        const result = partTwoBrute(lines)

        expect(result).toEqual([5749])
    })
})
