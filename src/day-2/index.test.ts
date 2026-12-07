import * as fs from 'node:fs/promises'
import path from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'

import { datasetsRootPath } from '../dataset.ts'
import * as dayOneHarness from './index.ts'
import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

const datasetPath = path.join(datasetsRootPath, 'day-2')

describe('Day 2: Fulminating Farmland - Sample dataset', async () => {
    const dataRaw = await fs.readFile(path.join(datasetPath, 'sample.txt'))
    const data = dataRaw.toString()
    let lines: string[] = []

    beforeEach(async () => {
        lines = dayOneHarness.parse(data)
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
    const dataRaw = await fs.readFile(`${datasetPath}/input.txt`)
    const data = dataRaw.toString()
    let lines: string[] = []

    beforeEach(async () => {
        lines = dayOneHarness.parse(data)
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
