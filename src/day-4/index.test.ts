import { beforeEach, describe, expect, it } from 'vite-plus/test'

import { readDataset } from '../dataset.ts'
import * as harness from './index.ts'
import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

describe('Day 4: Perilous Pier - Sample dataset', async () => {
    const data = await readDataset(4, 'sample')
    let lines: string[] = []

    beforeEach(async () => {
        lines = harness.parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines)

        expect(result).toEqual(16)
    })

    it('should solve part 2 using the brute force approach', () => {
        const result = partTwoBrute(lines)

        expect(result).toEqual(29)
    })
})

describe('Day 2: Fulminating Farmland - Input dataset', async () => {
    const data = await readDataset(4, 'input')
    let lines: string[] = []

    beforeEach(async () => {
        lines = harness.parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines)

        expect(result).toEqual(8041)
    })

    it('should solve part 2 using the brute force approach', () => {
        const result = partTwoBrute(lines)

        expect(result).toEqual(1601)
    })
})
