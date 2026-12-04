import * as fs from 'node:fs/promises'
import path from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'

import { datasetsRootPath } from '../dataset.ts'
import { partOneBrute } from './brute-force/part-one.ts'
import { partTwoBrute } from './brute-force/part-two.ts'
import { partOneHeap } from './heap/part-one-max-heap.ts'
import { partTwoHeap } from './heap/part-two-min-heap.ts'
import * as dayOneHarness from './index.ts'
import { partOneSortedInsert } from './sorted-insert/part-one.ts'
import { partTwoSortedInsert } from './sorted-insert/part-two.ts'

const datasetPath = path.join(datasetsRootPath, 'day-1')

describe('Day 1: Dusty Shed - Sample dataset', async () => {
    const dataRaw = await fs.readFile(path.join(datasetPath, 'sample.txt'))
    const data = dataRaw.toString()
    let lines: string[] = []

    beforeEach(async () => {
        lines = dayOneHarness.parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines)

        expect(result).toEqual(186276)
    })

    it('should solve part 1 using the sorted inserts approach', () => {
        const result = partOneSortedInsert(lines)

        expect(result).toEqual(186276)
    })

    it('should solve part 1 using max heap approach', () => {
        const result = partOneHeap(lines)

        expect(result).toEqual(186276)
    })

    it('should solve part 2 using the brute force approach', () => {
        const result = partTwoBrute(lines)

        expect(result).toEqual(193050)
    })

    it('should solve part 2 using the sorted inserts approach', () => {
        const result = partTwoSortedInsert(lines)

        expect(result).toEqual(193050)
    })

    it('should solve part 2 using the min heap approach', () => {
        const result = partTwoHeap(lines)

        expect(result).toEqual(193050)
    })
})

describe('Day 1: Secret entrance - Input dataset', async () => {
    const dataRaw = await fs.readFile(`${datasetPath}/input.txt`)
    const data = dataRaw.toString()
    let lines: string[] = []

    beforeEach(async () => {
        lines = dayOneHarness.parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines)

        expect(result).toEqual(11420235)
    })

    it('should solve part 1 using the sorted inserts approach', () => {
        const result = partOneSortedInsert(lines)

        expect(result).toEqual(11420235)
    })

    it('should solve part 1 using max heap approach', () => {
        const result = partOneHeap(lines)

        expect(result).toEqual(11420235)
    })

    it('should solve part 2 using the brute force approach', () => {
        const result = partTwoBrute(lines)

        expect(result).toEqual(54025476)
    })

    it('should solve part 2 using the sorted inserts approach', () => {
        const result = partTwoSortedInsert(lines)

        expect(result).toEqual(54025476)
    })

    it('should solve part 2 using the min heap approach', () => {
        const result = partTwoHeap(lines)

        expect(result).toEqual(54025476)
    })
})
