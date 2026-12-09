import * as fs from 'node:fs/promises'
import path from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'

import { datasetsRootPath } from '../dataset.ts'
import * as dayOneHarness from './index.ts'
import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

const datasetPath = path.join(datasetsRootPath, 'day-3')

describe('Day 3: Foggy Forest - Sample dataset', async () => {
    const dataRaw = await fs.readFile(path.join(datasetPath, 'sample.txt'))
    const data = dataRaw.toString()
    let lines: string[][][] = []

    beforeEach(async () => {
        lines = dayOneHarness.parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines)

        expect(result).toEqual([1, 1, 1, 1, 2, 2, 2, 2, 5, 30, 1, 0, 0, 0, 5, 0, 1, 91])
    })

    it('should solve part 2 using the brute force approach', () => {
        const result = partTwoBrute(lines)

        expect(result).toEqual([0, 1, 0, 2, 0, 1, 2, 0, 2, 10, 0, 0, 0, 0, 2, 3, 2, 70])
    })
})

describe('Day 3: Foggy Forest - Input dataset', async () => {
    const dataRaw = await fs.readFile(`${datasetPath}/input.txt`)
    const data = dataRaw.toString()
    let lines: string[][][] = []

    beforeEach(async () => {
        lines = dayOneHarness.parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines)

        expect(result).toEqual([327])
    })

    it('should solve part 2 using the brute force approach', () => {
        const result = partTwoBrute(lines)

        expect(result).toEqual([1213])
    })
})
