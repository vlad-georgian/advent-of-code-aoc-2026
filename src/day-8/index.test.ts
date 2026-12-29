import { beforeEach, describe, expect, it } from 'vite-plus/test'

import { readDataset } from '../dataset.ts'
import { partOneBrute } from './brute-force/part-one.ts'
import { parse } from './index.ts'
import { partOneMappingBinarySearch } from './mapping-binary/part-one.ts'
import { partTwoMappingBinarySearch } from './mapping-binary/part-two.ts'
import { partOneMappingAlgebra } from './mapping-quadratic/part-one.ts'
import { partTwoMappingAlgebra } from './mapping-quadratic/part-two.ts'

describe('Day 8: Word Pass - Sample dataset', async () => {
    const data = await readDataset(8, 'sample')
    let lines: [string, number, number]

    beforeEach(() => {
        lines = parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines[0], lines[1], lines[2])

        expect(result).toEqual('dceacbed')
    })

    it('should solve part 1 using the reverse mapping + binary search approach', () => {
        const result = partOneMappingBinarySearch(lines[0], lines[1], lines[2])

        expect(result).toEqual('dceacbed')
    })

    it('should solve part 1 using the reverse mapping + quadratic formula approach', () => {
        const result = partOneMappingAlgebra(lines[0], lines[1], lines[2])

        expect(result).toEqual('dceacbed')
    })

    it('should solve part 2 using the reverse mapping + binary search approach', () => {
        const result = partTwoMappingBinarySearch(lines[0], lines[1], lines[2])

        expect(result).toEqual('edebcaac')
    })

    it('should solve part 2 using the reverse mapping + quadratic formula approach', () => {
        const result = partTwoMappingAlgebra(lines[0], lines[1], lines[2])

        expect(result).toEqual('edebcaac')
    })
})

describe('Day 8: Word Pass - Input dataset', async () => {
    const data = await readDataset(8, 'input')
    let lines: [string, number, number]

    beforeEach(() => {
        lines = parse(data)
    })

    it('should solve part 1 using the brute force approach', () => {
        const result = partOneBrute(lines[0], lines[1], lines[2])

        expect(result).toEqual('tbqvkptbqjfqvftb')
    })

    it('should solve part 1 using the reverse mapping + binary search approach', () => {
        const result = partOneMappingBinarySearch(lines[0], lines[1], lines[2])

        expect(result).toEqual('tbqvkptbqjfqvftb')
    })

    it('should solve part 1 using the reverse mapping + quadratic formula approach', () => {
        const result = partOneMappingAlgebra(lines[0], lines[1], lines[2])

        expect(result).toEqual('tbqvkptbqjfqvftb')
    })

    it('should solve part 2 using the reverse mapping + binary search approach', () => {
        const result = partTwoMappingBinarySearch(lines[0], lines[1], lines[2])

        expect(result).toEqual('fkpttfvqjfkpqbqj')
    })

    it('should solve part 2 using the reverse mapping + quadratic formula approach', () => {
        const result = partTwoMappingAlgebra(lines[0], lines[1], lines[2])

        expect(result).toEqual('fkpttfvqjfkpqbqj')
    })
})
