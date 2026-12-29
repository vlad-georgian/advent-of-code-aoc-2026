import { beforeEach, describe, expect, it } from 'vite-plus/test'

import { readDataset } from '../dataset.ts'
import { parse } from './index.ts'
import { partOneDFS } from './part-one.ts'
import { partTwoGauss } from './part-two.ts'

describe('Day 7: Lava Flows - Sample dataset', async () => {
    const dataPartOne = await readDataset(7, 'sample', 1)
    const dataPartTwo = await readDataset(7, 'sample', 2)
    let linesPartOne: string[] = []
    let linesPartTwo: string[] = []

    beforeEach(() => {
        linesPartOne = parse(dataPartOne)
        linesPartTwo = parse(dataPartTwo)
    })

    it('should solve part 1 using the DFS approach', () => {
        const result = partOneDFS(linesPartOne)

        expect(result).toEqual([10185, 13797])
    })

    it('should solve part 2 using the Gaussian reduction approach', () => {
        const result = partTwoGauss(linesPartTwo)

        expect(result).toEqual([26, 34])
    })
})

describe('Day 7: Lava Flows - Input dataset', async () => {
    const dataPartOne = await readDataset(7, 'input', 1)
    const dataPartTwo = await readDataset(7, 'input', 2)
    let linesPartOne: string[] = []
    let linesPartTwo: string[] = []

    beforeEach(() => {
        linesPartOne = parse(dataPartOne)
        linesPartTwo = parse(dataPartTwo)
    })

    it('should solve part 1 using the DFS approach', () => {
        const result = partOneDFS(linesPartOne)

        expect(result).toEqual([13048, 18671])
    })

    it('should solve part 2 using the Gaussian reduction approach', () => {
        const result = partTwoGauss(linesPartTwo)

        expect(result).toEqual([13565, 13915])
    })
})
